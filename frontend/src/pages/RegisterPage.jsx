import { Link, useNavigate } from "react-router-dom";

function RegisterPage() {
  const navigate = useNavigate();

  const handleSubmit = (event) => {
    event.preventDefault();
    navigate("/login");
  };

  return (
    <main className="auth-page">
      <section className="auth-card">
        <h1>Rejestracja</h1>
        <p>Utwórz konto w aplikacji Task Manager.</p>

        <form onSubmit={handleSubmit} className="form">
          <label>
            Nazwa użytkownika
            <input type="text" placeholder="np. Daniel" required />
          </label>

          <label>
            Email
            <input type="email" placeholder="np. student@example.com" required />
          </label>

          <label>
            Hasło
            <input type="password" placeholder="Wpisz hasło" required />
          </label>

          <button type="submit">Zarejestruj się</button>
        </form>

        <p className="auth-link">
          Masz już konto? <Link to="/login">Zaloguj się</Link>
        </p>
      </section>
    </main>
  );
}

export default RegisterPage;
