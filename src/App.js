import React, { useState } from "react";

function App() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState(null);

  const handleGenerate = async () => {
    try {
      const response = await fetch(
        "https://bug-repro-backend.onrender.com/generate",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            description: input,
          }),
        }
      );

      const data = await response.json();
      setResult(data);

    } catch (error) {
      console.error(error);
      alert("Error connecting to backend");
    }
  };

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1>Bug Reproduction Generator</h1>

      <textarea
        rows="6"
        cols="60"
        placeholder="Describe the bug..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <br />
      <br />

      <button onClick={handleGenerate}>
        Generate
      </button>

      {result && (
        <div style={{ marginTop: "30px" }}>
          <h2>Generated Report</h2>

          <p><strong>Steps:</strong></p>
          <ul>
            {result.steps?.map((step, index) => (
              <li key={index}>{step}</li>
            ))}
          </ul>

          <p><strong>Expected:</strong></p>
          <p>{result.expected}</p>

          <p><strong>Actual:</strong></p>
          <p>{result.actual}</p>

          <p><strong>Possible Causes:</strong></p>
          <ul>
            {result.possible_causes?.map((cause, index) => (
              <li key={index}>{cause}</li>
            ))}
          </ul>

          <p><strong>Severity:</strong></p>
          <p>{result.severity}</p>
        </div>
      )}
    </div>
  );
}

export default App;