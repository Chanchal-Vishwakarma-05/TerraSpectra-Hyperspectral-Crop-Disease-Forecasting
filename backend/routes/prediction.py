
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field

from backend.services.prediction_service import predict_pathogen

router = APIRouter(
    prefix="/prediction",
    tags=["Prediction"]
)


class PredictionRequest(BaseModel):
    features: list[float] = Field(
        min_length=408,
        max_length=408,
        description="408 extracted hyperspectral features"
    )


@router.post("/predict")
def predict(request: PredictionRequest):
    try:
        result = predict_pathogen(request.features)

        return {
            "status": "success",
            "predicted_pathogen": result,
            "model_type": "single_class_baseline"
        }

    except FileNotFoundError as error:
        raise HTTPException(status_code=500, detail=str(error))

    except ValueError as error:
        raise HTTPException(status_code=400, detail=str(error))

    except Exception as error:
        raise HTTPException(status_code=500, detail=str(error))
