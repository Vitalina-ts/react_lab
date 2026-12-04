import { useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { useAuth } from "../auth/AuthContext.jsx";

function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const from = location.state?.from?.pathname ?? "/control";

  function handleSubmit(event) {
    event.preventDefault();
    setError("");

    const didLogin = login({ username, password });
    if (!didLogin) {
      setError("Неправильне ім'я користувача або пароль");
      return;
    }

    navigate(from, { replace: true });
  }

  return (
    <section
      className="card mx-auto w-full max-w-md bg-base-100 shadow-sm"
      aria-labelledby="login-heading"
    >
      <div className="card-body">
        <h1 id="login-heading" className="card-title text-2xl">
          Вхід
        </h1>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <fieldset className="fieldset">
            <label className="label" htmlFor="username">
              Ім'я користувача
            </label>
            <input
              className="input w-full"
              id="username"
              name="username"
              type="text"
              autoComplete="username"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              required
            />
          </fieldset>
          <fieldset className="fieldset">
            <label className="label" htmlFor="password">
              Пароль
            </label>
            <input
              className="input w-full"
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </fieldset>
          {error && (
            <div className="alert alert-error" role="alert">
              {error}
            </div>
          )}
          <button className="btn btn-primary w-full" type="submit">
            Увійти
          </button>
        </form>
      </div>
    </section>
  );
}

export default LoginPage;
