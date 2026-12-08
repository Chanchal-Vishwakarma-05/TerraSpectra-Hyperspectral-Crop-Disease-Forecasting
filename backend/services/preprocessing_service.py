
from pathlib import Path

import numpy as np
import rasterio


PROJECT_ROOT = Path(__file__).resolve().parents[2]
PROCESSED_DIR = PROJECT_ROOT / "processed"

PROCESSED_DIR.mkdir(parents=True, exist_ok=True)


def preprocess_raster(input_path: Path) -> dict:
    """
    Normalize a GeoTIFF raster and save the processed output.

    Uses global 2nd and 98th percentile clipping to reduce
    the influence of extreme pixel values.
    """

    if not input_path.exists():
        raise FileNotFoundError("Input raster not found.")

    if input_path.suffix.lower() not in {".tif", ".tiff"}:
        raise ValueError("Only GeoTIFF files are supported.")

    output_path = PROCESSED_DIR / f"{input_path.stem}_processed.tif"

    with rasterio.open(input_path) as src:
        if src.count == 0:
            raise ValueError("Raster contains no bands.")

        # Read all bands and convert invalid pixels to NaN.
        raster = src.read(masked=True).astype(np.float32)
        data = raster.filled(np.nan)

        valid_values = data[np.isfinite(data)]

        if valid_values.size == 0:
            raise ValueError("Raster contains no valid pixel values.")

        lower = float(np.percentile(valid_values, 2))
        upper = float(np.percentile(valid_values, 98))

        if upper <= lower:
            raise ValueError("Raster has insufficient value variation.")

        # Clip extreme values and normalize to [0, 1].
        processed = np.clip(
            (data - lower) / (upper - lower),
            0.0,
            1.0
        ).astype(np.float32)

        processed[~np.isfinite(data)] = np.nan

        # Preserve the original geospatial profile.
        profile = src.profile.copy()
        profile.update(
            dtype="float32",
            nodata=np.nan,
            compress="deflate"
        )

        with rasterio.open(output_path, "w", **profile) as dst:
            dst.write(processed)

            # Preserve band descriptions when available.
            for band_index, description in enumerate(
                src.descriptions, start=1
            ):
                if description:
                    dst.set_band_description(band_index, description)

        result = {
            "input_filename": input_path.name,
            "output_filename": output_path.name,
            "width": src.width,
            "height": src.height,
            "bands": src.count,
            "normalization": "global_percentile_min_max",
            "lower_percentile_value": lower,
            "upper_percentile_value": upper,
            "output_directory": str(PROCESSED_DIR),
        }

    return result
