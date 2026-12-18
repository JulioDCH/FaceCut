from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import settings
from app.database import Base, SessionLocal, engine
from app.routers import auth, users
from app.seed import seed_demo_users


@asynccontextmanager
async def lifespan(_: FastAPI):
    Base.metadata.create_all(bind=engine)
    if settings.seed_demo_users:
        with SessionLocal() as db:
            seed_demo_users(db)
    yield


app = FastAPI(
    title=settings.app_name,
    version=settings.app_version,
    description=(
        "API REST de FaceCut para gestión de barberías, reservas y "
        "recomendación de cortes según forma de rostro."
    ),
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(users.router)


@app.get("/api/v1/health", tags=["Sistema"], summary="Verificar estado de la API")
def health_check() -> dict[str, str]:
    return {"status": "ok", "service": settings.app_name}
