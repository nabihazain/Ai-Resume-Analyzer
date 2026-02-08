function AnalysisResult({ analysis }) {
  const formatText = (text) => {
    const blocks = text.split("\n\n");

    return blocks.map((block, index) => {
      const cleanBlock = block.replace(/\*\*/g, "").trim();

      // Section headings
      if (
        /strengths?:|weaknesses?:|improvements?:|resume score/i.test(cleanBlock)
      ) {
        return (
          <h3 key={index} className="analysis-heading">
            {cleanBlock}
          </h3>
        );
      }

      // Inline numbered list (1. ... 2. ... 3. ...)
      if (/\d+\.\s/.test(cleanBlock)) {
        const points = cleanBlock
          .split(/(?=\d+\.\s)/)
          .map((p) => p.replace(/^\d+\.\s*/, "").trim())
          .filter(Boolean);

        return (
          <ul key={index} className="analysis-list">
            {points.map((point, i) => (
              <li key={i}>{point}</li>
            ))}
          </ul>
        );
      }

      // Normal paragraph
      return (
        <p key={index} className="analysis-text">
          {cleanBlock}
        </p>
      );
    });
  };

  return (
    <div className="output-box">
      <h2 className="analysis-title">AI Analysis Result</h2>
      {formatText(analysis)}
    </div>
  );
}

export default AnalysisResult;
