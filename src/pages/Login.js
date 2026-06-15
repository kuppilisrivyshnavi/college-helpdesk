import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [role, setRole] = useState("student");

  const handleLogin = () => {
    if (role === "student") {
      navigate("/student");
    } else {
      navigate("/admin");
    }
  };

  return (
    <div
      style={{
        width: "400px",
        margin: "100px auto",
        border: "1px solid #ddd",
        padding: "30px",
        borderRadius: "10px"
      }}
    >
      <h1>Login</h1>

      <input
        type="text"
        placeholder="Username"
        style={{
          width: "100%",
          padding: "10px",
          marginBottom: "10px"
        }}
      />

      <input
        type="password"
        placeholder="Password"
        style={{
          width: "100%",
          padding: "10px",
          marginBottom: "10px"
        }}
      />

      <select
        value={role}
        onChange={(e) =>
          setRole(e.target.value)
        }
        style={{
          width: "100%",
          padding: "10px",
          marginBottom: "20px"
        }}
      >
        <option value="student">
          Student
        </option>

        <option value="admin">
          Admin
        </option>
      </select>

      <button
        onClick={handleLogin}
        style={{
          width: "100%",
          padding: "12px"
        }}
      >
        Login
      </button>
    </div>
  );
}

export default Login;