export default function handler(req, res) {
  if (req.method !== "POST") {
    res.status(405).json({ error: "Method not allowed" });
    return;
  }

  const { datasets } = req.body;
  if (!Array.isArray(datasets)) {
    res.status(400).json({ error: "datasets must be an array" });
    return;
  }

  // Simulated prediction logic
  const predictions = datasets.map((d, idx) => ({
    dataset: d.name || `Dataset ${idx + 1}`,
    forecast: `${(Math.random() * 100).toFixed(2)}%`
  }));

  res.status(200).json({ predictions });
}
