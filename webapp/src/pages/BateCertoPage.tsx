import { Link } from "react-router-dom";
import { useEffect } from "react";
import NavMenu from "../components/NavMenu";
import Rodape from "../components/Rodape";

export default function BateCertoPage() {
  useEffect(() => {
    const title = document.title;
    document.title = "BateCerto | Khrawk Labs";
    window.scrollTo(0, 0);
    return () => { document.title = title; };
  }, []);

  return (
    <div className="labs">
      <NavMenu />
      <main className="container ponto-detalhe">
        <Link to="/#produtos">← Todos os projetos</Link>
        <div className="ponto-intro">
          <div>
            <p className="rotulo">Em desenvolvimento</p>
            <h1><img src="/projetos/batecerto/Logo.svg" alt="BateCerto" width="340" /></h1>
            <p className="texto">Controle de ponto para pequenas empresas. O gestor configura horários e intervalos no painel. Cada pessoa recebe um convite para registrar a jornada no celular.</p>
          </div>
          <a className="botao botao-ambar" href="https://wa.me/5544999035478?text=Tenho%20interesse%20no%20BateCerto." target="_blank" rel="noreferrer">Tenho interesse no piloto</a>
        </div>
        <figure>
          <img src="/projetos/batecerto/Telas-v2.png" width="1160" height="562" alt="Telas propostas para lembrar o almoço, o retorno e o fim da jornada." />
          <figcaption>Prévia do aplicativo em modo claro e escuro.</figcaption>
        </figure>
        <div className="ponto-intro">
          <div><h2>Para a equipe</h2><p className="texto">Bater o ponto, consultar as horas e pedir a inclusão de uma batida esquecida a partir do dia seguinte, após a sincronização.</p></div>
          <div><h2>Para o gestor</h2><p className="texto">Organizar jornadas por categoria, conferir intervalos e analisar pedidos de ajuste sem perder os registros originais.</p></div>
        </div>
      </main>
      <Rodape />
    </div>
  );
}
