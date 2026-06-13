import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/apiClient.js";
import { saveAuth } from "../utils/auth.js";

function LoginPage() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((currentData) => ({
      ...currentData,
      [name]: value
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const response = await api.post("/auth/login", formData);
      saveAuth(response.data.token, response.data.user);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Nie udalo sie zalogowac.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-card">
        <h1>Logowanie</h1>
        <p>Zaloguj sie do aplikacji Task Manager.</p>

        {error && <div className="alert error">{error}</div>}

        <form onSubmit={handleSubmit} className="form">
          <label>
            Email
            <input
              type="email"
              name="email"
              placeholder="np. student@example.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Haslo
            <input
              type="password"
              name="password"
              placeholder="Wpisz haslo"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </label>

          <button type="submit" disabled={isLoading}>
            {isLoading ? "Logowanie..." : "Zaloguj sie"}
          </button>
        </form>

        <p className="auth-link">
          Nie masz konta? <Link to="/register">Zarejestruj sie</Link>
        </p>
      </section>
    </main>
  );
}

export default LoginPage;
