function App() {
  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>My React Profile</h1>

        <p><strong>Name:</strong> Charles Ethan C. Laforteza</p>
        <p><strong>Section:</strong> INF233</p>
        <p><strong>Date:</strong> March 2026</p>
        <p><strong>Email:</strong> lafortezacharles@email.com</p>

        <p style={styles.description}>
          This is my first React application created using Vite. 
          I am learning how to build modern web applications using React.
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
    background: "#f0f4f8"
  },
  card: {
    background: "#ffffff",
    padding: "30px",
    borderRadius: "12px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    textAlign: "center",
    width: "350px"
  },
  title: {
    marginBottom: "15px",
    color: "#2d6cdf"
  },
  description: {
    marginTop: "15px",
    fontStyle: "italic",
    color: "#555"
  }
};

export default App;