import { useEffect, useState } from "react";

function App() {
  const [facts, setFacts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/facts")
      .then((res) => res.json())
      .then((data) => setFacts(data))
      .catch((error) => console.error("Error:", error));
  }, []);

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1>Interesting Facts</h1>
      <ul>
        {facts.map((item) => (
          <li key={item.id} style={{ marginBottom: "10px" }}>
            {item.fact}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
