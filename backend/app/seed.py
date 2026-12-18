from sqlalchemy import select
from sqlalchemy.orm import Session

from app.core.security import hash_password
from app.models.user import User, UserRole

DEMO_USERS = [
    {
        "full_name": "Camila Torres",
        "email": "cliente@facecut.demo",
        "phone": "+51 987 654 321",
        "password": "FaceCut123!",
        "role": UserRole.CLIENTE,
    },
    {
        "full_name": "Mateo Paredes",
        "email": "barbero@facecut.demo",
        "phone": "+51 987 654 322",
        "password": "FaceCut123!",
        "role": UserRole.BARBERO,
    },
    {
        "full_name": "Julio Chávez",
        "email": "admin@facecut.demo",
        "phone": "+51 987 654 323",
        "password": "FaceCut123!",
        "role": UserRole.ADMINISTRADOR,
    },
]


def seed_demo_users(db: Session) -> None:
    created = False
    for data in DEMO_USERS:
        existing = db.scalar(select(User).where(User.email == data["email"]))
        if existing is None:
            db.add(
                User(
                    full_name=data["full_name"],
                    email=data["email"],
                    phone=data["phone"],
                    hashed_password=hash_password(data["password"]),
                    role=data["role"],
                )
            )
            created = True
    if created:
        db.commit()
