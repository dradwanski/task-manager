import { Link, useNavigate } from "react-router-dom";

function LoginPage() {
  const navigate = useNavigate();

  const handleSubmit = (event) => {
    event.preventDefault();
    navigate("/dashboard");
  };

  return (
    <main className="auth-page">
      <section className="auth-card">
        <h1>Logowanie</h1>
        <p>Zaloguj się do aplikacji Task Manager.</p>

        <form onSubmit={handleSubmit} className="form">
          <label>
            Email
            <input type="email" placeholder="np. student@example.com" required />
          </label>

          <label>
            Hasło
            <input type="password" placeholder="Wpisz hasło" required />
          </label>

          <button type="submit">Zaloguj się</button>
        </form>

        <p className="auth-link">
          Nie masz konta? <Link to="/register">Zarejestruj się</Link>
        </p>
      </section>
    </main>
  );
}

export default LoginPage;
