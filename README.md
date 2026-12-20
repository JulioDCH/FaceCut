# FaceCut

Recomendador web de cortes según la forma del rostro, con un probador virtual como etapa posterior. El usuario carga una foto o usa su cámara, recibe estilos sugeridos y podrá comparar cómo se vería un corte elegido.

## Alcance del producto

- **Etapa 1, sprints 1–4:** base web, consentimiento, captura, landmarks, datos, clasificador y recomendador.
- **Etapa 2, sprints 5–6:** servicio de probador virtual basado en HairFastGAN y galería de referencias con licencia.
- **Cierre, sprint 7:** pruebas, despliegue y documentación.
- **Fuera de alcance:** reservas y agenda, pagos, cuentas y gestión de varias barberías.

## Prototipo disponible

La versión actual incluye la landing, el diseño minimalista claro (crema `#F6F4EF`, verde oliva `#3D5A47`), carga de foto, captura con cámara y consentimiento antes de abrir cualquiera de las dos opciones. La imagen se mantiene en el navegador, no se envía al servidor y se quita al cerrar la página o pulsar «Quitar foto».

### Organización del frontend

```text
frontend/
├── index.html             # Estructura semántica y contenido de la página
├── styles.css             # Tokens visuales, componentes y responsive
├── assets/
│   └── retrato-facecut.png
└── src/
    ├── main.js            # Punto de entrada y composición
    ├── consent.js         # Diálogo y decisión de consentimiento
    └── photo-capture.js   # Carga, vista previa y ciclo de vida de cámara
```

La interfaz está separada por responsabilidades y no necesita código inline ni dependencias para el prototipo. La arquitectura React + TypeScript sigue siendo la dirección objetivo antes de añadir el clasificador y el recomendador; esta base conserva la ejecución local sencilla mientras se consolida el diseño.

### Ejecutar localmente

Necesitas Python 3.10 o superior. Desde la carpeta del proyecto:

```powershell
python backend/server.py
```

Abre [http://localhost:8000](http://localhost:8000). Mantén la terminal abierta. El acceso a la cámara funciona en `localhost` y requiere permiso del navegador.

> El reconocimiento facial, las recomendaciones y el probador virtual todavía no están implementados. El prototipo no conserva la aceptación entre sesiones ni transmite fotos.

## Backlog y sprints

Se propone una duración de dos semanas por sprint (14 semanas en total). Los puntos son relativos y se ajustarán al validar el trabajo.

| Sprint | Objetivo | Entregable | Historias y tareas |
|---|---|---|---|
| S1 | Base del proyecto | Landing, captura con consentimiento y spike del probador | HU-01, HU-02, HU-08; TT-01, TT-02, TT-09 |
| S2 | Detección facial y datos | Landmarks y dataset organizado | HU-03, TT-03 |
| S3 | Clasificador | Modelo de forma de rostro evaluado | HU-04, TT-04 |
| S4 | Recomendador completo | De la foto a cortes sugeridos; cierre de Etapa 1 | HU-05, HU-06, HU-07, HU-09, HU-10, HU-11 |
| S5 | Servicio del probador | API de inferencia con HairFast y galería licenciada | HU-12, HU-13, TT-05 |
| S6 | Integración del probador | Probar el corte desde la sugerencia, antes/después | HU-14, HU-15, HU-16, HU-17 |
| S7 | Cierre | Pruebas, despliegue y documentación | TT-06, TT-07, TT-08 |

### Épica A · Base y diseño

**HU-08 · Landing y diseño base** — Alta · S1 · 5 pts  
Como usuario, quiero una página de inicio clara y consistente con el diseño B para entender qué hace FaceCut.

- Muestra la propuesta de valor y un botón visible «Analizar mi rostro».
- Usa crema `#F6F4EF`, verde oliva `#3D5A47`, Manrope para títulos e Inter para texto.
- Se adapta a pantallas pequeñas y conserva buen contraste.
- Los controles funcionan con teclado.
- Incluye componentes visuales base y rutas principales.

### Épica B · Captura y privacidad

**HU-01 · Consentimiento y privacidad** — Alta · S1 · 3 pts  
Como usuario, quiero aceptar el uso de la cámara o de mi foto antes del análisis, y que no se guarde sin mi permiso.

- Antes de abrir cámara o selector de foto, explica para qué se usará la imagen y cuánto tiempo se conserva.
- Sin aceptación, no se abre cámara ni selector ni se procesa la imagen.
- Aclara que el resultado es una recomendación aproximada.
- Registra solo el consentimiento necesario, sin datos personales innecesarios.
- Revisar los requisitos aplicables de la Ley de Protección de Datos Personales de Perú.

**HU-02 · Captura de imagen** — S1 · criterios por definir.  
Permitir una foto de frente mediante archivo o cámara, validar tipo y tamaño, mostrar una vista previa y permitir quitarla.

### Historias para completar en refinamiento

El backlog recibido enumera, pero no incluye el detalle de aceptación, de estas historias. Se completarán antes de estimarlas como tareas listas:

- **HU-03:** detección de landmarks faciales y organización de datos.
- **HU-04:** clasificador geométrico/CNN de forma de rostro y evaluación.
- **HU-05–HU-07, HU-09–HU-11:** resultados del análisis, recomendaciones, explicaciones, selección y flujo completo.
- **HU-12–HU-17:** generación, integración, controles y comparación del probador virtual.

## Arquitectura objetivo

- **Frontend:** React + TypeScript, escritorio primero y adaptable.
- **API:** FastAPI (la decisión frente a Django REST queda por confirmar).
- **Datos:** PostgreSQL para metadatos estrictamente necesarios; no almacenar imágenes por defecto.
- **Visión:** landmarks con MediaPipe o dlib; clasificación geométrica y CNN con métricas y evaluación.
- **Probador virtual:** evaluar HairFastGAN (NeurIPS 2024), GPU, tiempos y licencias de las referencias antes de integrar.
- **Despliegue:** contenedores y servicio compatible con GPU para inferencia si la evaluación lo justifica.

## Privacidad y límites

El prototipo no persiste imágenes ni consentimiento y el servidor local solo entrega la página estática. La detección, el almacenamiento del consentimiento y cualquier envío a una API requerirán especificar finalidad, retención, eliminación, controles de acceso y base legal antes de activarse.

## Criterios de terminado

- Criterios de aceptación revisados y demostrables.
- Flujo verificado en escritorio y móvil.
- Procesamiento de imágenes y consentimiento documentados.
- Clasificador evaluado con datos separados y métricas por clase antes de presentarlo como recomendación.
- Dependencias y licencias de modelos, datasets y fotos registradas.
