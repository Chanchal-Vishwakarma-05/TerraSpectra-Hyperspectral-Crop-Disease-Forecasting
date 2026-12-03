
import pandas as pd
import numpy as np
import joblib

from pathlib import Path
from sklearn.preprocessing import StandardScaler
from sklearn.dummy import DummyClassifier
from sklearn.pipeline import Pipeline

# Paths
DATA_PATH = Path("ml-engine/data/processed/hyperspectral_features.csv")
MODEL_DIR = Path("ml-engine/models")
MODEL_DIR.mkdir(parents=True, exist_ok=True)

# Load extracted features
df = pd.read_csv(DATA_PATH)

# Select spectral features
feature_columns = [
    col for col in df.columns
    if col.startswith("mean_band_") or col.startswith("std_band_")
]

X = df[feature_columns]
y = df["pathogen"]

# Train baseline model
model = Pipeline([
    ("scaler", StandardScaler()),
    ("classifier", DummyClassifier(strategy="most_frequent"))
])

model.fit(X, y)

# Save model
model_path = MODEL_DIR / "crop_disease_model.pkl"
joblib.dump(model, model_path)

# Save feature columns
joblib.dump(feature_columns, MODEL_DIR / "feature_columns.pkl")

print("===== MODEL TRAINING COMPLETED =====")
print("Samples:", len(X))
print("Features:", len(feature_columns))
print("Classes:", y.nunique())
print("Model saved:", model_path)
