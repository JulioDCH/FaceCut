# Datos para FaceCut

## Estado en Sprint 2

FaceCut no almacena fotografías de usuarios ni datasets en Git. El detector actual usa MediaPipe Face Landmarker en el navegador; las fotos se procesan en el dispositivo y no se envían a MediaPipe. El modelo preentrenado se descarga al navegador para ejecutar la detección.

## Fuente elegida: MUCT

MUCT se selecciona como referencia de HU-03/TT-03 porque contiene 3.755 caras de 276 personas con 76 landmarks manuales. Al-Bander et al. (2021) lo utilizaron en su trabajo sobre clasificación de forma facial y atributos de ojos.

**Condiciones de uso:** el artículo de la base describe disponibilidad para uso académico. El repositorio de origen pide respetar la privacidad de las personas y no reproducir las imágenes en publicaciones públicas. No hay una licencia estándar indicada en GitHub. Por eso, para FaceCut se plantea solo una evaluación académica local: no se suben las fotos, ni se muestran en la web o documentación. Si el uso cambia a comercial o se quieren publicar imágenes, primero se requiere permiso de los responsables del dataset.

## Organización local

Descarga los paquetes desde el [repositorio oficial de MUCT](https://github.com/StephenMilborrow/muct). Extrae los cinco paquetes de imágenes en `data/local/muct/images/` y el paquete de anotaciones en `data/local/muct/`. La estructura esperada es:

```text
data/local/muct/
├── images/               # imágenes descomprimidas de cámaras a–e
├── muct76-opencv.csv     # landmarks originales
└── manifest.csv          # índice local generado; no versionado
```

El dataset local ya está preparado. Para regenerar su manifiesto desde la raíz ejecuta `python scripts/prepare_muct_manifest.py`. El organizador valida que cada fila incluya 76 pares de coordenadas y que exista la imagen indicada. Omite anotaciones espejo sin foto correspondiente y asigna personas completas a `train`, `validation` y `test` en una partición determinista aproximada de 70/15/15, evitando que fotos de una misma persona aparezcan en dos subconjuntos. La preparación actual registró 3.755 imágenes de 276 personas: 2.585 train, 585 validation y 585 test.

Los directorios `data/local/` y `data/processed/` están excluidos de Git. No mezclar MUCT con fotos de usuarios ni subir fotografías, landmarks de usuarios o el manifiesto local.

## Esquema del manifiesto

El archivo local contiene estas columnas:

```csv
sample_id,source,source_version,license,split,subject_group,image_filename,annotation_version,landmark_count,face_shape_label,consent_status
```

Para MUCT, `face_shape_label` queda vacío: el dataset base aporta landmarks, no etiquetas de forma facial. Las etiquetas del estudio de Al-Bander fueron añadidas por expertos y no forman parte del paquete base de MUCT. El dataset de Pasupa et al. (2019), descrito como 500 imágenes en cinco formas, queda como posible fuente de Sprint 3; falta revisar su licencia y sesgo antes de adoptarlo.

## Referencias

- Milborrow, S., Morkel, J., & Nicolls, F. (2010). *The MUCT Landmarked Face Database*. Pattern Recognition Association of South Africa. https://milbo.org/muct/
- Al-Bander, B., Alzahrani, T., & Al-Nuaimy, W. (2021). *Integrated Multi-Model Face Shape and Eye Attributes Identification for Hair Style and Eyelashes Recommendation*. Computation, 9(5), 54. https://doi.org/10.3390/computation9050054
- Pasupa, K., Sunhem, W., & Loo, C. K. (2019). *A Hybrid Approach to Building Face Shape Classifier for Hairstyle Recommender System*. Expert Systems with Applications, 120, 439–449. https://doi.org/10.1016/j.eswa.2018.11.011
