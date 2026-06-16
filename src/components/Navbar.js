import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "15px 30px",
        background: "#0d6efd",
        color: "white",
        alignItems: "center",
      }}
    >
      <div>
        <h3 style={{ margin: 0 }}>College Helpdesk</h3>
      </div>

      <div style={{ display: "flex", gap: "15px", alignItems: "center" }}>
        <span>
          👤 {user?.username} ({user?.role})
        </span>

        <button
          onClick={handleLogout}
          style={{
            padding: "6px 12px",
            border: "none",
            cursor: "pointer",
            background: "white",
            color: "#0d6efd",
            borderRadius: "5px",
          }}
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default Navbar;