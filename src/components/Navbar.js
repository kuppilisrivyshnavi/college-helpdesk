function Navbar() {
  return (
    <nav
      style={{
        backgroundColor: "#1e3a8a",
        color: "white",
        padding: "15px",
        display: "flex",
        justifyContent: "space-between",
      }}
    >
      <h2>College Helpdesk Portal</h2>

      <div>
        <span style={{ marginRight: "20px" }}>Home</span>
        <span style={{ marginRight: "20px" }}>FAQs</span>
        <span style={{ marginRight: "20px" }}>Contact</span>
        <span>Login</span>
      </div>
    </nav>
  );
}

export default Navbar;