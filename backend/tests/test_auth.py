from fastapi.testclient import TestClient


def _register(client: TestClient, email: str, role: str = "cliente", password: str = "FaceCut123!"):
    return client.post(
        "/api/v1/auth/register",
        json={
            "full_name": f"Usuario {role}",
            "email": email,
            "phone": "+51 999 111 222",
            "password": password,
            "role": role,
        },
    )


def test_health_and_openapi(client: TestClient):
    res = client.get("/api/v1/health")
    assert res.status_code == 200
    assert res.json()["status"] == "ok"

    schema = client.get("/openapi.json")
    assert schema.status_code == 200
    assert "/api/v1/auth/register" in schema.json()["paths"]


def test_register_login_and_me(client: TestClient):
    reg = _register(client, "nuevo@facecut.pe", role="cliente")
    assert reg.status_code == 201
    body = reg.json()
    assert body["token_type"] == "bearer"
    assert body["user"]["email"] == "nuevo@facecut.pe"
    assert body["user"]["role"] == "cliente"

    dup = _register(client, "nuevo@facecut.pe", role="cliente")
    assert dup.status_code == 409

    login_ok = client.post(
        "/api/v1/auth/login",
        json={"email": "nuevo@facecut.pe", "password": "FaceCut123!"},
    )
    assert login_ok.status_code == 200
    token = login_ok.json()["access_token"]

    login_bad = client.post(
        "/api/v1/auth/login",
        json={"email": "nuevo@facecut.pe", "password": "wrong-password"},
    )
    assert login_bad.status_code == 401

    me = client.get("/api/v1/auth/me", headers={"Authorization": f"Bearer {token}"})
    assert me.status_code == 200
    assert me.json()["email"] == "nuevo@facecut.pe"

    unauth = client.get("/api/v1/auth/me")
    assert unauth.status_code == 401


def test_role_permissions_matrix(client: TestClient):
    cliente_token = _register(client, "c@facecut.pe", role="cliente").json()["access_token"]
    barbero_token = _register(client, "b@facecut.pe", role="barbero").json()["access_token"]
    admin_res = _register(client, "a@facecut.pe", role="administrador").json()
    admin_token = admin_res["access_token"]

    # Cliente: can access cliente area, blocked from barbero/admin/users
    assert client.get("/api/v1/roles/cliente", headers={"Authorization": f"Bearer {cliente_token}"}).status_code == 200
    assert client.get("/api/v1/roles/barbero", headers={"Authorization": f"Bearer {cliente_token}"}).status_code == 403
    assert client.get("/api/v1/roles/administrador", headers={"Authorization": f"Bearer {cliente_token}"}).status_code == 403
    assert client.get("/api/v1/users", headers={"Authorization": f"Bearer {cliente_token}"}).status_code == 403

    # Barbero: can access barbero area, blocked from cliente/admin/users
    assert client.get("/api/v1/roles/barbero", headers={"Authorization": f"Bearer {barbero_token}"}).status_code == 200
    assert client.get("/api/v1/roles/cliente", headers={"Authorization": f"Bearer {barbero_token}"}).status_code == 403
    assert client.get("/api/v1/roles/administrador", headers={"Authorization": f"Bearer {barbero_token}"}).status_code == 403
    assert client.get("/api/v1/users", headers={"Authorization": f"Bearer {barbero_token}"}).status_code == 403

    # Administrador: can access all areas, list users, and update roles
    assert client.get("/api/v1/roles/cliente", headers={"Authorization": f"Bearer {admin_token}"}).status_code == 200
    assert client.get("/api/v1/roles/barbero", headers={"Authorization": f"Bearer {admin_token}"}).status_code == 200
    assert client.get("/api/v1/roles/administrador", headers={"Authorization": f"Bearer {admin_token}"}).status_code == 200

    users_res = client.get("/api/v1/users", headers={"Authorization": f"Bearer {admin_token}"})
    assert users_res.status_code == 200
    users = users_res.json()
    assert len(users) == 3

    cliente_id = next(u["id"] for u in users if u["email"] == "c@facecut.pe")
    patch_res = client.patch(
        f"/api/v1/users/{cliente_id}/role",
        json={"role": "barbero"},
        headers={"Authorization": f"Bearer {admin_token}"},
    )
    assert patch_res.status_code == 200
    assert patch_res.json()["role"] == "barbero"
