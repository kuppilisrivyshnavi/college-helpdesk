function AdminDashboard() {
  return (
    <div style={{ padding: "30px" }}>
      <h1>Admin Dashboard</h1>

      <div
        style={{
          display: "flex",
          gap: "20px",
          flexWrap: "wrap"
        }}
      >
        <div
          style={{
            border: "1px solid #ddd",
            padding: "20px",
            width: "250px"
          }}
        >
          <h3>Total FAQs</h3>
          <p>5</p>
        </div>

        <div
          style={{
            border: "1px solid #ddd",
            padding: "20px",
            width: "250px"
          }}
        >
          <h3>Total Queries</h3>
          <p>12</p>
        </div>

        <div
          style={{
            border: "1px solid #ddd",
            padding: "20px",
            width: "250px"
          }}
        >
          <h3>Pending Queries</h3>
          <p>4</p>
        </div>
      </div>

      <h2 style={{ marginTop: "40px" }}>
        FAQ Management
      </h2>

      <button>Add FAQ</button>
      <button style={{ marginLeft: "10px" }}>
        Edit FAQ
      </button>
      <button style={{ marginLeft: "10px" }}>
        Delete FAQ
      </button>
    </div>
  );
}

export default AdminDashboard;