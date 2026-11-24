from fastapi import APIRouter, Depends

from app.core.dependencies import get_current_researcher


router = APIRouter(
    prefix="/researcher",
    tags=["Researcher"],
)


@router.get("/protected")
def protected_researcher_endpoint(
    current_researcher: str = Depends(get_current_researcher),
):
    return {
        "message": "Access granted to researcher endpoint.",
        "username": current_researcher,
        "authenticated": True,
    }