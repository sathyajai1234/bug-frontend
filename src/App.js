import React, { useState } from "react";

function App() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState(null);

  const handleGenerate = async () => {
    try {
      const response = await fetch(
        "https://bug-repro-generator.onrender.com/generate", // 🔥 CHANGE if your URL is different
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            description: input
          })
        }
      );

      const data = await response.json();
      console.log("Response:", data); // debug
      setResult(data);

    } catch (error) {
      console.error("FULL ERROR:", error);
      alert("Error connecting to backend");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Bug Reproduction Generator</h1>

      <textarea
        rows="4"
        cols="50"
        placeholder="Enter bug description..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <br /><br />

      <button onClick={handleGenerate}>
        Generate
      </button>

      {result && (
        <div style={{ marginTop: "20px" }}>
          <h3>Result:</h3>

          <p><strong>Steps to Reproduce:</strong></p>
          <ul>
            {result["Steps to Reproduce"]?.map((step, index) => (
              <li key={index}>{step}</li>
            ))}
          </ul>

          <p><strong>Expected Behavior:</strong></p>
          <p>{result["Expected Behavior"]}</p>

          <p><strong>Actual Behavior:</strong></p>
          <p>{result["Actual Behavior"]}</p>

          <p><strong>Possible Causes:</strong></p>
          <ul>
            {result["Possible Causes"]?.map((cause, index) => (
              <li key={index}>{cause}</li>
            ))}
          </ul>

          <p><strong>Severity:</strong></p>
          <p>{result["Severity"]}</p>
        </div>
      )}
    </div>
  );
}

export default App;