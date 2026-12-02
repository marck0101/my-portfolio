import "./footer.css";

// O TMDB exige a atribuição abaixo para uso da API
function Footer() {
  return (
    <footer className="rodape conteudo">
      <p>
        Dados e imagens do{" "}
        <a href="https://www.themoviedb.org/" target="_blank" rel="noopener noreferrer">
          TMDB
        </a>
        . Este produto usa a API do TMDB, mas não é endossado nem certificado pelo TMDB. Onde assistir:
        JustWatch.
      </p>
      <div className="rodape__assinatura">
        <a
          className="rodape__marca"
          href="https://marck0101.com.br"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="marck0101, portfólio de Marcos Henrique Corrêa"
        >
          <span className="rodape__m" aria-hidden="true">
            m<i />
          </span>
          <span className="rodape__nome">marck0101</span>
        </a>
        <p>
          Feito por Marcos Henrique Corrêa · <span className="mono">{new Date().getFullYear()}</span>
        </p>
      </div>
    </footer>
  );
}

export default Footer;
