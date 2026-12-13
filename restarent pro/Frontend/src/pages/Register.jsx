import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import AuthLayout from "../components/AuthLayout";

function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", password: "", confirm: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (form.password !== form.confirm) {
      setError("Passwords do not match");
      return;
    }
    setLoading(true);
    try {
      await register(form.username, form.password);
      navigate("/login", { state: { message: "Registered! Please log in." } });
    } catch (err) {
      setError(
        err.response?.status === 409
          ? "Username already exists"
          : "Registration failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout>
      <div className="auth-card">
        <h2>Create your account</h2>
        <p className="sub">It takes a few seconds.</p>
        <form onSubmit={handleSubmit}>
          <label className="field">Username
            <input name="username" placeholder="Choose a username" value={form.username} onChange={handleChange} required />
          </label>
          <label className="field">Password
            <input name="password" type="password" placeholder="At least 4 characters" value={form.password} onChange={handleChange} required minLength={4} />
          </label>
          <label className="field">Confirm password
            <input name="confirm" type="password" placeholder="Type the password again" value={form.confirm} onChange={handleChange} required />
          </label>
          {error && <p className="error">{error}</p>}
          <button type="submit" disabled={loading}>
            {loading ? "Creating account..." : "Create account"}
          </button>
        </form>
        <p className="switch">Already registered? <Link to="/login">Log in</Link></p>
      </div>
    </AuthLayout>
  );
}

export default Register