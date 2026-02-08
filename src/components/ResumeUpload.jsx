import * as pdfjsLib from "pdfjs-dist";
import pdfWorker from "pdfjs-dist/build/pdf.worker?url";
import { analyzeText } from "../services/aiService";

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorker;

function ResumeUpload({ setAnalysis, setLoading }) {

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setLoading(true);

    const reader = new FileReader();
    reader.onload = async function () {
      const typedarray = new Uint8Array(this.result);
      const pdf = await pdfjsLib.getDocument(typedarray).promise;

      let text = "";
      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const content = await page.getTextContent();
        content.items.forEach(item => {
          text += item.str + " ";
        });
      }

      const result = await analyzeText(text);
      setAnalysis(result);
      setLoading(false);
    };

    reader.readAsArrayBuffer(file);
  };

  return (
    <div className="card">
  <h3>Upload Resume (PDF)</h3>
  <input type="file" accept="application/pdf" onChange={handleFileUpload} />
</div>

  );
}

export default ResumeUpload;
