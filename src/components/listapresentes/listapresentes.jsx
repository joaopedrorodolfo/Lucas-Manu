import { useState, useEffect } from "react";
import "./listapresentes.css";

const initialGifts = [
  {
    url: "https://a.co/d/092qRtWL",
    title: "Jogo de toalhas Florentina",
    description: "Kit toalhas de banho premium",
    image: "https://m.media-amazon.com/images/I/71GhHWgT7hL._AC_SL1000_.jpg",
  },
  {
    url: "https://www.magazineluiza.com.br/aspirador-de-po-vertical-britania-filtro-hepa-1250w-bas1295p-preto/p/237878900/ep/apdv/?partner_id=64853&utm_source=pdp_desk&utm_medium=share",
    title: "Aspirador de Pó Vertical Britânia",
    description: "Para manter nosso novo lar sempre organizado e acolhedor",
    image:
      "https://a-static.mlcdn.com.br/420x420/aspirador-de-po-vertical-britania-filtro-hepa-1250w-bas1295p-preto/magazineluiza/237878900/8fc79728e4a1716f29f4a930c968f355.jpg",
  },
   {
    url: "https://www.havan.com.br/jogo-de-cama-casal-100-algodao-royale-havan-casa-4-pecas-soraia-flowers-bege/p?utm_source=share",
    title: "Jogo de Cama Casal 100% Algodão Royale",
    description: "Para noites mais confortáveis e cheias de aconchego",
    image:
      "https://www.havan.com.br/media/catalog/product/cache/820af7facfa7aca6eb3c138e3457dc8d/j/o/jogo-de-cama-casal-100-algodao-royale-havan-casa-4-pecas_1173409.webp",
  },
   {
    url: "https://www.casasbahia.com.br/jogo-de-tacas-para-vinho-nadir-barone-490ml-6-pecas/p/1571151868?IdSku=1571151868&idLojista=91610&tipoLojista=3P&utm_source=chatgpt.com&utm_medium=llm_ia",
    title: "Jogo de Taças",
    description: "Para brindar conquistas, aniversários e momentos a dois",
    image:
      "https://imgs.casasbahia.com.br/1571151868/1xg.jpg?imwidth=500?imwidth=384",
  },
   {
    url: "https://www.mercadolivre.com.br/cafeteira-eletrica-15-xicaras-elgin-coffee-break-preta/p/MLB39934591?pdp_filters=item_id%3AMLB4035796375&matt_tool=38524122#origin=share&sid=share&wid=MLB4035796375&action=copy",
    title: "Cafeteira Elétrica 15 Xícaras Elgin Coffee Break",
    description: "Para começar nossas manhãs com aroma de café fresquinho",
    image:
      "https://http2.mlstatic.com/D_NQ_NP_2X_921433-MLA80038230448_102024-F.webp",
  },
   {
    url: "https://www.casasbahia.com.br/liquidificador-mondial-power-l-550-19l-550w-2-velocidades-pulsar-preto/p/55029682?IdSku=55029682&idLojista=10037&tipoLojista=1P&utm_source=chatgpt.com&utm_medium=llm_ia",
    title: "Liquidificador Mondial Power",
    description: "Perfeito para sucos, vitaminas e receitas feitas com carinho",
    image:
      "https://imgs.casasbahia.com.br/55029682/1g.jpg?imwidth=500",
  },
   {
    url: "https://a.co/d/00BwLN5B",
    title: "Jogo Panelas 5 Peças Antiaderente Alumínio Premium ",
    description: "Para cozinhar novas receitas e compartilhar momentos especiais",
    image:
      "https://m.media-amazon.com/images/I/61xKJpgpIXL._AC_SL1200_.jpg",
  },
  {
    url: "https://a.co/d/06BxmXHU",
    title: "WAP Fritadeira Elétrica Air Fryer GRAND",
    description: "Para preparar receitas práticas e deliciosas no nosso dia a dia",
    image:
      "https://m.media-amazon.com/images/I/71-trbNGenL._AC_SL1500_.jpg",
  },
  {
    url: "https://a.co/d/0bMkrmzj",
    title: "Echo Dot Smart speaker com Alexa",
    description: "Para deixar nosso lar ainda mais prático, conectado e cheio de tecnologia",
    image:
      "https://m.media-amazon.com/images/I/71YVBa7zc5L._AC_SL1000_.jpg",
  },
];

async function fetchLinkMetadata(url) {
  try {
    const response = await fetch(
      `https://api.linkpreview.net/?key=123456&q=${encodeURIComponent(url)}`
    );
    if (response.ok) {
      const data = await response.json();
      return {
        url: data.url,
        title: data.title || "Novo Presente",
        image:
          data.image ||
          "https://via.placeholder.com/300x200?text=Presente+Especial",
        description:
          data.description || "Um presente escolhido com carinho pelos noivos.",
      };
    }
    throw new Error("API falhou");
  } catch {
    return {
      url,
      title: "Novo Item da Lista",
      image: "https://via.placeholder.com/300x200?text=Presente+Especial",
      description:
        "Clique para ver os detalhes deste presente no site original.",
    };
  }
}

function GiftCard({ gift }) {
  const [imgError, setImgError] = useState(false);

  return (
    <a
      href={gift.url}
      target="_blank"
      rel="noopener noreferrer"
      className="gift-card"
    >
      <div className="gift-image-container">
        <img
          src={
            imgError
              ? "https://via.placeholder.com/300x200?text=Sem+Imagem"
              : gift.image
          }
          alt={gift.title}
          className="gift-image"
          onError={() => setImgError(true)}
        />
      </div>
      <div className="gift-info">
        <h3 className="gift-name">{gift.title}</h3>
        <p className="gift-description">
          {gift.description || "Clique para ver os detalhes deste presente."}
        </p>
        <span className="gift-btn">Presentear</span>
      </div>
    </a>
  );
}

export default function ListaPresentes() {
  const [gifts, setGifts] = useState(initialGifts);
  const [giftUrl, setGiftUrl] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAdd = async () => {
    const url = giftUrl.trim();
    if (!url) {
      alert("Por favor, insira um link válido.");
      return;
    }
    setLoading(true);
    const metadata = await fetchLinkMetadata(url);
    setGifts((prev) => [metadata, ...prev]);
    setGiftUrl("");
    setLoading(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleAdd();
  };

  return (
    <section className="gift-list-section">
      <div className="lp-container">
        <div className="section-header">
          <div className="decorative-line" />
          <h2 className="section-title">Lista de Presentes</h2>
          <div className="decorative-line" />
        </div>
        <p className="section-subtitle">
          Sua presença é o nosso maior presente, mas se desejar nos mimar,
          aqui estão algumas sugestões.
        </p>

        <div className="gift-grid">
          {gifts.map((gift, index) => (
            <GiftCard key={`${gift.url}-${index}`} gift={gift} />
          ))}
        </div>
      </div>
    </section>
  );
}