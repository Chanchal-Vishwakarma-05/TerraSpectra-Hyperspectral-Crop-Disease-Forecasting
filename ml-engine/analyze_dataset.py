
import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
from pathlib import Path

DATA_DIR = Path("ml-engine/data/raw")

# Load metadata
df = pd.read_csv(DATA_DIR / "metadata.tab", sep="\t")

print("===== DATASET OVERVIEW =====")
print("Total Records:", len(df))
print("Total Columns:", len(df.columns))

print("\n===== MISSING VALUES =====")
print(df.isnull().sum())

print("\n===== DUPLICATE RECORDS =====")
print("Duplicates:", df.duplicated().sum())

print("\n===== PATHOGEN DISTRIBUTION =====")
print(df["pathogen"].value_counts())

# Plot pathogen distribution
df["pathogen"].value_counts().plot(
    kind="bar",
    title="Pathogen Distribution"
)

plt.xlabel("Pathogen")
plt.ylabel("Number of Samples")
plt.tight_layout()
plt.savefig(DATA_DIR / "pathogen_distribution.png")
plt.show()

print("\nAnalysis completed!")
