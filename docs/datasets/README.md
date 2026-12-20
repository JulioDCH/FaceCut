# Datos para FaceCut

## Estado en Sprint 2

FaceCut todavía no incluye fotografías de personas ni pesos de entrenamiento en el repositorio. El detector de landmarks funciona en el navegador con MediaPipe Face Landmarker y un modelo preentrenado; por ahora no entrenamos un clasificador de forma del rostro. La imagen del usuario permanece en el dispositivo y no se envía al servicio de MediaPipe: el navegador descarga el runtime y los pesos públicos del modelo.

## Referencias consideradas

| Recurso | Uso previsto | Estado y cuidado |
|---|---|---|
| MUCT, descrito por Al-Bander et al. (2021) | Evaluar landmarks faciales; el artículo indica 3.755 caras de 276 personas con 76 landmarks manuales | Fuente candidata. Antes de descargar o redistribuir imágenes, confirmar licencia, condiciones de acceso y consentimiento aplicable. Mantener separado de los datos de usuarios. |
| Face-shape dataset de Pasupa et al. (2019) | Referencia candidata para HU-04 del Sprint 3, no para entrenar landmarks | El artículo describe 500 imágenes de mujeres con cinco etiquetas, filtradas con acuerdo de anotadores. Revisar licencia y sesgo de cobertura antes de usar. |
| Fotos de usuarios | Solo análisis solicitado en la sesión | No se guardan en el proyecto ni se recopilan para entrenamiento. |

## Organización cuando se autorice un dataset

```text
data/
├── README.md             # fuente, licencia, permisos y procedimiento
├── manifest.csv          # metadatos sin nombres ni rutas personales
├── raw/                  # copia de origen, solo si la licencia lo permite
├── processed/            # imágenes normalizadas, si la licencia lo permite
└── annotations/          # landmarks y etiquetas con versión de esquema
```

No agregar imágenes personales, datos biométricos ni datasets descargados a Git. Mantener `raw/` fuera de control de versiones. Para particiones de entrenamiento y evaluación, separar por identidad/sujeto y no por imagen, para evitar que fotos de una misma persona aparezcan en ambos grupos.

## Plantilla de `manifest.csv`

```csv
sample_id,source,source_version,license,split,subject_group,annotation_version,landmark_count,face_shape_label,consent_status
```

`subject_group` debe ser un identificador seudónimo del dataset, nunca un nombre. `face_shape_label` queda vacío cuando solo se anotan landmarks. Registrar la licencia y el origen antes de incorporar cualquier muestra.

## Referencias

- Al-Bander, B., Alzahrani, T., & Al-Nuaimy, W. (2021). *Integrated Multi-Model Face Shape and Eye Attributes Identification for Hair Style and Eyelashes Recommendation*. Computation, 9(5), 54. https://doi.org/10.3390/computation9050054
- Pasupa, K., Sunhem, W., & Loo, C. K. (2019). *A Hybrid Approach to Building Face Shape Classifier for Hairstyle Recommender System*. Expert Systems with Applications, 120, 439–449. https://doi.org/10.1016/j.eswa.2018.11.011
