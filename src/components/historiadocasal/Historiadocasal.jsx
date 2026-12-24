import "./historiadocasal.css";
import React, { useEffect, useRef } from "react";
import fotoh1 from "../../assets/fotoh1.png";
import fotoh2 from "../../assets/fotoh2.png";
import fotoh3 from "../../assets/fotoh3.png";

function Historiadocasal() {
  const contentBlockRefs = useRef([]);
  const scrollImageRefs = useRef([]);

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-40% 0px -40% 0px',
      threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const index = entry.target.getAttribute('data-index');

          contentBlockRefs.current.forEach(block => {
            if (block) block.classList.remove('active');
          });
          if (entry.target) entry.target.classList.add('active');

          scrollImageRefs.current.forEach(img => {
            if (img) img.classList.remove('active');
            if (img && img.getAttribute('data-index') === index) {
              img.classList.add('active');
            }
          });
        }
      });
    }, observerOptions);

    contentBlockRefs.current.forEach(block => {
      if (block) observer.observe(block);
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <section className="scroll-section">
        <div className="container">
          <div className="left-side">
            <div className="image-wrapper">
              <img src={fotoh1} alt="Projeto 1" className="scroll-image active" data-index="0" ref={el => scrollImageRefs.current[0] = el}/>
              <img src={fotoh2} alt="Projeto 2" className="scroll-image" data-index="1" ref={el => scrollImageRefs.current[1] = el}/>
              <img src={fotoh3} alt="Projeto 3" className="scroll-image" data-index="2" ref={el => scrollImageRefs.current[2] = el}/>
            </div>
          </div>
          <div className="right-side">
            <div className="content-block" data-index="0" ref={el => contentBlockRefs.current[0] = el}>
              <span className="category"></span>
              <h2>TESTE PARA VER SE VAI</h2>
              <p>Em teste aos caminhos inesperados da vida, duas histórias completamente diferentes se cruzaram no momento certo. O que parecia ser apenas um encontro comum logo se transformou em conversas longas, risadas sinceras e uma conexão impossível de ignorar. Entre pequenos detalhes e grandes sentimentos, nasceu algo especial que mudaria suas vidas para sempre.</p>
            </div>
            <div className="content-block" data-index="1" ref={el => contentBlockRefs.current[1] = el}>
              <span className="category"></span>
              <h2>QUANDO O AMOR FLORESCEU</h2>
              <p>Com o passar do tempo, a amizade se fortaleceu e deu espaço para um amor leve, verdadeiro e cheio de propósito. Juntos descobriram a alegria nas coisas simples, aprenderam a enfrentar desafios lado a lado e entenderam que o amor se constrói todos os dias, nos gestos mais sinceros e nas escolhas mais bonitas.</p>
            </div>
            <div className="content-block" data-index={2} ref={el => contentBlockRefs.current[2] = el}>
              <span className="category"></span>
              <h2>NOSSO PARA SEMPRE <br/> COMEÇA AGORA</h2>
              <p>Depois de tantos sonhos compartilhados, momentos inesquecíveis e capítulos escritos com carinho, chegou a hora do grande passo. Hoje celebram não apenas um casamento, mas o início de uma nova jornada repleta de fé, companheirismo e amor. Cercados por pessoas especiais, dizem sim ao futuro que sempre sonharam viver juntos.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Historiadocasal;
