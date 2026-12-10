
import React, { useCallback, useEffect, useState } from "react";
import {
  getDashboardStats,
  predictCropDisease,
} from "./services/api";

import TerraSpectraMapPanel from "./components/TerraSpectraMapPanel";

import {
  Activity,
  Leaf,
  MapPin,
  Satellite,
  ShieldAlert,
  RefreshCw,
  LayoutDashboard,
  Sprout,
  ScanSearch,
  TrendingUp,
  History,
  Menu,
} from "lucide-react";

import "./index.css";

const NAV_ITEMS = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "farm-monitoring", label: "Farm Monitoring", icon: Sprout },
  { id: "spectral-analysis", label: "Spectral Analysis", icon: ScanSearch },
  { id: "disease-forecast", label: "Disease Forecast", icon: TrendingUp },
  { id: "historical-data", label: "Historical Data", icon: History },
];

function StatCard({ title, value, subtitle, icon: Icon }) {
  return (
    <article className="stat-card">
      <div className="stat-header">
        <span>{title}</span>
        <h2>{value}</h2>
        <p>{subtitle}</p>
      </div>
      <h2>{value}</h2>
      <p>{subtitle}</p>
    </article>
  );
}

export default function App() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [lastUpdated, setLastUpdated] = useState(null);

  
  // Dashboard navigation states
  const [activeSection, setActiveSection] = useState("overview");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Prediction states
  const [prediction, setPrediction] = useState(null);
  const [predictLoading, setPredictLoading] = useState(false);
  const [predictError, setPredictError] = useState("");

  // Fetch dashboard statistics from FastAPI
  const refreshDashboard = useCallback(async () => {
    setRefreshing(true);
    setError("");

    try {
      const data = await getDashboardStats();

      setStats({
        total_datasets: data.total_datasets ?? 0,
        processed_datasets: data.processed_datasets ?? 0,
        pending_datasets: data.pending_datasets ?? 0,
        failed_datasets: data.failed_datasets ?? 0,
        total_predictions: data.total_predictions ?? 0,
      });

      setLastUpdated(new Date());
    } catch (err) {
      console.error("Dashboard API error:", err);

      setError(
        err.message || "Unable to connect to TerraSpectra backend."
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);


  // Sidebar navigation
  const navigateTo = (sectionId) => {
    setActiveSection(sectionId);
    setMobileMenuOpen(false);

    document.getElementById(sectionId)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  // Read the first feature row and request prediction
  const runPrediction = async () => {
    try {
      setPredictLoading(true);
      setPredictError("");
      setPrediction(null);

      const response = await fetch("/hyperspectral_features.csv");

      if (!response.ok) {
        throw new Error("Feature CSV could not be loaded.");
      }

      const csvText = await response.text();
      const rows = csvText.trim().split(/\r?\n/);

      if (rows.length < 2) {
        throw new Error("No feature records found in CSV.");
      }

      const headers = rows[0].split(",");
      const values = rows[1].split(",");

      const featureIndexes = headers
        .map((header, index) =>
          header.startsWith("mean_band_") ||
          header.startsWith("std_band_")
            ? index
            : -1
        )
        .filter((index) => index !== -1);

      const features = featureIndexes.map((index) =>
        Number(values[index])
      );

      if (
        features.length !== 408 ||
        features.some((value) => !Number.isFinite(value))
      ) {
        throw new Error("Invalid feature data. Expected 408 numeric features.");
      }

      const result = await predictCropDisease(features);
      setPrediction(result);
    } catch (err) {
      console.error("Prediction error:", err);
      setPredictError(err.message || "Prediction could not be completed.");
    } finally {
      setPredictLoading(false);
    }
  };

  useEffect(() => {
    refreshDashboard();

    const intervalId = setInterval(() => {
      refreshDashboard();
    }, 30000);

    return () => clearInterval(intervalId);
  }, [refreshDashboard]);

  const statValue = (field) => {
    if (loading && !stats) return "Loading...";
    return stats?.[field] ?? 0;
  };

  return (
    <div className="dashboard">

      {/* SIDEBAR */}
      <aside className={`sidebar ${mobileMenuOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <Satellite size={31} />
          <div>
            <h2>TerraSpectra</h2>
            <span>AGRICULTURAL INTELLIGENCE</span>
          </div>
        </div>

        <button
          className="mobile-menu-button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle navigation"
        >
          <Menu size={21} />
          Menu
        </button>

        <nav>
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.id}
                className={`nav-link ${
                  activeSection === item.id ? "active" : ""
                }`}
                onClick={() => navigateTo(item.id)}
              >
                <Icon size={19} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <Activity size={17} />
          <span>System Operational</span>
        </div>

      </aside>

      {/* MAIN CONTENT */}
      <main className="main-content">

        {/* TOP HEADER */}
        <header className="topbar" id="overview">
          <div>
            <span className="page-kicker">AGRICULTURAL INTELLIGENCE PLATFORM</span>
            <h1>Crop Intelligence Dashboard</h1>
            <p>
              Hyperspectral Agricultural Monitoring Platform
            </p>
          </div>

          <div className="topbar-actions">

            <div className="location">
              <MapPin size={17} />
              Indore, Madhya Pradesh
            </div>

            <button
              className="refresh-button"
              onClick={refreshDashboard}
              disabled={refreshing}
            >
              <RefreshCw
                size={16}
                className={refreshing ? "spinning" : ""}
              />
              {loading ? "Refreshing..." : "Refresh Data"}
            </button>

          </div>

        </header>

        {/* API ERROR */}
        {error && (
          <div className="api-error">
            <span>Backend connection failed: {error}</span>
            <button onClick={refreshDashboard}>Retry Connection</button>
          </div>
        )}

        {/* DASHBOARD STATISTICS */}
        <section className="dashboard-section" aria-label="Dashboard overview">
          <div className="section-heading">
            <div>
              <h2>Dashboard Overview</h2>
              <p>Current dataset and prediction statistics</p>
            </div>
            <span className="section-tag">LIVE API DATA</span>
          </div>

          
<div className="stats-grid">
  <StatCard
    title="Raw Hyperspectral Images"
    value={statValue("raw_hyperspectral_images")}
    subtitle="NPZ image files in raw dataset"
    icon={Leaf}
  />

  <StatCard
    title="Metadata Records"
    value={statValue("metadata_records")}
    subtitle="Records available in metadata.tab"
    icon={Satellite}
  />

  <StatCard
    title="Pathogen Classes"
    value={statValue("pathogen_classes")}
    subtitle="Classes listed in metadata"
    icon={ShieldAlert}
  />

  <StatCard
    title="Uploaded Datasets"
    value={statValue("total_datasets")}
    subtitle="Files uploaded through dashboard"
    icon={Activity}
  />

  <StatCard
    title="Processed Datasets"
    value={statValue("processed_datasets")}
    subtitle="Successfully marked processed"
    icon={Satellite}
  />

  <StatCard
    title="Pending Datasets"
    value={statValue("pending_datasets")}
    subtitle="Awaiting processing"
    icon={Activity}
  />

  <StatCard
    title="Total Predictions"
    value={statValue("total_predictions")}
    subtitle="Saved model prediction records"
    icon={TrendingUp}
  />
</div>

        </section>

        {/* FARM MONITORING */}
        <section
          className="dashboard-section map-section"
          id="farm-monitoring"
        >
          <div className="section-heading">
            <div>
              <span className="section-kicker">GEOSPATIAL INTELLIGENCE</span>
              <h2>Geospatial Farm Monitoring</h2>

              <p>
                Interactive crop-condition overlays and farm visualization
              </p>
            </div>
            <span className="live-status">DEMO MODE</span>
          </div>

          <div id="spectral-analysis" className="spectral-anchor">
            <TerraSpectraMapPanel />
          </div>

        </section>

        {/* DISEASE FORECAST */}
        <section
          className="dashboard-section prediction-section"
          id="disease-forecast"
        >
          <div className="section-heading">
            <div>
              <span className="section-kicker">MACHINE LEARNING</span>
              <h2>Crop Disease Prediction</h2>
              <p>
                Run the trained baseline model using extracted hyperspectral
                features
              </p>
            </div>
            <span className="section-tag">ML ENGINE</span>
          </div>

          <div className="prediction-card">
            <div className="prediction-info">
              <div className="prediction-icon">
                <Leaf size={25} />
              </div>
              <div>
                <h3>Hyperspectral Pathogen Analysis</h3>
                <p>
                  Uses the first available feature record from the processed
                  feature CSV.
                </p>
              </div>
            </div>

            <button
              className="primary-button"
              onClick={runPrediction}
              disabled={predictLoading}
            >
              {predictLoading ? (
                <>
                  <RefreshCw size={17} className="spinning" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Activity size={17} />
                  Run Prediction
                </>
              )}
            </button>
          </div>

          {predictError && (
            <div className="api-error">
              {predictError}
            </div>
          )}

          {prediction && (
            <div className="prediction-result">
              <span className="result-label">PREDICTED PATHOGEN</span>
              <h2>{prediction.predicted_pathogen}</h2>
              <p>
                Model type: {prediction.model_type || "Not specified"}
              </p>
              <p className="model-note">
                Current dataset contains only three locally available samples
                from one pathogen class. This is a single-class baseline
                prediction, not a validated multi-class disease forecast.
              </p>
            </div>
          )}
        </section>

        {/* HISTORICAL DATA */}
        <section
          className="dashboard-section history-section"
          id="historical-data"
        >
          <div className="section-heading">
            <div>
              <span className="section-kicker">DATA MANAGEMENT</span>
              <h2>Historical Data</h2>
              <p>Current dataset summary from the backend dashboard API</p>
            </div>
            <History size={23} />
          </div>

          <div className="history-grid">
            <div className="history-card">
              <span>Total uploaded datasets</span>
              <strong>{statValue("total_datasets")}</strong>
            </div>
            <div className="history-card">
              <span>Processed datasets</span>
              <strong>{statValue("processed_datasets")}</strong>
            </div>
            <div className="history-card">
              <span>Prediction records</span>
              <strong>{statValue("total_predictions")}</strong>
            </div>
          </div>

          <p className="history-note">
            Detailed historical records are not currently provided by the
            dashboard statistics endpoint.
          </p>
          <div className="dataset-info">
  <h3>Hyperspectral Dataset Information</h3>
  <p>Total Images: 3</p>
  <p>Image Size: 512 × 512</p>
  <p>Spectral Bands: 204</p>
  <p>Metadata Records: 904</p>
  <p>Pathogen Classes: 3</p>
</div>
        </section>

        {/* FOOTER */}
        <footer className="dashboard-footer">
          <span>TerraSpectra | Hyperspectral Crop Intelligence</span>
          <span>Week 3 – Backend Integration</span>
        </footer>

      </main>

    </div>
  );
}
