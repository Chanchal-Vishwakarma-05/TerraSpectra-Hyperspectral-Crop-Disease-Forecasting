
from fastapi import APIRouter
from backend.services.data_service import get_dashboard_counts

router = APIRouter(prefix="/dashboard", tags=["Dashboard"])


@router.get("/stats")
def get_dashboard_stats():
    counts = get_dashboard_counts()

    return {
        **counts,
        "message": "Dashboard statistics fetched successfully",
    }
