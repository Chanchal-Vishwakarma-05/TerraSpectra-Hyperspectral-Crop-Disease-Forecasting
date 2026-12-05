
import joblib
import numpy as np
from pathlib import Path

# Project root directory
BASE_DIR = Path(__file__).resolve().parents[2]

MODEL_PATH = BASE_DIR / "ml-engine" / "models" / "crop_disease_model.pkl"
COLUMNS_PATH = BASE_DIR / "ml-engine" / "models" / "feature_columns.pkl"

model = None
feature_columns = None


def load_model():
    global model, feature_columns

    if model is None:
        if not MODEL_PATH.exists() or not COLUMNS_PATH.exists():
            raise FileNotFoundError("Trained model files not found.")

        model = joblib.load(MODEL_PATH)
        feature_columns = joblib.load(COLUMNS_PATH)

    return model, feature_columns


def predict_pathogen(features):
    trained_model, columns = load_model()

    if len(features) != len(columns):
        raise ValueError(
            f"Expected {len(columns)} features, received {len(features)}."
        )

    values = np.asarray(features, dtype=float)

    if not np.isfinite(values).all():
        raise ValueError("Features must contain only valid numeric values.")

    prediction = trained_model.predict(values.reshape(1, -1))

    return str(prediction[0])
