"""Validate a local MUCT copy and create a subject-separated CSV manifest."""

from __future__ import annotations

import argparse
import csv
import random
import re
import sys
from pathlib import Path


COORDINATE_COLUMNS = [f"{axis}{index:02d}" for index in range(76) for axis in ("x", "y")]
OUTPUT_COLUMNS = [
    "sample_id",
    "source",
    "source_version",
    "license",
    "split",
    "subject_group",
    "image_filename",
    "annotation_version",
    "landmark_count",
    "face_shape_label",
    "consent_status",
]


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", type=Path, default=Path("data/local/muct"))
    args = parser.parse_args()
    root = args.root
    annotations = root / "muct76-opencv.csv"
    images_dir = root / "images"

    if not annotations.is_file() or not images_dir.is_dir():
        print(
            f"Se esperaba {annotations} y una carpeta de imágenes en {images_dir}. "
            "Consulta docs/datasets/README.md para preparar la copia local.",
            file=sys.stderr,
        )
        return 2

    image_by_stem = {path.stem.casefold(): path.name for path in images_dir.rglob("*") if path.is_file()}
    records: list[dict[str, str]] = []
    try:
        with annotations.open("r", encoding="utf-8-sig", newline="") as source:
            reader = csv.DictReader(source)
            if not reader.fieldnames or "name" not in reader.fieldnames:
                raise ValueError("El CSV debe incluir una columna 'name'.")
            missing_columns = [column for column in COORDINATE_COLUMNS if column not in reader.fieldnames]
            if missing_columns:
                raise ValueError(f"Faltan coordenadas de landmarks, por ejemplo: {missing_columns[:4]}")

            for row_number, row in enumerate(reader, start=2):
                source_name = Path((row.get("name") or "").strip()).stem
                # MUCT's landmark table includes horizontally mirrored `ir...` rows,
                # but the repository only ships the original `i...` JPEG images.
                if source_name.casefold().startswith("ir"):
                    continue
                image_stem = source_name
                match = re.match(r"^i(\d{3})", image_stem, flags=re.IGNORECASE)
                if not match:
                    raise ValueError(f"Fila {row_number}: nombre MUCT inválido: {image_stem!r}")
                image_name = image_by_stem.get(image_stem.casefold())
                if not image_name:
                    raise ValueError(f"Fila {row_number}: no se encontró la imagen {image_stem} en {images_dir}")
                try:
                    for column in COORDINATE_COLUMNS:
                        float(row[column])
                except (TypeError, ValueError) as error:
                    raise ValueError(f"Fila {row_number}: coordenada no numérica ({column})") from error

                records.append({"sample_id": image_stem, "subject_group": match.group(1), "image_filename": image_name})
    except (OSError, csv.Error, ValueError) as error:
        print(f"No se pudo validar MUCT: {error}", file=sys.stderr)
        return 2

    subjects = sorted({record["subject_group"] for record in records})
    random.Random(42).shuffle(subjects)
    train_end = round(len(subjects) * 0.70)
    validation_end = train_end + round(len(subjects) * 0.15)
    split_for_subject = {
        **{subject: "train" for subject in subjects[:train_end]},
        **{subject: "validation" for subject in subjects[train_end:validation_end]},
        **{subject: "test" for subject in subjects[validation_end:]},
    }

    output = root / "manifest.csv"
    with output.open("w", encoding="utf-8", newline="") as destination:
        writer = csv.DictWriter(destination, fieldnames=OUTPUT_COLUMNS)
        writer.writeheader()
        for record in records:
            writer.writerow(
                {
                    **record,
                    "source": "MUCT",
                    "source_version": "muct-v1",
                    "license": "academic local use; see source privacy notice",
                    "split": split_for_subject[record["subject_group"]],
                    "annotation_version": "muct-76-v1",
                    "landmark_count": "76",
                    "face_shape_label": "",
                    "consent_status": "source dataset terms apply",
                }
            )

    print(f"Manifiesto local generado: {output} ({len(records)} imágenes, {len(subjects)} sujetos)")
    print("Particiones por sujeto: train 70%, validation 15%, test 15% (aproximado).")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
