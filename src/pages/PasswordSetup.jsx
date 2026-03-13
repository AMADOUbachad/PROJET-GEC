import { useState } from "react";
import "./PasswordSetup.css";

function PasswordSetup() {
  const [form, setForm] = useState({
    password: "",
    confirmPassword: "",
    acceptRules: false,
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (form.password.length < 6) {
      return setError("Le mot de passe doit contenir au moins 6 caractères.");
    }

    if (form.password !== form.confirmPassword) {
      return setError("Les mots de passe ne correspondent pas.");
    }

    if (!form.acceptRules) {
      return setError("Vous devez accepter les règles.");
    }

    setError("");
    console.log(form);
    // Ici tu connecteras ton backend Laravel
  };

  return (
    <div className="container">
      <div className="card">
        <div className="header">
          <div className="logo">
            <span className="logo-icon">U</span>
            <span className="logo-text">UTC-SERVICES</span>
          </div>
          <h2>Configuration de<br />Mot de passe</h2>
        </div>

        <form onSubmit={handleSubmit}>
          <label>Mot de passe *</label>
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            required
          />

          <label>Confirmation Mot de Passe *</label>
          <input
            type="password"
            name="confirmPassword"
            value={form.confirmPassword}
            onChange={handleChange}
            required
          />

          <div className="remember">
            <input
              type="checkbox"
              name="acceptRules"
              checked={form.acceptRules}
              onChange={handleChange}
            />
            <span>J’accepte les règles</span>
          </div>

          {error && <p className="error">{error}</p>}

          <button type="submit">Enregistrer</button>
        </form>
      </div>
    </div>
  );
}

export default PasswordSetup;