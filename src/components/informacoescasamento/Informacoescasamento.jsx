import "./Informacoescasamento.css";
import { useEffect, useRef } from "react";


function Informacoescasamento() {

  const sectionRef = useRef(null);

  /**
 * Função para abrir o link do GPS em uma nova aba.
 * @param {string} url - O link do Google Maps ou Waze.
 */
function openGPS(url) {
    if (url) {
        window.open(url, '_blank');
    } else {
        console.error("URL do GPS não fornecida.");
    }
}

// Adicionando um efeito suave de carregamento quando a página abrir


  useEffect(() => {
    if (!sectionRef.current) return;

    const boxes = sectionRef.current.querySelectorAll('.detail-box');
    boxes.forEach((box, index) => {
        box.style.opacity = '0';
        box.style.transform = 'translateY(20px)';
        box.style.transition = 'all 0.6s ease-out';
        
        setTimeout(() => {
            box.style.opacity = '1';
            box.style.transform = 'translateY(0)';
        }, 300 * (index + 1));
    });
     }, []);
    return (
        <>
    <section className="wedding-info" ref={sectionRef}>
        <div className="hero-banner">
            <div className="hero-content">
                <h1>Dia do Casamento</h1>
                <p className="date">12 de Setembro</p>
            </div>
        </div>

        <div className="details-container">
            <div className="detail-box">
                <h2>Cerimônia</h2>
                <p className="time">14:00</p>
                <p className="location-name">Paróquia Nossa Senhora</p>
                <address>
                  Pça. Nossa Sra. do Brasil <br />
                   Jardim America, São Paulo
                </address>
                <button className="gps-button" onClick={() => openGPS('https://maps.app.goo.gl/YuSAyrxbzzx2MzCD8')}>
                    Ver no GPS
                </button>
            </div>

            <div className="detail-box">
                <h2>Recepção</h2>
                <p className="time">17:00</p>
                <p className="location-name">Casa Giardini</p>
                <address>
                  R. Dr. Jesuíno Maciel, 97 <br />
                  Campo Belo, São Paulo
                </address>
                <button className="gps-button" onClick={() => openGPS('https://maps.app.goo.gl/qvhcQQSSb8i27RJw8')}>
                    Ver no GPS
                </button>
            </div>
        </div>
    </section>
         </>

    );
}

export default Informacoescasamento;


