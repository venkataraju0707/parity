import React, { useState } from "react";

export default function App() {
  const [number, setNumber] = useState("");
  const [message, setMessage] = useState("");

  const checkNumber = () => {
    const num = Number(number);

    if (isNaN(num)) {
      setMessage("Not a valid number!");
      return;
    }

    if (num % 2 === 0) {
      setMessage(`The number ${num} is even!`);
    } else {
      setMessage(`Oops, ${num} is odd!`);
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Even/Odd Checker</h1>

      <input
        type="text"
        name="number"            // ✔ Cypress requirement
        value={number}
        onChange={(e) => setNumber(e.target.value)}
        placeholder="Enter a number"
        style={styles.input}
      />

      <button style={styles.button} onClick={checkNumber}>
        Check
      </button>

      {/* Display message */}
      {message && <p style={styles.message}>{message}</p>}
    </div>
  );
}

// -------------------- INTERNAL CSS --------------------
const styles = {
  container: {
    textAlign: "center",
    marginTop: "60px",
    fontFamily: "Arial",
  },
  title: {
    fontSize: "32px",
    marginBottom: "30px",
  },
  input: {
    padding: "12px",
    width: "250px",
    fontSize: "16px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    marginBottom: "20px",
  },
  button: {
    padding: "10px 20px",
    fontSize: "16px",
    borderRadius: "8px",
    background: "#4CAF50",
    color: "white",
    border: "none",
    cursor: "pointer",
    marginLeft: "10px",
  },
  message: {
    marginTop: "25px",
    fontSize: "20px",
    fontWeight: "bold",
  },
};
