import { analyzeText } from "../services/aiService";

function PortfolioInput({ setAnalysis, setLoading }) {

  const handleAnalyze = async (e) => {
    e.preventDefault();
    const text = e.target.portfolio.value;

    setLoading(true);
    const result = await analyzeText(text);
    setAnalysis(result);
    setLoading(false);
  };

  return (
    <div className="card">
  <h3>Paste Portfolio / About You</h3>
  <textarea name="portfolio" placeholder="Paste your portfolio content here..." />
  <button type="submit">Analyze Portfolio</button>
</div>

  );
}

export default PortfolioInput;
