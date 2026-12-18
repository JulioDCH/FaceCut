# FaceCut

Plataforma web para la gestión de barberías que permite a los clientes consultar servicios, reservar citas y recibir recomendaciones personalizadas de cortes de cabello según la forma de su rostro. Incluye un sitio web para clientes y un panel de gestión para barberos y administradores.

> **Estado del proyecto:** En desarrollo (fase inicial). El nombre *FaceCut* es provisional.

---

## Funcionalidades principales

### Clientes
- Registro e inicio de sesión con autenticación por roles.
- Consulta de catálogo de servicios, precios, duración y portafolio de barberos.
- Reserva de citas paso a paso (servicio, barbero, fecha y hora disponibles), con opción de cancelar o reprogramar.
- Análisis de forma de rostro mediante cámara del navegador o subida de foto (ovalado, redondo, cuadrado, alargado, corazón).
- Recomendación de cortes de cabello con explicación y reserva directa desde la sugerencia.
- Recordatorios de cita por correo o WhatsApp, valoraciones y control de privacidad (consentimiento y borrado de datos).

### Barberos
- Calendario semanal de citas y marcado de citas como atendidas.
- Historial de cortes y notas por cliente.

### Administradores
- Panel de administración con menú lateral, tablas y filtros.
- Gestión de servicios, precios, duración, barberos, horarios, días libres y citas.
- Dashboard de métricas (ingresos, servicios más pedidos y horas pico).

---

## Decisiones de diseño y arquitectura

- **Diseño UI/UX:** Estilo minimalista claro (fondo crema, verde oliva como color de acento, esquinas redondeadas), pensado para escritorio y adaptable a pantallas pequeñas.
- **Frontend:** React + TypeScript.
- **Backend:** FastAPI con API REST documentada en OpenAPI (`/docs`).
- **Base de datos:** PostgreSQL.
- **Visión por computador:** Detección de *landmarks* faciales + clasificador de forma de rostro + motor de reglas para sugerencia de cortes, siguiendo el enfoque de Alzahrani et al. (2021).
- **Despliegue previsto:** Docker, frontend en Vercel o Netlify y backend en un servicio web.

---

## Privacidad y consentimiento

- Se solicita consentimiento explícito antes de activar la cámara del navegador o procesar una fotografía.
- Las imágenes no se almacenan sin autorización del cliente.
- El usuario puede eliminar sus fotos y datos personales desde su cuenta.

---

## Plan de sprints

| Sprint | Objetivo | Historias / Tareas |
| :--- | :--- | :--- |
| **S1** | Base del sistema: diseño, datos, autenticación, catálogo y barberos | HU-01, HU-02, HU-03, TT-01, TT-02 |
| **S2** | Reserva y gestión de citas | HU-04, HU-05 |
| **S3** | Agenda, historial y panel de administración | HU-06, HU-07, HU-08, TT-03 |
| **S4** | Análisis de rostro y recomendación | HU-09, HU-10, HU-11, HU-12, TT-04 |
| **S5** | Integración, dashboard y recordatorios | HU-13, HU-14, HU-15, HU-16 |
| **S6** | Pulido, pruebas con usuarios y despliegue | HU-17, HU-18, HU-19, TT-05, TT-06, TT-07 |

---

## Backlog del producto

### Prioridad alta (MVP)

| ID | Épica | Historia de usuario | Sprint | Pts |
| :--- | :--- | :--- | :---: | :---: |
| HU-01 | Autenticación y roles | Registrarse e iniciar sesión con permisos según rol (cliente, barbero, administrador). | S1 | 5 |
| HU-02 | Catálogo | Gestionar servicios, precios y duración. | S1 | 3 |
| HU-03 | Barberos | Registrar barberos con sus horarios y días libres. | S1 | 5 |
| HU-04 | Reserva de citas | Elegir servicio, barbero, fecha y hora disponibles y confirmar la cita en pasos. | S2 | 8 |
| HU-05 | Gestión de citas | Cancelar o reprogramar citas (cliente) y ver/modificar cualquier cita (administrador). | S2 | 5 |
| HU-06 | Agenda del barbero | Ver calendario semanal y marcar citas como atendidas. | S3 | 5 |
| HU-07 | Clientes e historial | Consultar el historial de cortes y notas de un cliente. | S3 | 5 |
| HU-08 | Panel de administración | Gestionar el negocio desde un panel con menú lateral, tablas y filtros. | S3 | 5 |
| HU-09 | Consentimiento y privacidad | Aceptar el uso de cámara y foto antes del análisis sin guardar sin permiso. | S4 | 3 |
| HU-10 | Captura de imagen | Usar la cámara del navegador o subir una foto para analizar el rostro. | S4 | 5 |
| HU-11 | Forma de rostro | Detectar la forma del rostro (ovalado, redondo, cuadrado, alargado, corazón). | S4 | 13 |
| HU-12 | Sugerencias de corte | Ver cortes recomendados para la forma de rostro con una breve explicación. | S4 | 8 |
| HU-13 | Reservar desde la recomendación | Reservar directamente el corte sugerido con un barbero disponible. | S5 | 5 |

