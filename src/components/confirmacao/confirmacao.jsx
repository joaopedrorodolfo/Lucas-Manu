import { useState } from "react";
import "./confirmacao.css";

export default function Confirmacao() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    nome: "",
    presenca: "",
    acompanhantes: 0,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.nome || !formData.presenca) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="thanks-page">
        <div className="thanks-card">
          <div className="heart-icon">❤</div>
          <h1>Muito Obrigado!</h1>
          <p>
            Sua resposta foi registrada com sucesso. Estamos ansiosos para
            celebrar este momento inesquecível com você!
          </p>
          <button className="back-btn" onClick={() => setSubmitted(false)}>
            Voltar ao Início
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="form-page">
      <div className="form-card">
        <div className="form-card__header">
          <span className="form-card__ornament">✦</span>
          <h1>Confirmar Presença</h1>
          <span className="form-card__ornament">✦</span>
        </div>
        <p>
          Por favor, preencha os dados abaixo para confirmarmos sua presença em
          nosso grande dia.
        </p>

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="nome">Nome Completo</label>
            <input
              type="text"
              id="nome"
              name="nome"
              placeholder="Como devemos te chamar?"
              value={formData.nome}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="presenca">Você comparecerá?</label>
            <select
              id="presenca"
              name="presenca"
              value={formData.presenca}
              onChange={handleChange}
              required
            >
              <option value="" disabled>
                Selecione uma opção
              </option>
              <option value="sim">Sim, com certeza!</option>
              <option value="nao">Infelizmente não poderei</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="acompanhantes">Número de Acompanhantes</label>
            <input
              type="number"
              id="acompanhantes"
              name="acompanhantes"
              min="0"
              max="10"
              value={formData.acompanhantes}
              onChange={handleChange}
            />
          </div>

          <button type="submit" className="submit-btn">
            Confirmar Agora
          </button>
        </form>
      </div>
    </div>
  );
}