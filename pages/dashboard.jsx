import React, { useState } from "react";
import Button from "../components/ui/button";

export default function Dashboard() {
  const [dataName, setDataName] = useState("");
  const [datasets, setDatasets] = useState("");
  const [predictions, setPredictions] = useState(null);
  const [error, setError] = useState("");

  const runPrediction = async () => {
    try {
      setError("");
      const parsedDatasets = JSON.parse(datasets);
      const res = await fetch("/api/ai/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ datasets: parsedDatasets })
      });
      const json = await res.json();
      setPredictions(json.predictions);
    } catch {
      setError("Invalid JSON data. Enter an array of objects, e.g., [{\"name\":\"A\",\"value\":10}]");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-3xl mx-auto bg-white p-8 rounded-xl shadow">
        <h2 className="text-3xl font-bold text-indigo-700 mb-4">Data Lake & Prediction Dashboard</h2>

        <input
          className="w-full border p-3 rounded mb-3"
          placeholder="Dataset Name"
          value={dataName}
          onChange={(e) => setDataName(e.target.value)}
        />

        <textarea
          className="w-full border p-3 rounded mb-3 h-40"
          placeholder="Paste JSON datasets here — e.g. [{\"name\":\"A\",\"value\":10}]"
          value={datasets}
          onChange={(e) => setDatasets(e.target.value)}
        />

        <Button onClick={runPrediction}>Run Prediction</Button>

        {error && <p className="text-red-600 mt-4">{error}</p>}

        {predictions && (
          <div className="mt-6 bg-indigo-50 p-4 rounded">
            <h3 className="font-semibold text-xl">Predictions:</h3>
            <pre className="text-sm text-gray-900">
              {JSON.stringify(predictions, null, 2)}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}
