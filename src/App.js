import { useState, useEffect, useRef } from "react";

function App() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [operator, setOperator] = useState("+");
  const [result, setResult] = useState("");
  const [history, setHistory] = useState([]);
  const historyEndRef = useRef(null);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    const res = await fetch("http://localhost:5000/history");
    const data = await res.json();
    setHistory(data);
  };

  const calculate = async () => {
    if (num1 === "" || num2 === "") return;

    const res = await fetch("http://localhost:5000/calculate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ num1, num2, operator }),
    });

    const data = await res.json();
    setResult(data.result);
    setHistory([data, ...history]);
    setNum1("");
    setNum2("");

    historyEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const clearHistory = async () => {
    await fetch("http://localhost:5000/history", { method: "DELETE" });
    setHistory([]);
    setResult("");
  };

  return (
    <div
      style={{
        maxWidth: "500px",
        margin: "30px auto",
        padding: "20px",
        fontFamily: "Arial, sans-serif",
        backgroundColor: "#f9f9f9",
        borderRadius: "10px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>Calculator Chat</h2>

      {/* Calculator Inputs */}
      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <input
          type="number"
          value={num1}
          onChange={(e) => setNum1(e.target.value)}
          placeholder="Number 1"
          style={{ flex: 1, padding: "10px", borderRadius: "5px", border: "1px solid #ccc" }}
        />
        <select
          value={operator}
          onChange={(e) => setOperator(e.target.value)}
          style={{ padding: "10px", borderRadius: "5px", border: "1px solid #ccc" }}
        >
          <option value="+">+</option>
          <option value="-">-</option>
          <option value="*">*</option>
          <option value="/">/</option>
        </select>
        <input
          type="number"
          value={num2}
          onChange={(e) => setNum2(e.target.value)}
          placeholder="Number 2"
          style={{ flex: 1, padding: "10px", borderRadius: "5px", border: "1px solid #ccc" }}
        />
      </div>

      <button
        onClick={calculate}
        style={{
          width: "100%",
          padding: "12px",
          backgroundColor: "#4CAF50",
          color: "white",
          fontWeight: "bold",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
          marginBottom: "20px",
        }}
      >
        Calculate
      </button>

      {/* Result */}
      {result !== "" && (
        <div
          style={{
            textAlign: "center",
            marginBottom: "20px",
            fontSize: "18px",
            fontWeight: "bold",
            color: "#333", // neutral color
          }}
        >
          Result: {result}
        </div>
      )}

      {/* History */}
      <div
        style={{
          maxHeight: "300px",
          overflowY: "auto",
          padding: "10px",
          backgroundColor: "#f1f1f1",
          borderRadius: "5px",
        }}
      >
        {history.length === 0 && (
          <p style={{ textAlign: "center", color: "#888" }}>No history yet</p>
        )}
        {history.map((item) => (
          <div
            key={item._id}
            style={{
              backgroundColor: "#fff",
              padding: "10px 15px",
              borderRadius: "10px",
              marginBottom: "10px",
              boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
            }}
          >
            <span style={{ fontWeight: "bold" }}>{item.num1}</span> {item.operator}{" "}
            <span style={{ fontWeight: "bold" }}>{item.num2}</span> ={" "}
            <span style={{ fontWeight: "bold" }}>{item.result}</span>
          </div>
        ))}
        <div ref={historyEndRef}></div>
      </div>

      {/* Clear History Button */}
      {history.length > 0 && (
        <button
          onClick={clearHistory}
          style={{
            width: "100%",
            padding: "12px",
            marginTop: "15px",
            backgroundColor: "#f44336",
            color: "white",
            fontWeight: "bold",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Clear History
        </button>
      )}
    </div>
  );
}

export default App;
