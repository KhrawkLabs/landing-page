import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import NavMenu from "../components/NavMenu";
import Rodape from "../components/Rodape";
import { useRevelar } from "../hooks/useRevelar";
import "../styles/App.css";
import "../styles/Home.css";

const WHATSAPP = "https://wa.me/5544999035478?text=";
const wpp = (texto: string) => WHATSAPP + encodeURIComponent(texto);

const WHATSAPP_CONTATO = wpp(
  "Olá! Vim pelo site da Khrawk Labs e quero conversar sobre um projeto.",
);
const WHATSAPP_SITE = wpp(
  "Olá! Vim pelo site da Khrawk Labs e quero um site que traga clientes para o meu WhatsApp.",
);
const WHATSAPP_SISTEMA = wpp(
  "Olá! Vim pelo site da Khrawk Labs e quero um orçamento de sistema sob medida.",
);
const WHATSAPP_MANUTENCAO = wpp(
  "Olá! Presto manutenção em campo e quero participar do piloto da plataforma de PMOC.",
);

const SERVICOS = [
  {
    num: "01",
    titulo: "Sites e lojas virtuais",
    texto:
      "Criamos sua vitrine, organizamos seu perfil no Google e conectamos os pedidos ao WhatsApp.",
    acao: "Quero um site",
    href: WHATSAPP_SITE,
  },
  {
    num: "02",
    titulo: "Sistema sob medida",
    texto:
      "Controle de pedidos, estoque, agenda ou financeiro do jeito que a sua empresa trabalha. Escopo, preço e prazo fechados antes de começar.",
    acao: "Pedir orçamento",
    href: WHATSAPP_SISTEMA,
  },
  {
    num: "03",
    titulo: "Integração e automação",
    texto:
      "Conectamos planilhas, sistemas de cobrança e WhatsApp para que a equipe não precise digitar os mesmos dados duas vezes.",
    acao: "Conversar",
    href: WHATSAPP_CONTATO,
  },
];

