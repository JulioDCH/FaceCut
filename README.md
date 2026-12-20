# FaceCut

Recomendador de cortes según la forma del rostro con probador virtual como segunda etapa. La persona carga una foto o usa la cámara, recibe estilos sugeridos y podrá previsualizar el corte elegido.

## Estado

**Sprint 1 completado:** landing responsive, diseño base, consentimiento antes de acceder a fotos/cámara, captura local y spike documental de HairFastGAN. La captura funciona, pero el reconocimiento facial, la clasificación, las recomendaciones y el probador aún no están conectados.

**Sprint 2 completado:** HU-03 detecta 478 landmarks con MediaPipe en el navegador. TT-03 organiza localmente MUCT: 3.755 muestras de 276 personas, validadas y separadas por sujeto en entrenamiento, validación y evaluación. Las imágenes y el manifiesto local están excluidos de Git por las condiciones de privacidad del dataset; se regeneran con `python scripts/prepare_muct_manifest.py`. La forma del rostro todavía no se clasifica; corresponde al Sprint 3.

## Tecnologías

- Frontend: React, TypeScript, Vite y CSS.
- Backend de siguientes etapas: FastAPI (decisión inicial para este proyecto).
- Persistencia futura: PostgreSQL, solo para metadatos con finalidad definida.
- Visión: MediaPipe Face Landmarker para landmarks locales; clasificador geométrico/CNN en Sprint 3.
- Probador previsto: HairFastGAN en un entorno Linux con GPU NVIDIA y CUDA/cuDNN.
- Diseño: crema `#F6F4EF`, verde oliva `#3D5A47`, Manrope e Inter.

## Ejecutar

Requisitos: Node.js compatible con Vite y npm.

```powershell
cd frontend
npm install
npm run dev
```

Abre la URL que muestra Vite (normalmente `http://localhost:5173`). Para una compilación de producción local: `npm run build`; para revisar tipos: `npm run typecheck`.

## Estructura

```text
frontend/
├── public/assets/               # Imágenes estáticas de la portada
├── src/
│   ├── components/
│   │   ├── ConsentDialog.tsx    # Modal y control del consentimiento
│   │   ├── LandmarkOverlay.tsx  # Visualización de puntos faciales
│   │   └── PhotoCapture.tsx     # Selección, vista previa, cámara y análisis
│   ├── services/
│   │   └── faceLandmarker.ts    # Carga y ejecución local de MediaPipe
│   ├── App.tsx                  # Composición de la landing
│   ├── main.tsx                 # Entrada de React
│   └── styles.css               # Sistema visual y responsive
├── package.json / package-lock.json
└── vite.config.ts
docs/                            # Arquitectura, datasets y spike de HairFastGAN
scripts/prepare_muct_manifest.py # Valida MUCT y prepara particiones por sujeto
```

## Privacidad en el prototipo

No se accede a la cámara ni al selector de archivos hasta que el usuario acepta el aviso. La foto se queda en memoria del navegador, no se transmite ni se persiste. Al quitarla se libera la vista previa; al salir se detiene la cámara. Se informa que el resultado futuro será orientativo. La aceptación no se registra en un backend porque todavía no existe análisis remoto.

## Backlog resumido

| Sprint | Objetivo | Entregable | Historias / tareas |
|---|---|---|---|
| S1 | Base del proyecto | Repo, landing, captura con consentimiento y spike HairFastGAN | HU-01, HU-02, HU-08; TT-01, TT-02, TT-09 |
| S2 | Detección facial y datos | Landmarks y dataset organizado | HU-03, TT-03 |
| S3 | Clasificador | Modelo de rostro evaluado | HU-04, TT-04 |
| S4 | Recomendador | Flujo de foto a sugerencias; cierre Etapa 1 | HU-05–HU-07, HU-09–HU-11 |
| S5–S6 | Probador virtual | Servicio e integración HairFastGAN | HU-12–HU-17, TT-05 |
| S7 | Cierre | Pruebas, despliegue y documentación | TT-06–TT-08 |

Las historias posteriores a S1 todavía requieren criterios de aceptación detallados. Ver [arquitectura](docs/architecture.md) y [spike HairFastGAN](docs/spike-hairfastgan.md).

## Fuera de alcance

Reservas y agenda, pagos, autenticación y cuentas para varias barberías.

## Entregables de S1

- **HU-08:** landing, llamada a la acción, paleta/tipografía y layout adaptable.
- **HU-01:** consentimiento antes de cualquier acceso a imagen; imagen de solo sesión.
- **HU-02:** carga con validación JPG/PNG/WebP, límite de 12 MB, vista previa, quitar imagen y captura con cámara.
- **TT-01:** arquitectura y contrato API propuesto en `docs/architecture.md`.
- **TT-02:** React + TypeScript y tokens/componentes base en `src/styles.css`.
- **TT-09:** spike documental y decisión de viabilidad en `docs/spike-hairfastgan.md`.

**Privacidad Perú:** el consentimiento actual es una barrera funcional del prototipo, no una evaluación legal completa. El nuevo Reglamento de la Ley N.º 29733, aprobado por D.S. N.º 016-2024-JUS, entró en vigor el 31 de marzo de 2025; revisar el flujo de consentimiento, información, conservación y tratamiento biométrico con la persona responsable antes de desplegar o enviar imágenes a una API.
