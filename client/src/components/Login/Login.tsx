import { useState } from "react";
import type { FormEvent } from "react";
import { NavLink } from "react-router-dom";
import { useFormWithValidation } from "../../hooks/UseFormWithValidation";
import type { UserCredentials } from "../../interfaces/UserData";


type LoginProps = {
  onLogin: (credentials: UserCredentials) => Promise<void>;
};

export default function LoginPage({ onLogin }: LoginProps) {
  const { values, errors, isValid, handleChange, handleBlur } = useFormWithValidation();
  const [submitError, setSubmitError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!isValid) return;

    try {
      await onLogin({
        email: values.email ?? "",
        password: values.password ?? "",
      });
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : "Algo salio mal");
    }
  }

  return (
    <main className="login-page">
      <header className="login__header">
        <img
          alt="Around the U.S"
          className="login__logo"
          src="/images/logo.svg"
        />
        <NavLink className="login__register-link" to="/signup">
          Regístrate
        </NavLink>
      </header>

      <form className="form login__form" onSubmit={handleSubmit} noValidate>
        <h1 className="form__title">Inicia sesión</h1>

        <div className="form__input-container">
          <label className="form__label">
            Correo electrónico
            <input
              className="form__input"
              name="email"
              type="email"
              autoComplete="email"
              required
              placeholder="Correo electrónico"
              value={values.email ?? ""}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(errors.email)}
              aria-describedby="login-email-error"
            />
            {errors.email && (
              <span id="login-email-error" className="form__error">
                {errors.email}
              </span>
            )}
          </label>
        </div>

        <div className="form__input-container">
          <label className="form__label">
            Contraseña
            <input
              className="form__input"
              name="password"
              type="password"
              autoComplete="current-password"
              minLength={8}
              required
              placeholder="Contraseña"
              value={values.password ?? ""}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(errors.password)}
              aria-describedby="login-password-error"
            />
            {errors.password && (
              <span id="login-password-error" className="form__error">
                {errors.password}
              </span>
            )}
          </label>
        </div>

        <button type="submit" disabled={!isValid} className="form__submit-btn">
          Inicia sesión
        </button>
        {submitError && <p className="form__error">{submitError}</p>}
        <p className="login__signup-prompt">
          ¿Aún no eres miembro? <NavLink to="/signup">Regístrate aquí</NavLink>
        </p>
      </form>
    </main>
  );
}
