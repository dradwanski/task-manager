import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/apiClient.js";
import { saveAuth } from "../utils/auth.js";

function RegisterPage() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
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
      const response = await api.post("/auth/register", formData);
      saveAuth(response.data.token, response.data.user);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Nie udalo sie utworzyc konta.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-card">
        <h1>Rejestracja</h1>
        <p>Utworz konto w aplikacji Task Manager.</p>

        {error && <div className="alert error">{error}</div>}

        <form onSubmit={handleSubmit} className="form">
          <label>
            Nazwa uzytkownika
            <input
              type="text"
              name="name"
              placeholder="np. Daniel"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </label>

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
              placeholder="Minimum 6 znakow"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </label>

          <button type="submit" disabled={isLoading}>
            {isLoading ? "Tworzenie konta..." : "Zarejestruj sie"}
          </button>
        </form>

        <p className="auth-link">
          Masz juz konto? <Link to="/login">Zaloguj sie</Link>
        </p>
      </section>
    </main>
  );
}

export default RegisterPage;
