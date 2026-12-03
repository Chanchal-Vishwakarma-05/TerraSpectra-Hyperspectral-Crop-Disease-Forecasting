
import numpy as np
import pandas as pd
from pathlib import Path

DATA_DIR = Path("ml-engine/data/raw")
OUTPUT_DIR = Path("ml-engine/data/processed")

OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

metadata = pd.read_csv(DATA_DIR / "metadata.tab", sep="\t")

feature_rows = []

for file in sorted(DATA_DIR.glob("*.npz")):

    image_id = int(file.stem)

    print(f"Extracting features: {image_id}")

    cube = np.load(file)["arr_0"].astype(np.float32)

    # Calculate spectral features
    mean_spectrum = np.mean(cube, axis=(0, 1))
    std_spectrum = np.std(cube, axis=(0, 1))

    # Find matching metadata
    record = metadata[metadata["image_id"] == image_id]

    if record.empty:
        print("Metadata not found:", image_id)
        continue

    row = {
        "image_id": image_id,
        "pathogen": record.iloc[0]["pathogen"],
        "replicate": record.iloc[0]["replicate"],
        "sample": record.iloc[0]["sample"],
        "date": record.iloc[0]["date"]
    }

    for i in range(204):
        row[f"mean_band_{i+1}"] = mean_spectrum[i]
        row[f"std_band_{i+1}"] = std_spectrum[i]

    feature_rows.append(row)

# Save extracted features
features_df = pd.DataFrame(feature_rows)

output_file = OUTPUT_DIR / "hyperspectral_features.csv"
features_df.to_csv(output_file, index=False)

print("\nFeature extraction completed!")
print("Total samples:", len(features_df))
print("Feature shape:", features_df.shape)
print("Saved at:", output_file)
