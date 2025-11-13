import { Layout } from "antd";
import { useDispatch, useSelector } from "react-redux";
import { HealthInputForm } from "./components/HealthInputForm";
import { HealthReportDisplay } from "./components/HealthReport";
import type { AppDispatch, RootState } from "./store/store";
import "./App.css";
import { useState } from "react";
import { resetReport } from "./store/appSlice";

function App() {
  const dispatch = useDispatch<AppDispatch>();
  const { healthReport } = useSelector((state: RootState) => state.app);
  const [showForm, setShowForm] = useState(!healthReport);

  const handleGenerateNew = () => {
    dispatch(resetReport());
    setShowForm(true);
  };

  const handleFormSubmit = () => {
    setShowForm(false);
  };

  return (
    <Layout className="app-layout">
      <Layout.Header className="app-header">
        <div className="app-logo">
          <h2>HealthyMe AI</h2>
        </div>
      </Layout.Header>

      <Layout.Content className="app-content">
        <div className="app-container">
          {showForm ? (
            <>
              <p className="form-description">
                Enter your health profile below to generate a personalized
                health report powered by AI.
              </p>
              <HealthInputForm onSubmit={handleFormSubmit} />
            </>
          ) : healthReport ? (
            <HealthReportDisplay
              report={healthReport}
              onGenerateNew={handleGenerateNew}
            />
          ) : (
            <div style={{ textAlign: "center", padding: "40px 20px" }}>
              <p>Loading...</p>
            </div>
          )}
        </div>
      </Layout.Content>
    </Layout>
  );
}

export default App;
