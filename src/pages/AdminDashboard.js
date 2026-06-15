function AdminDashboard() {
  return (
    <div style={{ padding: "30px" }}>
      <h1>Admin Dashboard</h1>

      <div
        style={{
          display: "flex",
          gap: "20px",
          marginTop: "20px"
        }}
      >
        <div
          style={{
            border: "1px solid #ddd",
            padding: "20px",
            width: "220px"
          }}
        >
          <h3>Total Students</h3>
          <p>500</p>
        </div>

        <div
          style={{
            border: "1px solid #ddd",
            padding: "20px",
            width: "220px"
          }}
        >
          <h3>Total Queries</h3>
          <p>120</p>
        </div>

        <div
          style={{
            border: "1px solid #ddd",
            padding: "20px",
            width: "220px"
          }}
        >
          <h3>Pending Queries</h3>
          <p>18</p>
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