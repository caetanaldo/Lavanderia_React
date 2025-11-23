import "./Footer.css";

export default function Footer() {
  const ano = new Date().getFullYear();

  return (
    <footer>
        <div className="footer__container">
            <div className="footer__col">
            <h4>Lavanderia Clean</h4>
            <p>Serviço rápido e cuidado com suas roupas.</p>
            </div>

            <div className="footer__col">
            <h5>Contato</h5>
            <p>Telefone: (51) 99999-9999</p>
            <p>email: contato@lavanderiaclean.com</p>
            </div>

            <div className="footer__col">
            <h5>Horário</h5>
            <p>Seg - Sex: 08:00 - 18:00</p>
            <p>Sáb: 08:00 - 12:00</p>
            </div>
        </div>

        <div className="footer__bottom">
            <span> @copy {ano} Lavanderia Clean. Todos os direitos reservados.</span>
            <nav className="footer__links">
                <button className="link-btn" onClick={()=>window.scrollTo({top: 0, behavior: "smooth"})}>
                    Voltar ao topo  
                </button>
            </nav>
        </div>
    </footer>
  );
}
