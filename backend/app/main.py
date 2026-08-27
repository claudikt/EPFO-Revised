from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routers import auth, claims, dashboard, kyc, notifications, pf, user

app = FastAPI(
    title="myEPFO FastAPI Backend Service",
    description="Production-grade FastAPI backend for the myEPFO Member Portal",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc",
)

# Enable CORS for Next.js frontend communication
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "https://epfonew.vercel.app",
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "http://localhost:3001",
        "*",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register API Routers
app.include_router(auth.router)
app.include_router(user.router)
app.include_router(dashboard.router)
app.include_router(pf.router)
app.include_router(claims.router)
app.include_router(kyc.router)
app.include_router(notifications.router)


@app.get("/")
def health_check():
    return {
        "status": "online",
        "service": "myEPFO FastAPI Backend",
        "docs": "/docs",
        "version": "1.0.0",
    }