### Prioridad media

| ID | Épica | Historia de usuario | Sprint | Pts |
| :--- | :--- | :--- | :---: | :---: |
| HU-14 | Dashboard | Ver ingresos, servicios más pedidos y horas pico. | S5 | 8 |
| HU-15 | Recordatorios | Recibir recordatorios de cita por correo o WhatsApp. | S5 | 5 |
| HU-16 | Borrado de datos | Eliminar fotos y datos desde la cuenta del cliente. | S5 | 3 |
| HU-17 | Valoraciones | Calificar el servicio y al barbero. | S6 | 3 |
| HU-18 | Portafolio de barberos | Ver trabajos anteriores de cada barbero. | S6 | 5 |
| HU-19 | Corrección del modelo | Confirmar o corregir la forma de rostro detectada para mejorar el sistema. | S6 | 5 |

### Prioridad baja (mejoras futuras)

| ID | Épica | Historia de usuario | Sprint | Pts |
| :--- | :--- | :--- | :---: | :---: |
| HU-20 | Pagos | Pagar un adelanto en línea para asegurar la cita. | Futuro | 8 |
| HU-21 | Fidelización | Acumular puntos por visitas frecuentes. | Futuro | 5 |
| HU-22 | Probador virtual | Ver cómo quedaría un corte mediante modelo generativo (demo aparte). | Futuro | 13 |
| HU-23 | Inventario | Controlar productos y stock de la barbería. | Futuro | 5 |

### Tareas técnicas transversales

| ID | Tarea técnica | Sprint |
| :--- | :--- | :---: |
| TT-01 | Diseño del modelo de datos y API REST documentada (OpenAPI). | S1 |
| TT-02 | Sistema de diseño en React + TypeScript (minimalista claro, verde oliva). | S1 |
| TT-03 | Conseguir y organizar dataset de formas de rostro; validar etiquetas con un barbero. | S3–S4 |
| TT-04 | Entrenar y evaluar el clasificador (exactitud, matriz de confusión) y definir reglas de recomendación. | S4 |
| TT-05 | Pruebas básicas del backend y del flujo de reserva. | S6 |
| TT-06 | Despliegue con Docker (frontend en Vercel o Netlify, backend en servicio web). | S6 |
| TT-07 | README, capturas y video demo en GitHub. | S6 |

---

## Criterios de terminado (Definition of Done)

- La historia funciona en el navegador y se visualiza correctamente en escritorio y pantalla pequeña.
- El código está en el repositorio y pasa las pruebas básicas.
- Se verificó con datos de ejemplo y se documentó en el `README.md`.
- En las historias con cámara, el consentimiento se muestra antes de activarla.

---

## Ejecución local

### Con Docker Compose (PostgreSQL + Backend + Frontend)

```bash
docker compose up --build
```

- Frontend: `http://localhost:5173`
- Backend API / Swagger OpenAPI: `http://localhost:8000/docs`

### Sin Docker (desarrollo rápido con SQLite)

**Backend:**
```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate   # En Windows: .venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

**Frontend:**
```bash
cd frontend
npm install
npm run dev
```

**Pruebas del backend:**
```bash
cd backend
pytest -v
```

### Cuentas de ejemplo (HU-01)

Al iniciar el backend se cargan automáticamente tres cuentas de prueba (contraseña para todas: `FaceCut123!`):

| Rol | Correo |
| :--- | :--- |
| Cliente | `cliente@facecut.demo` |
| Barbero | `barbero@facecut.demo` |
| Administrador | `admin@facecut.demo` |

---

## Referencias

- Alzahrani et al. (2021) — Enfoque base para clasificación de forma de rostro y motor de reglas de recomendación de cortes.
