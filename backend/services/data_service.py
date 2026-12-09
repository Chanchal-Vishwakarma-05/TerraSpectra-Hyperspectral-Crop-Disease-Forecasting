
import json
import csv
from pathlib import Path
from typing import Any

# Project paths
PROJECT_ROOT = Path(__file__).resolve().parents[2]
UPLOAD_DIR = PROJECT_ROOT / "uploads"
RAW_DATA_DIR = PROJECT_ROOT / "ml-engine" / "data" / "raw"
METADATA_FILE = RAW_DATA_DIR / "metadata.tab"

STATUS_FILE = PROJECT_ROOT / "dataset_status.json"

STORAGE_DIR = PROJECT_ROOT / "backend" / "storage"
PREDICTIONS_FILE = STORAGE_DIR / "predictions.json"

ALLOWED_EXTENSIONS = {".tif", ".tiff", ".h5", ".hdf5", ".nc"}

UPLOAD_DIR.mkdir(parents=True, exist_ok=True)
STORAGE_DIR.mkdir(parents=True, exist_ok=True)


def read_json_file(file_path: Path, default: Any) -> Any:
    if not file_path.exists():
        return default

    try:
        with file_path.open("r", encoding="utf-8") as file:
            return json.load(file)
    except (json.JSONDecodeError, OSError):
        return default


def write_json_file(file_path: Path, data: Any) -> None:
    file_path.parent.mkdir(parents=True, exist_ok=True)

    with file_path.open("w", encoding="utf-8") as file:
        json.dump(data, file, indent=4)


def get_dataset_status() -> dict:
    data = read_json_file(STATUS_FILE, {})
    return data if isinstance(data, dict) else {}


def update_dataset_status(filename: str, status: str) -> None:
    safe_filename = Path(filename).name
    statuses = get_dataset_status()
    statuses[safe_filename] = status
    write_json_file(STATUS_FILE, statuses)


def remove_dataset_status(filename: str) -> None:
    safe_filename = Path(filename).name
    statuses = get_dataset_status()
    statuses.pop(safe_filename, None)
    write_json_file(STATUS_FILE, statuses)


def get_dataset_counts() -> dict:
    """Count files uploaded through the dashboard."""
    statuses = get_dataset_status()

    datasets = [
        file for file in UPLOAD_DIR.iterdir()
        if file.is_file() and file.suffix.lower() in ALLOWED_EXTENSIONS
    ]

    total = len(datasets)

    processed = sum(
        1 for file in datasets
        if statuses.get(file.name) == "processed"
    )

    failed = sum(
        1 for file in datasets
        if statuses.get(file.name) == "failed"
    )

    pending = total - processed - failed

    return {
        "total_datasets": total,
        "processed_datasets": processed,
        "pending_datasets": pending,
        "failed_datasets": failed,
    }


def get_raw_dataset_stats() -> dict:
    """Read statistics from the project's raw hyperspectral dataset."""

    npz_files = []

    if RAW_DATA_DIR.exists():
        npz_files = [
            file for file in RAW_DATA_DIR.glob("*.npz")
            if file.is_file()
        ]

    metadata_records = 0
    pathogen_classes = set()

    if METADATA_FILE.exists():
        try:
            with METADATA_FILE.open(
                "r", encoding="utf-8-sig", newline=""
            ) as file:
                reader = csv.DictReader(file, delimiter="\t")

                for row in reader:
                    if not row:
                        continue

                    if any(value for value in row.values() if value):
                        metadata_records += 1

                    pathogen = (row.get("pathogen") or "").strip()

                    if pathogen:
                        pathogen_classes.add(pathogen)

        except (OSError, csv.Error):
            pass

    return {
        "raw_hyperspectral_images": len(npz_files),
        "metadata_records": metadata_records,
        "pathogen_classes": len(pathogen_classes),
    }


def get_prediction_count() -> int:
    records = read_json_file(PREDICTIONS_FILE, [])

    if isinstance(records, list):
        return len(records)

    if isinstance(records, dict):
        predictions = records.get("predictions", [])
        return len(predictions) if isinstance(predictions, list) else 0

    return 0


def record_prediction(prediction: dict) -> None:
    records = read_json_file(PREDICTIONS_FILE, [])

    if not isinstance(records, list):
        records = []

    records.append(prediction)
    write_json_file(PREDICTIONS_FILE, records)


def get_dashboard_counts() -> dict:
    """Return uploaded dataset and raw hyperspectral dataset statistics."""

    return {
        **get_dataset_counts(),
        **get_raw_dataset_stats(),
        "total_predictions": get_prediction_count(),
    }
