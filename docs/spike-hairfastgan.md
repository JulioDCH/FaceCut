# TT-09 · Spike de HairFastGAN

**Estado:** investigación documental inicial. **No se ejecutó inferencia local** porque este equipo de desarrollo es Windows y el proyecto oficial indica Linux, GPU NVIDIA, CUDA/cuDNN y Python 3.10. La página oficial también requiere PyTorch 1.13.1 o superior y descargar los modelos preentrenados desde Hugging Face.

## Resultado

- HairFastGAN es una opción técnica plausible para la etapa de probador virtual; no es un servicio web listo para conectar tal cual.
- El repositorio oficial publica el código con licencia MIT. Esto no resuelve por sí solo los derechos de cada peso, dataset o imagen de referencia; revisar cada artefacto por separado antes de distribuir.
- El flujo oficial de inferencia recibe una foto de rostro, referencias de forma/color de cabello y un destino de salida. Para FaceCut habrá que diseñar una galería curada y licenciada y una API de inferencia aparte.
- Requisitos documentados: Linux, GPU NVIDIA y CUDA/cuDNN, Python 3.10 y PyTorch 1.13.1+.

## Siguiente experimento

En un host Linux con GPU: preparar entorno aislado según las dependencias fijadas por el proyecto, descargar pesos oficiales, ejecutar un caso de ejemplo y medir latencia, memoria GPU, calidad, estabilidad y licencias de cada archivo. Registrar la configuración exacta y decidir si se hospeda o se sustituye por una alternativa.

## Fuentes consultadas

- Repositorio oficial: https://github.com/AIRI-Institute/HairFastGAN
- Pesos publicados por el instituto: https://huggingface.co/AIRI-Institute/HairFastGAN
- Artículo NeurIPS 2024: https://proceedings.neurips.cc/paper_files/paper/2024/file/50f1dd93c57ba57fe246fba9e64f5b20-Paper-Conference.pdf
