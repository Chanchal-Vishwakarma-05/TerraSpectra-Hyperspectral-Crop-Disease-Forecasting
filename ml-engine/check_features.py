import pandas as pd
from pathlib import Path

file_path = Path("ml-engine/data/processed/hyperspectral_features.csv")

df = pd.read_csv(file_path)

print("\n===== FEATURE DATASET CHECK =====")

print("\nDataset Shape:")
print(df.shape)

print("\nColumn Names:")
print(df.columns.tolist())

print("\nMissing Values:")
print(df.isnull().sum().sum())

print("\nPathogen Distribution:")
print(df["pathogen"].value_counts())

print("\nSample Data:")
print(df[["image_id", "pathogen", "replicate", "sample"]])

print("\n===== CHECK COMPLETED =====")