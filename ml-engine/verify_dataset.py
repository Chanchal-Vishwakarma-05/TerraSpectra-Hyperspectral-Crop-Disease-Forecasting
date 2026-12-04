
import numpy as np
import pandas as pd
from pathlib import Path

DATA_DIR = Path("ml-engine/data/raw")

# Load metadata
df = pd.read_csv(DATA_DIR / "metadata.tab", sep="\t")

# Check downloaded hyperspectral files
npz_files = sorted(DATA_DIR.glob("*.npz"))

print("Total metadata records:", len(df))
print("Downloaded NPZ files:", len(npz_files))

print("\n===== IMAGE AND METADATA MAPPING =====")

for file in npz_files:
    image_id = int(file.stem)

    # Find matching metadata record
    record = df[df["image_id"] == image_id]

    data = np.load(file)
    cube = data["arr_0"]

    print(f"\nFile: {file.name}")
    print("Image ID:", image_id)
    print("Cube Shape:", cube.shape)
    print("Data Type:", cube.dtype)

    if not record.empty:
        print("Metadata Match: FOUND")
        print(record[["image_id", "pathogen", "replicate",
                      "sample", "part", "date"]].to_string(index=False))
    else:
        print("Metadata Match: NOT FOUND")

print("\n===== VERIFICATION COMPLETE =====")