export default function App() {
  useRevelar();
  const { hash } = useLocation();
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash]);

  return (
    <div className="labs">
      <NavMenu />

      <main>
        <header className="hero home-hero">
          <div className="container">
            <div className="hero-topo">

              <p className="rotulo">Desenvolvimento de software</p>
              <p className="rotulo">Maringá · PR</p>
            </div>

            <div className="home-hero-grade">
              <div>
                <h1 className="home-titulo">
                  Sites e sistemas<br /><span className="destaque">sob medida.</span>
                </h1>
                <p className="texto home-sub">
                  Criamos sites, aplicativos e sistemas para empresas. Você fala direto com quem desenvolve o projeto, da primeira conversa ao suporte.
                </p>
                <div className="hero-acoes">
                  <a
                    href={WHATSAPP_CONTATO}
                    target="_blank"
                    rel="noreferrer"
                    className="botao botao-ambar"
                  >
                    <span>Conversar no WhatsApp</span>
                  </a>
                  <a href="#produtos" className="botao botao-vazado">
                    <span>Ver projetos</span>
                  </a>
                </div>
              </div>

              <img
                src="/harpia.svg"
                width="1072" height="1054"
                alt=""
                aria-hidden="true"
                className="home-marca"
              />
            </div>


          </div>
        </header>

        <section className="secao" id="servicos">
          <div className="container">
            <div className="secao-topo" data-revelar>
              <div>
                <p className="rotulo">Para a sua empresa</p>
                <h2>
                  Nossos serviços.
                </h2>
              </div>
              <p className="texto">
                Três formas de começar. Todas com conversa no WhatsApp, proposta
                por escrito e entrega publicada.
              </p>
            </div>

            <div className="servicos">
              {SERVICOS.map((s) => (
                <a
                  key={s.num}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="servico"
                  data-revelar
                >
                  <span className="servico-num">{s.num}</span>
                  <h3>{s.titulo}</h3>
                  <p>{s.texto}</p>
                  <span className="servico-acao">{s.acao} →</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="secao" id="produtos">
          <div className="container">
            <div className="secao-topo" data-revelar>
              <div>
                <p className="rotulo">Produtos e clientes</p>
                <h2>
                  Nossos projetos.
                </h2>
              </div>
            </div>

            <div className="vitrine">
              <Link
                to="/projetos/velo"
                className="card"
                data-revelar
              >
                <div className="card-topo">
                  <span className="status status-operacao">Em operação</span>
                  <span className="card-tag">SaaS · Oficinas mecânicas</span>
                </div>
                <h3>Velo</h3>
                <p>
                  A oficina inteira em uma tela: ordem de serviço, histórico do
                  veículo por QR Code, caixa, fiado, agendamento e cobrança
                  recorrente. Teste grátis de 15 dias.
                </p>

                <ul className="card-lista">
                  <li>Multi-tenant</li>
                  <li>.NET 10</li>
                  <li>PostgreSQL</li>
                  <li>React</li>
                </ul>
                <span className="card-acao">Conhecer o Velo →</span>
              </Link>

              <Link to="/projetos/batecerto" className="card card-ponto" data-revelar>
                <div className="card-topo">
                  <span className="status status-construcao">Em desenvolvimento</span>
                  <span className="card-tag">Controle de ponto</span>
                </div>
                <h3><img src="/projetos/batecerto/Logo.svg" alt="BateCerto" width="215" /></h3>
                <p>Registro de ponto pelo celular para a equipe e um painel para o gestor acompanhar jornadas, intervalos e pedidos de ajuste.</p>
                <span className="card-acao">Conhecer o BateCerto →</span>
              </Link>

              <Link
                to="/projetos/sos-maringa"
                className="card card-sos"
                data-revelar
              >
                <div className="card-topo">
                  <span className="status status-construcao">Em lançamento</span>
                  <span className="card-tag">App · Maringá</span>
                </div>
                <h3>SOS Maringá</h3>
                <p>
                  Emergência em um toque, alerta de tempestade pelo radar e SOS
                  com localização para 3 contatos. Gratuito e funciona sem
                  internet.
                </p>
                <div className="card-telas" aria-hidden="true">
                  <img src="/projetos/sos-maringa/inicio.webp" alt="" />
                  <img src="/projetos/sos-maringa/avisos.webp" alt="" />
                </div>
                <span className="card-acao">Ver o app →</span>
              </Link>

              <a
                href="https://bertalhajoias.pages.dev/"
                target="_blank"
                rel="noreferrer"
                className="card"
                data-revelar
              >
                <div className="card-topo">
                  <span className="status status-operacao">Cliente</span>
                  <span className="card-tag">Site · Loja de semijoias</span>
                </div>
                <h3>Bertalha Semijoias</h3>
                <p>
                  Vitrine que a dona atualiza sozinha, pedido que chega pronto
                  no WhatsApp e Pix com valor preenchido. Passou de R$ 1 mil em
                  vendas.
                </p>
                <span className="card-acao">Ver o site →</span>
              </a>
            </div>
          </div>
        </section>

        <section className="secao piloto" id="piloto">
          <div className="container piloto-grade" data-revelar>
            <div>
              <p className="rotulo">Piloto aberto · Climatização</p>
              <h2>
                Você faz PMOC? <span className="serifa">Participe do piloto.</span>
              </h2>
            </div>
            <div>
              <p className="texto">
                QR Code no equipamento, checklist com foto e assinatura no
                celular do técnico, relatório e PMOC saindo prontos. Procuramos
                empresas de climatização de Maringá para o piloto.
              </p>
              <a
                href={WHATSAPP_MANUTENCAO}
                target="_blank"
                rel="noreferrer"
                className="botao botao-ambar"
              >
                <span>Quero participar do piloto</span>
              </a>
            </div>
          </div>
        </section>

        <section className="secao" id="metodo">
          <div className="container">
            <div className="secao-topo" data-revelar>
              <div>
                <p className="rotulo">Como funciona</p>
                <h2>
                  Como trabalhamos.
                </h2>
              </div>
            </div>

            <div className="principios">
              <article className="principio" data-revelar>
                <p className="principio-num">01</p>
                <h3>Conversa</h3>
                <p>
                  Você explica o problema no WhatsApp ou numa chamada de 20
                  minutos. Sem formulário longo.
                </p>
              </article>
              <article className="principio" data-revelar>
                <p className="principio-num">02</p>
                <h3>Proposta</h3>
                <p>
                  Escopo, preço e prazo por escrito. Você sabe exatamente o que
                  vai receber antes de pagar.
                </p>
              </article>
              <article className="principio" data-revelar>
                <p className="principio-num">03</p>
                <h3>No ar</h3>
                <p>
                  Entrega publicada e funcionando, com suporte direto com quem
                  desenvolveu.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="secao" id="contato">
          <div className="container" data-revelar>
            <p className="rotulo">Contato</p>
            <h2 style={{ marginTop: 20 }}>
              Vamos falar do seu projeto?
            </h2>

            <a href="mailto:khrawklabs@outlook.com" className="contato-email">
              khrawklabs@outlook.com
            </a>

            <div className="hero-acoes" style={{ marginTop: 0 }}>
              <a
                href={WHATSAPP_CONTATO}
                target="_blank"
                rel="noreferrer"
                className="botao botao-ambar"
              >
                <span>Conversar no WhatsApp</span>
              </a>
              <a href="tel:+5544999035478" className="botao botao-vazado">
                <span>+55 (44) 99903-5478</span>
              </a>
            </div>

            <div className="contato-canais" style={{ marginTop: 32 }}>
              <span style={{ color: "var(--osso-45)" }}>
                Maringá · Paraná · Atendimento em todo o Brasil
              </span>
            </div>
          </div>
        </section>
      </main>

      <Rodape />
    </div>
  );
}
