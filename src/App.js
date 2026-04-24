import React, { useState } from "react";

function App() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState(null);

  const handleSubmit = async () => {
    try {
      const res = await fetch("https://your-backend.onrender.com/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ description: input }),
      });

      const data = await res.json();
      setResult(data);
    } catch (error) {
      console.error("Error:", error);
      alert("Error connecting to backend");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Bug Reproduction Generator</h1>

      <textarea
        rows="4"
        cols="50"
        placeholder="Describe the bug..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <br /><br />

      <button onClick={handleSubmit}>Generate</button>

      {result && (
        <div style={{ marginTop: "20px" }}>
          <h3>Steps to Reproduce</h3>
          <ul>
            {result["Steps to Reproduce"].map((step, i) => (
              <li key={i}>{step}</li>
            ))}
          </ul>

          <h3>Expected Behavior</h3>
          <p>{result["Expected Behavior"]}</p>

          <h3>Actual Behavior</h3>
          <p>{result["Actual Behavior"]}</p>

          <h3>Possible Causes</h3>
          <ul>
            {result["Possible Causes"].map((cause, i) => (
              <li key={i}>{cause}</li>
            ))}
          </ul>

          <h3>Severity</h3>
          <p>{result["Severity"]}</p>
        </div>
      )}
    </div>
  );
}

export default App;