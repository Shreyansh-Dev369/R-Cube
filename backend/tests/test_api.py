import pytest
import asyncio
from httpx import AsyncClient, ASGITransport
from app.main import app
from app.seed.seed_data import seed_database

@pytest.fixture(scope="session")
def event_loop():
    loop = asyncio.get_event_loop_policy().new_event_loop()
    yield loop
    loop.close()

@pytest.fixture(autouse=True)
async def init_db():
    await seed_database()

@pytest.mark.asyncio
async def test_health():
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as ac:
        response = await ac.get("/health")
        assert response.status_code == 200
        assert response.json()["status"] == "healthy"

@pytest.mark.asyncio
async def test_categories():
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as ac:
        response = await ac.get("/api/materials/categories")
        assert response.status_code == 200
        data = response.json()
        assert len(data) >= 14 # All 14 industrial categories present
        slugs = [c["slug"] for c in data]
        assert "ferrous-metals" in slugs
        assert "non-ferrous-metals" in slugs
        assert "plastics-and-polymers" in slugs
        assert "electronic-waste" in slugs

@pytest.mark.asyncio
async def test_listings():
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as ac:
        response = await ac.get("/api/listings")
        assert response.status_code == 200
        listings = response.json()
        assert len(listings) >= 1
        first = listings[0]
        assert "listing_code" in first
        assert "unit_price" in first
        assert "grade" in first

@pytest.mark.asyncio
async def test_login_and_unified_business():
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as ac:
        login_res = await ac.post("/api/auth/login", json={
            "email": "enterprise@rcube.market",
            "password": "RcubeMaster2026!"
        })
        assert login_res.status_code == 200
        token = login_res.json()["access_token"]
        assert token is not None

        headers = {"Authorization": f"Bearer {token}"}
        me_res = await ac.get("/api/auth/me", headers=headers)
        assert me_res.status_code == 200
        biz = me_res.json()["business"]
        assert biz["supported_roles"] == "both" # Unified role
        assert biz["verification_status"] == "verified"

@pytest.mark.asyncio
async def test_ai_benchmark():
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as ac:
        res = await ac.get("/api/ai/benchmark")
        assert res.status_code == 200
        report = res.json()
        assert report["classes_count"] == 32
        assert "metrics" in report
        assert "latency_ms" in report
        assert report["status"] == "SYNTHETIC_CHROMATIC_BENCHMARK"
        assert "transparency_disclaimer" in report

@pytest.mark.asyncio
async def test_passport_lookup():
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as ac:
        # Lookup existing seeded order passport
        res = await ac.get("/api/orders/passport/R3-BATCH-CU-992144")
        assert res.status_code == 200
        passport = res.json()
        assert passport["batch_id"] == "R3-BATCH-CU-992144"
        assert passport["order_code"] == "PO-2026-7719"
        assert "chain_of_custody_hash" in passport
        assert len(passport["chain_of_custody_hash"]) == 64 # SHA-256 hex
