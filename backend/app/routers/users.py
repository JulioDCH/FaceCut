from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.core.deps import require_roles
from app.database import get_db
from app.models.user import User, UserRole
from app.schemas.auth import RoleAccessResponse, UserResponse, UserRoleUpdate

router = APIRouter(prefix="/api/v1", tags=["Usuarios y roles"])


@router.get(
    "/users",
    response_model=list[UserResponse],
    summary="Listar usuarios (solo administrador)",
)
def list_users(
    db: Session = Depends(get_db),
    _: User = Depends(require_roles(UserRole.ADMINISTRADOR)),
) -> list[UserResponse]:
    users = db.scalars(select(User).order_by(User.id.asc())).all()
    return [UserResponse.model_validate(u) for u in users]


@router.patch(
    "/users/{user_id}/role",
    response_model=UserResponse,
    summary="Actualizar el rol de un usuario (solo administrador)",
)
def update_user_role(
    user_id: int,
    payload: UserRoleUpdate,
    db: Session = Depends(get_db),
    _: User = Depends(require_roles(UserRole.ADMINISTRADOR)),
) -> UserResponse:
    user = db.get(User, user_id)
    if user is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Usuario no encontrado.",
        )
    user.role = payload.role
    db.commit()
    db.refresh(user)
    return UserResponse.model_validate(user)


@router.get(
    "/roles/cliente",
    response_model=RoleAccessResponse,
    summary="Verificar acceso al espacio de clientes",
)
def client_area(
    current_user: User = Depends(require_roles(UserRole.CLIENTE, UserRole.ADMINISTRADOR)),
) -> RoleAccessResponse:
    return RoleAccessResponse(
        area="cliente",
        message="Acceso concedido al espacio de clientes.",
        allowed_roles=[UserRole.CLIENTE, UserRole.ADMINISTRADOR],
        current_role=current_user.role,
    )


@router.get(
    "/roles/barbero",
    response_model=RoleAccessResponse,
    summary="Verificar acceso al espacio de barberos",
)
def barber_area(
    current_user: User = Depends(require_roles(UserRole.BARBERO, UserRole.ADMINISTRADOR)),
) -> RoleAccessResponse:
    return RoleAccessResponse(
        area="barbero",
        message="Acceso concedido al espacio de barberos.",
        allowed_roles=[UserRole.BARBERO, UserRole.ADMINISTRADOR],
        current_role=current_user.role,
    )


@router.get(
    "/roles/administrador",
    response_model=RoleAccessResponse,
    summary="Verificar acceso al panel de administración",
)
def admin_area(
    current_user: User = Depends(require_roles(UserRole.ADMINISTRADOR)),
) -> RoleAccessResponse:
    return RoleAccessResponse(
        area="administrador",
        message="Acceso concedido al panel de administración.",
        allowed_roles=[UserRole.ADMINISTRADOR],
        current_role=current_user.role,
    )
