import { useEffect, useState } from "react";
import ResumeUpload from "./components/ResumeUpload";
import PortfolioInput from "./components/PortfolioInput";
import AnalysisResult from "./components/AnalysisResult";
import Loader from "./components/Loader";
import "./App.css";

function App() {
  const [analysis, setAnalysis] = useState("");
  const [loading, setLoading] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  // Load theme on refresh
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      setDarkMode(true);
      document.documentElement.setAttribute("data-theme", "dark");
    }
  }, []);

  const toggleDarkMode = () => {
    const newTheme = darkMode ? "light" : "dark";
    setDarkMode(!darkMode);
    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);
  };

  return (
    <div className="app-wrapper">
      <div className="app-card">
        {/* Theme Toggle */}
        <div className="theme-toggle">
          <button onClick={toggleDarkMode}>
            {darkMode ? "☀ Light Mode" : "🌙 Dark Mode"}
          </button>
        </div>

        {/* Header */}
        <h1 className="app-title">AI Resume Analyzer</h1>
        <p className="app-subtitle">
          Upload your resume and get AI-powered feedback
        </p>

        {/* Inputs */}
        <div className="input-group">
          <ResumeUpload
            setAnalysis={setAnalysis}
            setLoading={setLoading}
          />
          <PortfolioInput
            setAnalysis={setAnalysis}
            setLoading={setLoading}
          />
        </div>

        {/* Loader */}
        {loading && <Loader />}

        {/* Output */}
        {analysis && <AnalysisResult analysis={analysis} />}
      </div>
    </div>
  );
}

export default App;
