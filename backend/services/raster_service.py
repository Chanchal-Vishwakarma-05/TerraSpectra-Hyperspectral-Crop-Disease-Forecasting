
from pathlib import Path
import rasterio


def inspect_raster(file_path: Path) -> dict:
    """
    Extract metadata from an uploaded GeoTIFF raster.
    """

    if not file_path.exists():
        raise FileNotFoundError("Dataset file not found.")

    with rasterio.open(file_path) as dataset:
        return {
            "filename": file_path.name,
            "width": dataset.width,
            "height": dataset.height,
            "bands": dataset.count,
            "data_type": dataset.dtypes[0] if dataset.count else None,
            "crs": str(dataset.crs) if dataset.crs else None,
            "bounds": {
                "left": dataset.bounds.left,
                "bottom": dataset.bounds.bottom,
                "right": dataset.bounds.right,
                "top": dataset.bounds.top,
            },
            "resolution": {
                "x": dataset.res[0],
                "y": dataset.res[1],
            },
            "is_georeferenced": dataset.crs is not None,
        }
