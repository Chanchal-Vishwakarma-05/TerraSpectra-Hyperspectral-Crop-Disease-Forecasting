
import pandas as pd
import joblib
from pathlib import Path

DATA_PATH = Path("ml-engine/data/processed/hyperspectral_features.csv")
MODEL_PATH = Path("ml-engine/models/crop_disease_model.pkl")
COLUMNS_PATH = Path("ml-engine/models/feature_columns.pkl")

# Load model and feature columns
model = joblib.load(MODEL_PATH)
feature_columns = joblib.load(COLUMNS_PATH)

# Load sample data
df = pd.read_csv(DATA_PATH)

# Select first sample
X = df[feature_columns].iloc[[0]]

# Predict
prediction = model.predict(X)

print("===== CROP DISEASE PREDICTION =====")
print("Image ID:", df.iloc[0]["image_id"])
print("Predicted Pathogen:", prediction[0])
print("Prediction completed!")
