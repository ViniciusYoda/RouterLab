# RouterLab

Uma aplicação didática para explorar os principais recursos do React Router em uma interface responsiva. O projeto demonstra navegação client-side, rotas aninhadas e dinâmicas, parâmetros de URL, filtros via query string e tratamento de páginas não encontradas.

## Funcionalidades

- Redirecionamento da rota raiz (`/`) para `/home`.
- Layout compartilhado com cabeçalho, navegação, rota atual e rodapé.
- Links com estado ativo usando `NavLink`.
- Navegação sem recarregar a página com `Link` e `useNavigate`.
- Páginas dinâmicas com o parâmetro `:featureId` e o hook `useParams`.
- Filtros persistidos na URL com `useSearchParams`.
- Página 404 para endereços desconhecidos.
- Interface adaptada para desktop, tablet e dispositivos móveis.

## Tecnologias

- [React 19](https://react.dev/)
- [React Router 7](https://reactrouter.com/)
- [TypeScript 6](https://www.typescriptlang.org/)
- [Vite 8](https://vite.dev/)
- [ESLint 10](https://eslint.org/)

## Pré-requisitos

Antes de começar, instale:

- Node.js `20.19+`, `22.12+` ou uma versão mais recente compatível com o Vite 8;
- npm, distribuído com o Node.js.

Confira a instalação com:

```bash
node --version
npm --version
```

## Instalação e execução

Clone o repositório, acesse a pasta do projeto e instale as dependências:

```bash
git clone <URL_DO_REPOSITORIO>
cd RouterLab
npm install
```

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

O Vite exibirá no terminal o endereço local da aplicação, normalmente `http://localhost:5173`.

## Scripts disponíveis

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento com atualização automática. |
| `npm run build` | Verifica o TypeScript e gera a versão de produção em `dist/`. |
| `npm run lint` | Analisa os arquivos do projeto com ESLint. |
| `npm run preview` | Serve localmente o conteúdo gerado pelo build. |

Para validar uma alteração antes de publicá-la:

```bash
npm run lint
npm run build
npm run preview
```

## Rotas da aplicação

| Caminho | Componente | Comportamento |
| --- | --- | --- |
| `/` | `Navigate` | Redireciona para `/home`. |
| `/home` | `Home` | Apresenta o projeto e os cards de recursos. |
| `/home2` | `Home2` | Exibe exemplos que podem ser filtrados por categoria. |
| `/recursos/:featureId` | `FeatureDetail` | Mostra os detalhes do recurso indicado na URL. |
| `*` | `NotFound` | Exibe a página 404 e o caminho que não foi encontrado. |

Os valores reconhecidos em `:featureId` são `rotas`, `parametros` e `navegacao`. Outros valores exibem a mensagem “Recurso não encontrado”.

Na página de exemplos, o filtro é armazenado no parâmetro `categoria`. Por exemplo:

```text
/home2?categoria=hooks
```

As categorias disponíveis são `todos`, `rotas`, `navegacao` e `hooks`.

## Estrutura do projeto

```text
RouterLab/
├── public/                 # Ícones e arquivos estáticos
├── src/
│   ├── components/
│   │   └── Layout.tsx      # Estrutura compartilhada entre as páginas
│   ├── pages/
│   │   ├── FeatureDetail.tsx
│   │   ├── Home.tsx
│   │   ├── Home2.tsx
│   │   └── NotFound.tsx
│   ├── App.tsx             # Componente raiz
│   ├── main.tsx            # Ponto de entrada da aplicação
│   ├── routes.tsx          # Declaração das rotas
│   └── styles.css          # Estilos globais e responsivos
├── eslint.config.js        # Configuração do ESLint
├── vite.config.ts          # Configuração do Vite
└── package.json            # Dependências e scripts
```

## Como a navegação funciona

O `BrowserRouter`, declarado em `src/routes.tsx`, mantém a interface sincronizada com o histórico do navegador. Todas as páginas são rotas filhas de `Layout`, que usa `Outlet` para renderizar o conteúdo correspondente sem repetir cabeçalho e rodapé.

Os cards da página inicial criam URLs como `/recursos/rotas`. A página `FeatureDetail` lê o último segmento por meio de `useParams` e seleciona o conteúdo correspondente. Em `/home2`, `useSearchParams` lê e atualiza `categoria`, permitindo compartilhar ou recarregar a página sem perder o filtro selecionado.

## Publicação

Gere os arquivos otimizados com:

```bash
npm run build
```

O resultado será criado em `dist/`. Como o projeto utiliza `BrowserRouter`, o servidor de hospedagem deve redirecionar requisições de rotas desconhecidas para `index.html`; caso contrário, acessar diretamente uma rota como `/home2` poderá resultar em um 404 do próprio servidor.
