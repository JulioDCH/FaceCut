# Arquitectura inicial de FaceCut

## Sprint 1

- **Cliente web:** React + TypeScript + Vite. La cámara y la vista previa viven en el navegador.
- **API prevista:** FastAPI; se confirma sobre Django REST para simplificar inferencia Python y documentación OpenAPI.
- **Persistencia prevista:** PostgreSQL solo para metadatos que tengan una finalidad definida. Las fotos no se almacenan por defecto.
- **Inferencia futura:** proceso separado del servidor web, con GPU para HairFastGAN cuando corresponda.

## Sprint 2 — HU-03 y TT-03 (en curso)

- **Landmarks:** MediaPipe Face Landmarker (`@mediapipe/tasks-vision`) se ejecuta en el navegador sobre la foto seleccionada. Se dibujan los puntos detectados en la vista previa; el detector informa ausencia de rostro y permite volver a intentar.
- **Privacidad y conexión:** la foto no se envía a una API. El navegador descarga el runtime WebAssembly y el modelo preentrenado desde CDN/Google Cloud Storage la primera vez; se requiere conexión para iniciar el detector y esta versión no es totalmente offline. Los pesos no se guardan en el repositorio.
- **Alcance:** detecta landmarks, pero aún no determina la forma del rostro. Esa clasificación se aborda en HU-04, Sprint 3.
- **Datos (TT-03):** `docs/datasets/README.md` registra fuentes candidatas, condiciones de licencia pendientes y reglas de organización. `docs/datasets/manifest.csv` es la plantilla para documentar muestras. No se copian fotos de terceros o usuarios al repositorio.
- **Candidatos de datos:** MUCT para validar landmarks, sujeto a confirmar licencia y acceso; el dataset descrito por Pasupa et al. queda como candidato para HU-04 y requiere revisión de licencia y sesgo.

## Flujo de imagen actual

1. La persona elige subir foto o abrir la cámara.
2. El cliente muestra el consentimiento y espera una aceptación explícita.
3. La imagen se valida y se mantiene temporalmente en memoria del navegador.
4. Al quitarla o cerrar la pestaña, se libera la vista previa y se detienen las pistas de cámara.

No hay petición de análisis ni endpoint de inferencia implementado todavía.

## Contrato API propuesto para Etapa 1

`POST /api/v1/face-analyses` — multipart `image` (JPEG/PNG/WebP, límite por definir) y `consent_version`.

Respuesta propuesta: `analysis_id`, `face_shape`, `confidence`, `landmarks_status` y recomendaciones con `style_id`, `name`, `reason` y `reference_image_id`. Aún no se persiste nada: confirmar retención y borrado antes de convertir el contrato en implementación.

Errores previstos: `400` imagen inválida, `413` archivo excede el límite, `422` rostro no detectable y `503` inferencia no disponible. OpenAPI será la fuente del contrato cuando se cree la API.

## Decisiones abiertas

- Validar MediaPipe en distintos navegadores y dispositivos y definir una alternativa sin conexión si se requiere.
- Definir taxonomía de formas, conjunto de datos, permisos de uso y evaluación con especialista.
- Definir umbral de confianza y cómo presentar incertidumbre al usuario.
- Verificar licencias de pesos, dependencias y referencias visuales del probador.
