# TerraSpectra
### Hyperspectral Crop Disease Detection and Forecasting Platform

## 1. Project Overview

**TerraSpectra** is a precision agriculture project that aims to leverage hyperspectral imaging and machine learning to monitor crop health, identify disease-related spectral patterns, and support early crop disease forecasting.

The platform is designed to process hyperspectral datasets containing multiple spectral bands, extract meaningful features, and develop machine learning models for crop condition analysis.

It combines geospatial visualization, backend data management, and machine learning capabilities into an integrated agricultural intelligence platform.

## 2. Project Objectives

- Analyze hyperspectral imagery for crop health monitoring.
- Identify spectral variations associated with crop stress and diseases.
- Develop machine learning models for crop disease detection.
- Explore predictive approaches for early disease forecasting.
- Visualize agricultural data through an interactive geospatial dashboard.
- Support data-driven decisions in precision agriculture.

## 3. Technology Stack

| Component | Technologies |
|---|---|
| Programming Language | Python, JavaScript |
| Data Processing | NumPy, Pandas |
| Data Visualization | Matplotlib |
| Machine Learning | Scikit-learn, PyTorch |
| Geospatial Processing | Rasterio, GDAL |
| Backend | FastAPI |
| Frontend | React, Vite |
| Mapping & Visualization | Mapbox, Deck.gl |
| Development Tools | Jupyter Notebook, VS Code, Git, GitHub |

## 4. Project Workflow

The proposed workflow consists of the following stages:

1. **Dataset Collection:** Collect hyperspectral imagery and associated crop information.
2. **Data Preprocessing:** Perform data cleaning, normalization, noise reduction, and spectral data preparation.
3. **Exploratory Data Analysis:** Analyze spectral distributions, band relationships, and crop-condition patterns.
4. **Feature Extraction:** Identify informative spectral bands and extract relevant features.
5. **Model Development:** Train machine learning and deep learning models for crop disease detection.
6. **Model Evaluation:** Evaluate model performance using suitable classification and prediction metrics.
7. **Geospatial Visualization:** Display crop conditions and prediction results on an interactive farm map.

## 5. System Architecture

TerraSpectra is structured into three major components:

### Backend
Responsible for application APIs, dataset operations, file validation, processing requests, and dashboard statistics.

### Frontend
Provides an interactive dashboard for dataset monitoring, geospatial visualization, crop health analysis, and displaying prediction results.

### ML Engine
Handles hyperspectral data preprocessing, spectral feature extraction, model development, training, evaluation, and prediction generation.

### Overall Workflow

```text
          Hyperspectral Dataset
                   |
                   v
          Backend (FastAPI)
                   |
          Dataset Management
                   |
                   v
          ML Processing Engine
                   |
          Preprocessing & Feature
                Extraction
                   |
                   v
          ML Model Development
                   |
             Predictions
                   |
                   v
          Frontend Dashboard
                   |
          Geospatial Visualization
```

## 6. Dataset Management

The backend provides dataset management functionality, including:

- Uploading hyperspectral datasets.
- Validating supported file formats.
- Listing available datasets.
- Deleting uploaded datasets.
- Tracking dataset processing status.
- Retrieving dashboard statistics.
- Accessing raster metadata for supported GeoTIFF datasets.
- Initiating dataset preprocessing.

Supported dataset formats may include:
- `.tif` and `.tiff`
- `.h5` and `.hdf5`
- `.nc`

*Actual processing support depends on the implemented format-specific pipeline.*

## 7. API Endpoints

The backend exposes REST API endpoints for application operations.

| Endpoint | Method | Description |
|---|---|---|
| `/` | GET | Check backend availability |
| `/health` | GET | Check API health |
| `/dashboard/stats` | GET | Retrieve dashboard statistics |
| `/dataset/list` | GET | Retrieve uploaded datasets |
| `/dataset/metadata/{filename}` | GET | Retrieve raster metadata |
| `/dataset/process/{filename}` | POST | Start dataset preprocessing |
| `/prediction/predict` | POST | Generate a prediction |

*Endpoint availability depends on the routers and services currently integrated into the backend.*

## 8. Expected Outcomes

- Effective analysis of multidimensional hyperspectral data.
- Identification of spectral characteristics associated with crop stress.
- Development of machine learning models for crop disease classification.
- Exploration of early disease forecasting techniques.
- Interactive visualization of crop health information.
- A foundation for data-driven precision agriculture.

## 9. Future Enhancements

- Integration of real-world hyperspectral satellite and field datasets.
- Advanced spectral preprocessing and dimensionality reduction.
- Implementation of 3D-CNN and Vision Transformer architectures.
- Crop disease risk mapping and forecasting.
- Historical crop health monitoring.
- Model performance comparison and evaluation.
- Interactive spectral band visualization.
- Scalable processing for large geospatial datasets.

## 10. Current Development Status

**Development Phase:** Initial implementation and backend–frontend integration.

Current development activities include:

- Project architecture and environment setup.
- React-based dashboard development.
- Interactive geospatial map integration.
- FastAPI backend implementation.
- Hyperspectral dataset management.
- Raster metadata inspection and preprocessing integration.
- Dynamic dashboard statistics.

**Note:** Disease detection and forecasting capabilities are under development. Actual predictive performance will need to be validated using real, labelled hyperspectral datasets.

## 11. How to Run the Project

### Prerequisites

- Python 3.10+
- Node.js and npm
- Git

### Start the Backend

From the project root directory:

```bash
python -m pip install -r backend/requirements.txt
python -m uvicorn backend.main:app --reload --host 127.0.0.1 --port 8000
```

Backend API:

`http://127.0.0.1:8000`

Interactive API documentation:

`http://127.0.0.1:8000/docs`

### Start the Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend application:

`http://localhost:5173`

## 12. Project Vision

TerraSpectra aims to bridge hyperspectral remote sensing, machine learning, and geospatial intelligence to build a smarter approach to agricultural monitoring.

By transforming complex spectral data into meaningful crop health insights, the platform seeks to contribute to more informed agricultural decisions and sustainable farming practices.