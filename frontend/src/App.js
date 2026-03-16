import { useState } from "react";

function App() {
  const [city, setCity] = useState("");
  const [data, setData] = useState(null);

  const fetchCity = async () => {
    try {
      const response = await fetch(`http://localhost:8000/city/${city}`);      const json = await response.json();
      setData(json);
    } catch (err) {
      setData({ error: "Cannot reach backend" });
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: 40 }}>
      <h1>City Info App</h1>
      <input onChange={(e) => setCity(e.target.value)} placeholder="Enter city" />
      <button onClick={fetchCity}>Search</button>
      {data && <pre>{JSON.stringify(data, null, 2)}</pre>}
    </div>
  );
}

export default App;