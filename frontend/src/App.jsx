
import React, { useCallback, useEffect, useState } from "react";
import { getDashboardStats } from "./services/api";

import LayerControl from "./components/LayerControl";
import TerraSpectraMapPanel from "./components/TerraSpectraMapPanel";

import {
  Activity,
  Leaf,
  MapPin,
  Satellite,
  ShieldAlert,
  RefreshCw,
  AlertTriangle,
  Database,
} from "lucide-react";

import "./index.css";

// Reusable dashboard statistics card
function StatCard({ title, value, subtitle, icon: Icon }) {
  return (
    <div className="stat-card">
      <div className="stat-info">
        <span>{title}</span>
        <h2>{value}</h2>
        <p>{subtitle}</p>
      </div>

      <div className="stat-icon">
        <Icon size={24} />
      </div>
    </div>
  );
}

export default function App() {
  // Map layer visibility
  const [layers, setLayers] = useState({
    healthy: true,
    stressed: true,
    boundary: true,
  });

  // Dashboard statistics
  const [stats, setStats] = useState({
    total_datasets: 0,
    processed_datasets: 0,
    pending_datasets: 0,
    failed_datasets: 0,
    total_predictions: 0,
  });

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [lastUpdated, setLastUpdated] = useState(null);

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

  // Initial fetch and automatic refresh every 30 seconds
  useEffect(() => {
    refreshDashboard();

    const intervalId = setInterval(() => {
      refreshDashboard();
    }, 30000);

    return () => clearInterval(intervalId);
  }, [refreshDashboard]);

  return (
    <div className="dashboard">

      {/* Sidebar */}
      <aside className="sidebar">

        <div className="brand">
          <Satellite size={30} />

          <div>
            <h2>TerraSpectra</h2>
            <span>AGRICULTURAL INTELLIGENCE</span>
          </div>
        </div>

        <nav>
          <a className="active">Overview</a>
          <a>Farm Monitoring</a>
          <a>Spectral Analysis</a>
          <a>Disease Forecast</a>
          <a>Historical Data</a>
        </nav>

        <div className="sidebar-footer">
          <Activity size={17} />
          <span>System Operational</span>
        </div>

      </aside>

      {/* Main Dashboard */}
      <main className="main-content">

        {/* Topbar */}
        <header className="topbar">

          <div>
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

              {refreshing ? "Refreshing..." : "Refresh Data"}
            </button>

          </div>

        </header>

        {/* API Error */}
        {error && (
          <div className="dashboard-error" role="alert">
            <AlertTriangle size={20} />

            <span>{error}</span>

            <button
              onClick={refreshDashboard}
              disabled={refreshing}
            >
              Retry Connection
            </button>
          </div>
        )}

        {/* Dashboard Statistics */}
        <section className="dashboard-overview">

          <div className="section-heading">
            <div>
              <h2>Dashboard Overview</h2>
              <p>Live statistics from the TerraSpectra backend</p>
            </div>

            <span className="live-status">
              {error ? "CONNECTION ERROR" : "LIVE DATA"}
            </span>
          </div>

          <div className="stats-grid">

            <StatCard
              title="Total Datasets"
              value={loading ? "..." : stats.total_datasets}
              subtitle="Uploaded hyperspectral datasets"
              icon={Satellite}
            />

            <StatCard
              title="Processed Datasets"
              value={loading ? "..." : stats.processed_datasets}
              subtitle="Successfully processed"
              icon={Leaf}
            />

            <StatCard
              title="Pending Datasets"
              value={loading ? "..." : stats.pending_datasets}
              subtitle="Awaiting processing"
              icon={Activity}
            />

            <StatCard
              title="Failed Datasets"
              value={loading ? "..." : stats.failed_datasets}
              subtitle="Processing failures"
              icon={AlertTriangle}
            />

            <StatCard
              title="Total Predictions"
              value={loading ? "..." : stats.total_predictions}
              subtitle="Recorded prediction results"
              icon={ShieldAlert}
            />

          </div>

          <div className="dashboard-update-info">
            <Database size={15} />

            {loading
              ? "Loading dashboard statistics..."
              : lastUpdated
                ? `Last updated: ${lastUpdated.toLocaleTimeString()}`
                : "Waiting for backend data"}
          </div>

        </section>

        {/* Farm Monitoring */}
        <section className="map-section">

          <div className="section-heading">

            <div>
              <h2>Geospatial Farm Monitoring</h2>

              <p>
                Satellite imagery with interactive crop-condition overlays
              </p>
            </div>

            <span className="live-status">
              DEMO MODE
            </span>

          </div>

          <LayerControl
            layers={layers}
            onLayerChange={setLayers}
          />

          <div className="map-container">
            <TerraSpectraMapPanel visibility={layers} />
          </div>

        </section>

        {/* Footer */}
        <footer>
          <span>
            TerraSpectra | Hyperspectral Crop Intelligence
          </span>

          <span>
            Week 3 – Dynamic Dashboard Integration
          </span>
        </footer>

      </main>

    </div>
  );
}
