
import numpy as np
import matplotlib.pyplot as plt
from pathlib import Path

DATA_DIR = Path("ml-engine/data/raw")

# Load hyperspectral data
data = np.load(DATA_DIR / "2436.npz")
cube = data["arr_0"]

print("Image Shape:", cube.shape)
print("Data Type:", cube.dtype)
print("Minimum Value:", cube.min())
print("Maximum Value:", cube.max())

# Visualize three spectral bands
fig, axes = plt.subplots(1, 3, figsize=(15, 5))

bands = [30, 80, 150]

for ax, band in zip(axes, bands):
    ax.imshow(cube[:, :, band], cmap="gray")
    ax.set_title(f"Spectral Band {band}")
    ax.axis("off")

plt.tight_layout()
plt.savefig(DATA_DIR / "spectral_bands.png")
plt.show()
