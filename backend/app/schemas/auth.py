from datetime import datetime

from pydantic import BaseModel, ConfigDict, EmailStr, Field

from app.models.user import UserRole


class UserCreate(BaseModel):
    full_name: str = Field(..., min_length=2, max_length=120, examples=["Julio Chávez"])
    email: EmailStr = Field(..., examples=["julio@facecut.pe"])
    phone: str | None = Field(default=None, max_length=30, examples=["+51 999 888 777"])
    password: str = Field(..., min_length=8, max_length=128, examples=["FaceCut123!"])
    role: UserRole = Field(default=UserRole.CLIENTE)


class UserLogin(BaseModel):
    email: EmailStr = Field(..., examples=["cliente@facecut.demo"])
    password: str = Field(..., min_length=1, examples=["FaceCut123!"])


class UserResponse(BaseModel):
    id: int
    full_name: str
    email: EmailStr
    phone: str | None
    role: UserRole
    is_active: bool
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserResponse


class UserRoleUpdate(BaseModel):
    role: UserRole


class RoleAccessResponse(BaseModel):
    area: str
    message: str
    allowed_roles: list[UserRole]
    current_role: UserRole
