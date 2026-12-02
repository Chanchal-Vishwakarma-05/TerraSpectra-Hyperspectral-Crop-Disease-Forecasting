
import numpy as np
import pandas as pd
from pathlib import Path

DATA_DIR = Path("ml-engine/data/raw")

# Load metadata
df = pd.read_csv(DATA_DIR / "metadata.tab", sep="\t")

print("Total metadata records:", len(df))
print("Unique image IDs:", df["image_id"].nunique())

# Check available NPZ files
npz_files = list(DATA_DIR.glob("*.npz"))

print("\nAvailable NPZ files:", len(npz_files))

for file in npz_files:
    data = np.load(file)
    cube = data["arr_0"]

    print("\nFile:", file.name)
    print("Shape:", cube.shape)
    print("Data type:", cube.dtype)
    print("Bands:", cube.shape[-1])

# Check pathogen labels
print("\nPathogen labels:")
print(df["pathogen"].value_counts())

# Check image ID mapping
print("\nMetadata image IDs:")
print(sorted(df["image_id"].unique())[:10])

print("\nDataset verification completed!")
