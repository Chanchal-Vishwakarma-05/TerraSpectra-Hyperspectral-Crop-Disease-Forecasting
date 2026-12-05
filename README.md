# TerraSpectra

## Project Title
Hyperspectral Crop Disease Forecasting

## Objective
To analyze hyperspectral crop data and develop
Machine Learning models for crop disease
detection and forecasting.

## Technologies
- Python
- Pandas
- NumPy
- Matplotlib
- Scikit-learn
- Jupyter Notebook

## Project Workflow
1. Dataset Collection
2. Data Preprocessing
3. Exploratory Data Analysis
4. Feature Engineering
5. Machine Learning Model Development
6. Model Evaluation

## System Architecture

The project is organized into three major components:

- **Backend:** Handles API operations and dataset management.
- **Frontend:** Provides an interactive interface for users.
- **ML Engine:** Handles data preprocessing, feature extraction, model training, and prediction.

## Dataset Management

The backend supports:
- Hyperspectral dataset upload.
- Basic file validation.
- Dataset listing and deletion.
- Dataset status tracking.
- Dashboard statistics.

## Expected Outcomes

- Improved analysis of hyperspectral crop data.
- Identification of spectral patterns associated with crop diseases.
- Development of machine learning models for disease forecasting.
- Support for data-driven agricultural decisions.

## Future Enhancements

- Hyperspectral image visualization.
- Advanced spectral data preprocessing.
- Model training and performance evaluation.
- Crop disease prediction dashboard.

## Status
Project setup and development started.
## API Endpoints

The backend provides the following API operations:

| Endpoint | Method | Description |
|---|---|---|
| `/` | GET | Check backend status |
| `/health` | GET | Check API health |
| `/dataset/list` | GET | Retrieve uploaded datasets |
| `/prediction/predict` | POST | Generate crop disease prediction |

## How to Run the Backend

```bash
python -m uvicorn backend.main:app --reload