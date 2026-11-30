import './BaixarControllerPage.css'

/** Link fixo do instalador mais recente (cada versão publicada também leva uma cópia com este nome). */
export const URL_DOWNLOAD_CONTROLLER = 'https://github.com/fereziniNi/controller-releases/releases/latest/download/Controller-Setup.exe'
export const URL_VERSOES_CONTROLLER = 'https://github.com/fereziniNi/controller-releases/releases'
export const URL_LICENCA_CONTROLLER = 'https://github.com/fereziniNi/controller-releases/blob/main/LICENSE'

const RECURSOS = [
  { icone: '▶️', texto: 'Liga e desliga os seus projetos do GitHub no Docker do seu computador, com um clique.' },
  { icone: '🧹', texto: 'Mostra o que está ocupando espaço no Docker e apaga com segurança, com cópia de segurança antes dos dados.' },
  { icone: '🔐', texto: 'Guarda cópias criptografadas dos seus arquivos .env e mostra códigos de autenticador.' },
  { icone: '🔔', texto: 'Avisa quando um projeto cai e atualiza os projetos com as novidades do GitHub.' },
]

const PASSOS = [
  'Instale o Docker Desktop e o Git, se ainda não tiver.',
  'Clique em "Baixar para Windows" e abra o arquivo Controller-Setup.exe. A instalação é só para o seu usuário e não pede administrador.',
  'O Windows pode mostrar "O Windows protegeu seu computador". Isso acontece porque o instalador ainda não tem assinatura digital paga; não quer dizer que há um problema. Clique em "Mais informações" e depois em "Executar assim mesmo".',
  'Abra o Controller e conecte a sua conta do GitHub.',
]

/**
 * Página pública (sem login) para baixar o Controller, o programa de Windows que liga projetos do GitHub no Docker.
 * O arquivo vem do repositório público de lançamentos no GitHub (não do servidor do escritor.io). Não consulta a API do
 * GitHub: o CSP do nginx só permite conexões ao próprio site, e um link fixo basta.
 */
export function BaixarControllerPage() {
  return (
    <main className="baixar-pagina">
      <header className="baixar-topo">
        <h1>Controller</h1>
        <p className="baixar-gancho">Liga os seus projetos do GitHub no Docker do seu computador, com um clique.</p>
        <a className="baixar-botao" href={URL_DOWNLOAD_CONTROLLER} rel="noopener noreferrer">
          Baixar para Windows
        </a>
        <p className="baixar-nota">Windows 10 ou 11 (64 bits) · uso gratuito · precisa do Docker Desktop e do Git</p>
      </header>

      <section aria-labelledby="baixar-faz">
        <h2 id="baixar-faz">O que ele faz</h2>
        <ul className="baixar-recursos">
          {RECURSOS.map((r) => (
            <li key={r.texto}>
              <span aria-hidden="true">{r.icone}</span> {r.texto}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="baixar-instalar">
        <h2 id="baixar-instalar">Como instalar</h2>
        <ol className="baixar-passos">
          {PASSOS.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="baixar-dados">
        <h2 id="baixar-dados">Seus dados</h2>
        <p>Tudo fica no seu computador. Nada é enviado para servidores do Controller, e desinstalar não apaga os seus dados. O programa pergunta antes de instalar qualquer atualização.</p>
      </section>

      <footer className="baixar-rodape">
        <a href={URL_VERSOES_CONTROLLER} target="_blank" rel="noopener noreferrer">
          Ver todas as versões e novidades
        </a>
        <span aria-hidden="true"> · </span>
        <a href={URL_LICENCA_CONTROLLER} target="_blank" rel="noopener noreferrer">
          Licença: uso gratuito, todos os direitos reservados
        </a>
      </footer>
    </main>
  )
}
