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