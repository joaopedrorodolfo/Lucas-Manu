import { useState, useEffect } from "react";
import "./muralmensagens.css";

const INITIAL_MESSAGES = [
  {
    name: "Maria e João",
    text: "Parabéns ao casal! Que a felicidade a dois continue sendo o objetivo principal de suas vidas.",
  },
  {
    name: "Tia Helena",
    text: "Desejo que este novo capítulo seja repleto de amor, paciência e muitas alegrias compartilhadas.",
  },
  {
    name: "Carlos (Padrinho)",
    text: "Contem sempre comigo! Que a festa seja apenas o começo de uma jornada incrível.",
  },
];

function LetterCard({ name, text, index }) {
  return (
    <div
      className={`letter-card letter-card--${index % 3}`}
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <div className="letter-card__corner letter-card__corner--tl" />
      <div className="letter-card__corner letter-card__corner--br" />
      <p className="letter-content">{text}</p>
      <footer className="letter-footer">— {name}</footer>
    </div>
  );
}

export default function WeddingBoard() {
  const [messages, setMessages] = useState(() => {
    try {
      const stored = localStorage.getItem("weddingMessages");
      return stored ? JSON.parse(stored) : INITIAL_MESSAGES;
    } catch {
      return INITIAL_MESSAGES;
    }
  });

  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ name: "", text: "" });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    localStorage.setItem("weddingMessages", JSON.stringify(messages));
  }, [messages]);

  useEffect(() => {
    document.body.style.overflow = modalOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [modalOpen]);

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.name.trim() || !form.text.trim()) return;
    setMessages((prev) => [{ name: form.name, text: form.text }, ...prev]);
    setForm({ name: "", text: "" });
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setModalOpen(false);
    }, 1800);
  }

  return (
    <>
      <header className="wedding-header">
        <div className="header-ornament">✦ ✦ ✦</div>
        <h1 className="header-title">Mural de Recados</h1>
        <p className="header-subtitle">Deixe sua mensagem de carinho para os noivos</p>
        <button className="btn-primary" onClick={() => setModalOpen(true)}>
          <span className="btn-icon">✉</span> Escrever Mensagem
        </button>
      </header>

      <main className="messages-container">
        {messages.map((msg, i) => (
          <LetterCard key={i} {...msg} index={i} />
        ))}
      </main>

      {modalOpen && (
        <div
          className="modal-overlay"
          onClick={(e) => e.target === e.currentTarget && setModalOpen(false)}
        >
          <div className="modal-content">
            <button
              className="modal-close"
              onClick={() => setModalOpen(false)}
              aria-label="Fechar"
            >
              &times;
            </button>

            <div className="modal-deco">✦</div>
            <h2 className="modal-title">Sua Mensagem</h2>

            {submitted ? (
              <div className="success-message">
                <span className="success-icon">💌</span>
                <p>Mensagem publicada com sucesso!</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="message-form">
                <div className="form-group">
                  <label htmlFor="senderName">Seu Nome</label>
                  <input
                    id="senderName"
                    type="text"
                    required
                    placeholder="Como você quer ser identificado?"
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="messageText">Sua Mensagem</label>
                  <textarea
                    id="messageText"
                    required
                    rows={5}
                    placeholder="Escreva aqui seu carinho para os noivos…"
                    value={form.text}
                    onChange={(e) => setForm((f) => ({ ...f, text: e.target.value }))}
                  />
                </div>
                <button type="submit" className="btn-submit">
                  Publicar no Mural
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}