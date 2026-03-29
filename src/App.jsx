import { useState } from "react";
import heroImg from "./assets/hero.png";
import "./App.css";

function App() {
  const [form, setForm] = useState({ name: "", age: "", email: "" });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = "Nome é obrigatório.";
    if (!form.age || isNaN(form.age) || Number(form.age) < 18)
      newErrors.age = "Você deve ter 18 anos ou mais.";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      newErrors.email = "E-mail inválido.";
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    console.log("Agendamento:", form);
    // TODO: send data to backend
    setForm({ name: "", age: "", email: "" });
    setErrors({});
  };

  const handleReset = () => {
    setForm({ name: "", age: "", email: "" });
    setErrors({});
  };

  return (
    <>
      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" alt="" />
        </div>

        <div className="form-wrapper">
          <h1>Marque sua tatoo</h1>
          <p>Exclusivo para maiores de idade.</p>

          <form onSubmit={handleSubmit} noValidate>
            <div className="field-group">
              <label htmlFor="name">Nome</label>
              <input
                id="name"
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Seu nome completo"
              />
              {errors.name && <span className="error">{errors.name}</span>}
            </div>

            <div className="field-group">
              <label htmlFor="age">Idade</label>
              <input
                id="age"
                type="number"
                name="age"
                value={form.age}
                onChange={handleChange}
                placeholder="Sua idade"
                min="18"
              />
              {errors.age && <span className="error">{errors.age}</span>}
            </div>

            <div className="field-group">
              <label htmlFor="email">E-mail</label>
              <input
                id="email"
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="seu@email.com"
              />
              {errors.email && <span className="error">{errors.email}</span>}
            </div>

            <div className="button-group">
              <button type="submit" className="btn btn-primary">
                Agendar
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={handleReset}
              >
                Limpar
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Ticks decorativos */}
      <div className="ticks"></div>
    </>
  );
}

export default App;
