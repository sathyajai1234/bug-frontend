import { useState } from "react";
import axios from "axios";

function App() {
  const [description, setDescription] = useState("");
  const [result, setResult] = useState(null);

  const generateBug = async () => {
    try {
      const res = await axios.post("https://bug-repro-backend.onrender.com", {
        description: description,
      });
      setResult(res.data);
    } catch (error) {
      console.error(error);
      alert("Error connecting to backend");
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>🐞 Bug Reproduction Generator</h1>

      <textarea
        rows="5"
        cols="60"
        placeholder="Describe the bug..."
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <br /><br />

      <button onClick={generateBug}>Generate</button>

      {result && (
        <div style={{ marginTop: 20 }}>
          <h3>Steps to Reproduce</h3>
          <ul>
            {result.steps_to_reproduce.map((step, i) => (
              <li key={i}>{step}</li>
            ))}
          </ul>

          <h3>Expected Behavior</h3>
          <p>{result.expected_behavior}</p>

          <h3>Actual Behavior</h3>
          <p>{result.actual_behavior}</p>

          <h3>Possible Causes</h3>
          <ul>
            {result.possible_causes.map((cause, i) => (
              <li key={i}>{cause}</li>
            ))}
          </ul>

          <h3>Severity</h3>
          <p>{result.severity}</p>
        </div>
      )}
    </div>
  );
}

export default App;