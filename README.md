# TerraSpectra
### Hyperspectral Crop Disease Detection & Forecasting

An intelligent agricultural monitoring platform combining **hyperspectral imaging, machine learning, and geospatial visualization** to analyze crop health and support early disease detection.

---

## Overview

TerraSpectra aims to transform hyperspectral satellite and field data into meaningful crop health insights. It processes multiple spectral bands to identify patterns associated with crop stress and disease, with the long-term goal of developing predictive models for early disease forecasting.

The platform integrates dataset management, machine learning workflows, and an interactive geospatial dashboard.

## Objectives

- Analyze hyperspectral imagery for crop health monitoring.
- Identify spectral patterns associated with crop stress and diseases.
- Develop machine learning models for disease detection.
- Explore early crop disease forecasting.
- Visualize crop conditions through interactive geospatial maps.
- Support data-driven agricultural decisions.

## Technology Stack

| Area | Technologies |
|---|---|
| Programming | Python, JavaScript |
| Data Processing | NumPy, Pandas |
| Visualization | Matplotlib |
| Machine Learning | Scikit-learn, PyTorch |
| Geospatial Processing | Rasterio, GDAL |
| Backend | FastAPI |
| Frontend | React, Vite |
| Mapping | Mapbox, Deck.gl |
| Development | Jupyter Notebook, VS Code, Git, GitHub |

## System Architecture

TerraSpectra consists of three primary components:

**1. Frontend**
- Interactive agricultural dashboard.
- Geospatial farm visualization.
- Dataset and crop health monitoring.
- Prediction result display.

**2. Backend**
- REST API development using FastAPI.
- Dataset upload and management.
- File validation and metadata inspection.
- Processing status and dashboard statistics.

**3. ML Engine**
- Hyperspectral data preprocessing.
- Spectral feature extraction.
- Machine learning model development.
- Model evaluation and prediction.

### Processing Workflow

```text
Hyperspectral Data
        |
        v
Dataset Management (FastAPI)
        |
        v
Data Preprocessing
        |
        v
Spectral Feature Extraction
        |
        v
Machine Learning Models
        |
        v
Disease Prediction
        |
        v
Interactive Dashboard
        |
        v
Geospatial Visualization
```

## Project Workflow

1. **Dataset Collection** – Acquire hyperspectral imagery and crop information.
2. **Preprocessing** – Clean, normalize, and prepare spectral data.
3. **Exploratory Analysis** – Study spectral distributions and band relationships.
4. **Feature Extraction** – Identify informative spectral characteristics.
5. **Model Development** – Train machine learning and deep learning models.
6. **Model Evaluation** – Assess model performance using suitable metrics.
7. **Visualization** – Display crop health information and predictions on farm maps.

## Dataset Management

The backend is designed to support:

- Hyperspectral dataset uploads.
- File validation.
- Dataset listing and deletion.
- Dataset processing status tracking.
- Raster metadata inspection.
- Dataset preprocessing.
- Dashboard statistics.

**Supported file formats (planned or partially integrated):**
- `.tif` / `.tiff`
- `.h5` / `.hdf5`
- `.nc`

Actual processing support depends on the implemented format-specific pipeline.

## API Endpoints

| Endpoint | Method | Function |
|---|---|---|
| `/` | GET | Backend status |
| `/health` | GET | API health check |
| `/dashboard/stats` | GET | Dashboard statistics |
| `/dataset/list` | GET | List uploaded datasets |
| `/dataset/metadata/{filename}` | GET | Raster metadata |
| `/dataset/process/{filename}` | POST | Dataset preprocessing |
| `/prediction/predict` | POST | Crop disease prediction |

Refer to the FastAPI documentation at `/docs` for the endpoints currently registered.

## Development Status

**Current Phase: Frontend and Backend Integration**

- [x] Project structure and environment setup
- [x] React dashboard development
- [x] FastAPI backend setup
- [x] Interactive map integration
- [x] Dataset management API development
- [x] Dashboard statistics integration
- [ ] Complete hyperspectral preprocessing pipeline
- [ ] ML model training and evaluation
- [ ] Validated crop disease prediction
- [ ] Disease forecasting and risk visualization

*Disease detection and forecasting are development objectives. Predictive performance requires validation using real, labelled hyperspectral datasets.*

## Future Enhancements

- Integration of real-world hyperspectral datasets.
- Advanced spectral analysis and dimensionality reduction.
- 3D-CNN and Vision Transformer model development.
- Crop disease risk mapping.
- Historical crop health monitoring.
- Interactive spectral band visualization.
- Scalable geospatial data processing.

## Getting Started

### Prerequisites

- Python 3.10+
- Node.js and npm
- Git

### 1. Clone the Repository

```bash
git clone <repository-url>
cd TerraSpectra
```

### 2. Start the Backend

```bash
python -m pip install -r backend/requirements.txt

python -m uvicorn backend.main:app --reload --host 127.0.0.1 --port 8000
```

Backend: `http://127.0.0.1:8000`

API Documentation: `http://127.0.0.1:8000/docs`

### 3. Start the Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend: `http://localhost:5173`

## Project Vision

TerraSpectra aims to combine remote sensing, machine learning, and geospatial intelligence to improve agricultural monitoring.

By converting complex hyperspectral data into actionable crop health insights, the project seeks to contribute to early disease awareness, precision agriculture, and more informed farming decisions.

---

**TerraSpectra | Intelligent Insights for Precision Agriculture**