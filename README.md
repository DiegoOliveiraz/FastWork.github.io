<div align="center">

<img src="https://diegooliveiraz.github.io/FastWork.github.io/src/public/images/icons8-instagram-logo-500.png" alt="FastWork Logo" width="90" />

# :zap: FastWork

**Conectando profissionais e contratantes no mercado informal de Volta Redonda.**

[![Status](https://img.shields.io/badge/status-protótipo%20acadêmico-yellow)](https://diegooliveiraz.github.io/FastWork.github.io/)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)](https://developer.mozilla.org/pt-BR/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)](https://developer.mozilla.org/pt-BR/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript)
[![Bootstrap](https://img.shields.io/badge/Bootstrap-5-7952B3?logo=bootstrap&logoColor=white)](https://getbootstrap.com/)
[![Node.js](https://img.shields.io/badge/Node.js-Express-339933?logo=nodedotjs&logoColor=white)](https://expressjs.com/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Neon-4169E1?logo=postgresql&logoColor=white)](https://neon.tech/)
[![Vercel](https://img.shields.io/badge/deploy-Vercel-000000?logo=vercel&logoColor=white)](https://vercel.com/)
[![SUS](<https://img.shields.io/badge/SUS-73,97%20(Bom)-brightgreen>)](https://github.com/DiegoOliveiraz/FastWork.github.io)

[:globe_with_meridians: Acessar o site](https://diegooliveiraz.github.io/FastWork.github.io/) · [:bug: Reportar problema](https://github.com/DiegoOliveiraz/FastWork.github.io/issues)

</div>

---

## :pushpin: Sobre o projeto

O **FastWork** é uma plataforma digital hiperlocal que conecta trabalhadores autônomos e contratantes no mercado informal de **Volta Redonda, RJ**.

O Brasil tem uma das maiores taxas de informalidade do mundo, mas faltam ferramentas que tragam **transparência, confiança e agilidade** para essas relações de trabalho. O FastWork responde a isso com uma interface minimalista, catálogo aberto e foco na comunidade local.

> _A plataforma atua como um facilitador digital de indicações locais: você muito provavelmente conhece quem vai contratar._

**Objetivo geral:** desenvolver uma plataforma digital que facilite a interação entre contratantes e prestadores de serviços informais, promovendo transparência, segurança e eficiência.

### Por que o FastWork é diferente?

| Critério            | GetNinjas                | FastWork                    |
| ------------------- | ------------------------ | --------------------------- |
| Alcance             | Nacional                 | Hiperlocal (Volta Redonda)  |
| Modelo de contato   | Compra de leads (moedas) | Catálogo aberto e direto    |
| Fator confiança     | Usuários desconhecidos   | Comunidade local            |
| Fomento econômico   | Plataforma nacional      | Circula a economia regional |
| Barreira de entrada | Alta                     | Baixa (interface simples)   |

---

## :sparkles: Atualizações desta versão

| Área               | O que mudou                                                                                                                                                        |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Persistência**   | Cadastros e dados da plataforma são salvos no **PostgreSQL** (Neon). O `localStorage` é usado apenas para manter o token e os dados básicos da sessão no navegador |
| **Back-end**       | API em **Node.js + Express** (CORS e configuração via variáveis de ambiente), com deploy serverless na **Vercel**                                                  |
| **Banco de dados** | **PostgreSQL hospedado na Neon**, acessado via `pg` e `@neondatabase/serverless`                                                                                   |
| **Segurança**      | Dependências `bcryptjs` (hash de senha) e `jsonwebtoken` (JWT) no back-end                                                                                         |
| **Modelagem**      | Modelo de Entidades e Relacionamentos (ER) como base do banco relacional                                                                                           |
| **Gestão**         | **Scrum** em 4 Sprints (10/08/2026 a 28/09/2026); o artigo relata fluxo de branches/PRs, mas o board e os templates precisam ser confirmados nesta cópia |
| **Requisitos**     | Backlog formal: RF-001 a RF-010, RNF-001 a RNF-003 e 5 histórias de usuário. **RF-006** e **RF-008** evoluíram para a versão 1.1                                   |
| **Contratação**    | Candidaturas (RF-009) implementadas; oferta direta (RF-010) e contrato eletrônico documentados, mas ainda sem módulo completo |
| **Validação**      | Teste SUS com 46 usuários: média **73,97 (Bom)**                                                                                                                   |

> :information_source: O teste SUS foi aplicado sobre a versão anterior do protótipo, ainda com dados no navegador. A nota reflete a usabilidade da interface, não a integração com o banco.

---

## :sparkles: Funcionalidades

- **Cadastro de Profissional** (RF-001): dados pessoais, área de atuação, habilidades, experiência e disponibilidade, salvos no banco
- **Cadastro de Empresa** (RF-002): dados corporativos (CNPJ, razão social) e acesso, salvos no banco
- **Login com sessão** (RF-003): profissionais e empresas, com e-mail e senha
- **Endereço automático por CEP** (RF-004): integração com a API [ViaCEP](https://viacep.com.br/)
- **Catálogo de categorias** (RF-005): grid responsivo (Pedreiro, Babá, Eletricista, Faxineira, Garçom etc.)
- **Listagem de profissionais** (RF-006, v1.1): cards com foto, profissão, experiência, localização e disponibilidade
- **Busca de vagas** (RF-007): consulta persistida de vagas abertas
- **Publicação de vagas** (RF-008, v1.1): empresas publicam e gerenciam o status das vagas
- **Candidatura pelo trabalhador** (RF-009): profissionais se candidatam e acompanham o status
- **Painéis por perfil**: empresa avalia candidatos; ADM gerencia usuários, vagas e candidaturas
- **Oferta direta pela empresa** (RF-010): requisito documentado, aguardando módulo de ofertas e contratos
- **Dicas de carreira**: conteúdo para o profissional melhorar sua visibilidade
- **Modo claro/escuro** e **design responsivo** (mobile 320px+, tablet 768px+, desktop 1024px+)

> ⚠️ **Nota técnica:** O repositório contém um backend funcional para usuários, profissionais e empresas, com painéis de vagas e candidaturas. Ainda não deve ser considerado pronto para produção: configure `DB_URL` e `JWT_SECRET`, amplie os testes de integração e configure os controles operacionais do banco.

---

## :building_construction: Arquitetura

| Camada             | Tecnologia                                          | Função                                                   |
| ------------------ | --------------------------------------------------- | -------------------------------------------------------- |
| **Front-end**      | HTML5, CSS3, JavaScript, Bootstrap 5                | Interface, navegação e responsividade                    |
| **Back-end**       | Node.js, Express, CORS, dotenv                      | API da plataforma, configurada por variáveis de ambiente |
| **Banco de dados** | PostgreSQL (Neon), `pg`, `@neondatabase/serverless` | Persistência relacional dos cadastros e demais dados     |
| **Autenticação**   | `bcryptjs`, `jsonwebtoken`                          | Hash de senhas e tokens JWT                              |
| **Publicação**     | GitHub Pages, Vercel e workflow Azure Web App       | Vercel consta na arquitetura; o workflow Azure existe, mas o deploy não foi confirmado |

---

## :books: Banco de dados: consultas e transações (BD2/DBE2)

O acesso ao PostgreSQL fica nos repositórios de `src/repositories/`. Nesta cópia do projeto há consultas relacionais e transações para aprovação de candidaturas e atualização de dados de usuário/perfil:

- **Consultas com múltiplas tabelas:** `JOIN`/`LEFT JOIN`, `GROUP BY` e agregações como `COUNT`, por exemplo nas listagens de vagas e candidaturas.
- **Subconsultas e CTEs:** o fluxo de aprovação de candidatura usa subconsultas, `NOT EXISTS` e CTEs para fechar a vaga, aprovar uma candidatura e rejeitar as demais pendentes/em análise.
- **Transações:** `sql.transaction(...)` agrupa a aprovação da candidatura e, nos métodos `updateWithUsuario`, a atualização dos dados de usuário e de empresa ou profissional.

**Regra atual para nomes de vagas:** cargos repetidos são permitidos, inclusive para a mesma empresa. `vagas.nm_cargo` é obrigatório, mas não possui restrição `UNIQUE`; para esse campo, a aplicação valida o preenchimento e o limite de 150 caracteres.

**Diferença em relação ao artigo:** o artigo relata três transações de negócio, histórico de candidaturas, triggers, procedure, função de ranqueamento, view e migrations numeradas. Esses itens não foram localizados nesta cópia do repositório; aqui, o schema disponível é `src/database/schema.sql` e `src/database/seed-categorias.sql`. Portanto, não são descritos como recursos confirmados nesta versão.

Arquivos de referência: `src/database/schema.sql`, `src/repositories/vagaRepository.js`, `src/repositories/empresaRepository.js` e `src/repositories/profissionalRepository.js`.

---

## :file_folder: Estrutura do projeto

```
FastWork.github.io/
├── index.html                  # Página principal
├── package.json                # Scripts e dependências
├── .env.example                # Modelo de variáveis de ambiente
├── vercel.json                 # Deploy da API na Vercel
├── sonar-project.properties    # Configuração local do SonarQube
├── .github/workflows/          # Workflows do GitHub Actions
├── test/                       # Testes existentes
└── src/
    ├── app.js                  # Configuração do Express e páginas
    ├── server.js               # Inicialização local
    ├── api/index.js            # Entrada para serverless
    ├── controllers/            # Regras dos endpoints
    ├── database/schema.sql     # Modelo relacional
    ├── database/db.js          # Cliente Neon/PostgreSQL
    ├── middlewares/            # Autenticação JWT
    ├── repositories/           # Consultas ao banco
    ├── routes/                 # Rotas REST
    ├── views/                  # Páginas HTML de cadastro, login, dashboard e institucionais
    └── public/                 # CSS, JavaScript e imagens
```

---

## :rocket: Como executar localmente

```bash
# Clonar o repositório
git clone https://github.com/DiegoOliveiraz/FastWork.github.io.git
cd FastWork.github.io

# Instalar dependências
npm install

# Criar o arquivo de ambiente a partir do modelo
cp .env.example .env

# Inicie o backend
npm start

# Desenvolvimento com reinício automático
npm run dev
```

Preencha o `.env` com:

| Variável       | Descrição                                    |
| -------------- | -------------------------------------------- |
| `DB_URL`       | URL de conexão do PostgreSQL na Neon         |
| `JWT_SECRET`   | Chave usada para assinar os tokens           |
| `PORT`         | Porta local da API (opcional; padrão `3000`) |

> Os nomes exatos das variáveis estão no arquivo `.env.example`. **Nunca** faça commit do `.env`.

O servidor fica disponível em `http://localhost:3000`. Sem as variáveis de ambiente do banco e do JWT, o backend não inicia. A página pode ser aberta diretamente para inspeção visual, mas os cadastros e logins dependem do servidor.

Para ver só o front-end, basta abrir o `index.html` no navegador ou usar `npx serve .`.

## Painéis por perfil e configuração do Neon

Os painéis são servidos pelo Express e precisam da API e do banco ativos:

- Profissional: `http://localhost:3000/dashboard/profissional`
- Empresa: `http://localhost:3000/dashboard/empresa`
- Administração: `http://localhost:3000/dashboard/admin`

### Preparar o banco no Neon

1. Abra o projeto no Neon e entre em **SQL Editor**.
2. Se o banco ainda estiver vazio, execute `src/database/schema.sql` uma vez para criar as tabelas. Se as tabelas do FastWork já existem, não execute o schema inteiro novamente.
3. Execute a migração de perfil administrativo:

   ```sql
   ALTER TABLE usuarios
     DROP CONSTRAINT IF EXISTS usuarios_tp_usuario_check;

   ALTER TABLE usuarios
     ADD CONSTRAINT usuarios_tp_usuario_check
     CHECK (tp_usuario IN ('profissional', 'empresa', 'admin'));

   CREATE INDEX IF NOT EXISTS idx_vagas_empresa_status
     ON vagas (id_empresa, st_vaga, dt_criacao DESC);
   CREATE INDEX IF NOT EXISTS idx_candidaturas_prof_data
     ON candidaturas (id_profissional, dt_candidatura DESC);
   CREATE INDEX IF NOT EXISTS idx_candidaturas_vaga_status
     ON candidaturas (id_vaga, st_candidatura, dt_candidatura DESC);
   ```

4. Execute `src/database/seed-categorias.sql` no Neon SQL Editor para garantir que as seis categorias padrão existam e estejam ativas. O script pode ser repetido com segurança.

5. Para criar o primeiro ADM, cadastre uma conta normal pelo sistema e promova somente a conta escolhida no SQL Editor:

   ```sql
   UPDATE usuarios
   SET tp_usuario = 'admin'
   WHERE lower(ds_email) = lower('seu-email@exemplo.com')
     AND st_ativo = true
   RETURNING id_usuario, nm_usuario, ds_email, tp_usuario;
   ```

   Confira que a consulta retornou exatamente a conta correta. Não existe cadastro público de administrador; a promoção deve ser feita por alguém com acesso ao Neon.

6. Configure `DB_URL` com a connection string do Neon e `JWT_SECRET` no `.env` local. Não compartilhe nem faça commit do `.env`.
7. Inicie o backend com `npm start`, acesse `/login` e entre no painel correspondente. A empresa publica vagas e decide candidaturas; o profissional se candidata e acompanha os status; o ADM analisa perfis e gerencia contas, vagas e candidaturas.

## 📋 Comparação com o PDF

O PDF apresenta a evolução planejada e os entregáveis do projeto. Nem tudo que aparece nele está implementado no repositório atual:

| Item do artigo ou do projeto | Situação documentada |
| ---------------------------- | -------------------- |
| Front-end, API e PostgreSQL/Neon | Implementados nesta cópia, conforme a estrutura e os arquivos atuais |
| Consultas e transações SQL | `JOIN`, agregações, subconsultas, CTEs e transações estão nos repositórios |
| Triggers, procedure, função, view e migrations numeradas | Relatados no artigo, mas não localizados nesta cópia |
| Testes e cobertura | O artigo relata 44% local; há testes/dependências, mas não há scripts de teste/cobertura no `package.json` |
| SonarQube | O artigo relata duas análises reprovadas; existe configuração local, mas não há workflow Sonar neste checkout |
| CI e fluxo de pull requests | Relatados no artigo; `CONTRIBUTING.md` e templates citados não foram localizados |
| Azure | Há workflow para Azure Web App; o artigo deixa o deploy/ambiente por confirmar |
| Contratos, notificações em tempo real e avaliações | Não há módulos correspondentes confirmados nesta cópia |
| Sprints, papéis e impedimentos | Processo acadêmico descrito no artigo e no README; não é funcionalidade da aplicação |

O artigo registra entregas posteriores a algumas partes deste checkout. Para evitar apresentar relatório acadêmico como validação do código atual, o README identifica explicitamente o que foi **relatado no artigo** e o que foi **localizado nesta cópia**.

---

## :bar_chart: Avaliação de usabilidade (SUS)

Aplicada via Google Forms (10 perguntas padrão, escala Likert), de forma remota e assíncrona, durante a Sprint 3 (05/09 a 19/09/2026), com amostragem por conveniência.

| Métrica           | Resultado                                                                                                 |
| ----------------- | --------------------------------------------------------------------------------------------------------- |
| Avaliações        | **46 usuários**                                                                                           |
| Pontuação média   | **73,97 / 100**                                                                                           |
| Classificação     | :white_check_mark: **Bom**                                                                                |
| Ponto forte       | Facilidade de uso e confiança na plataforma                                                               |
| Principal gargalo | Inconsistência de navegação entre telas (**22%** dos usuários), causada pela falta de padronização visual |

---

## :microscope: Estudo de caso: impedimentos e qualidade

Esta seção resume o artigo acadêmico sobre o desenvolvimento da FastWork com Scrum e a análise de qualidade. As métricas abaixo são as registradas no artigo; não foram reexecutadas durante esta atualização do README.

### Método e contexto

O artigo apresenta um estudo de caso qualitativo e descritivo sobre quatro Sprints, de **10/08 a 28/09/2026**, seguido por uma fase de saneamento orientada pelo SonarQube. Sua pergunta central é quais impedimentos e riscos surgiram e como o Scrum ajudou a identificá-los e tratá-los; o objetivo é descrever as Sprints, classificar os itens, avaliar seu tratamento e sugerir melhorias. A análise documental considerou o repositório, o Product Backlog, os resultados do SUS e os relatórios do SonarQube de **24/10/2026** e **01/12/2026**. Os impedimentos e riscos foram classificados em oito grupos: técnico, infraestrutura, usabilidade, negócio, segurança, confiabilidade, manutenção e qualidade de código.

O texto diferencia **impedimento** (problema que já bloqueia o trabalho) de **risco** (evento incerto que pode afetar o projeto). A fundamentação aborda Scrum, gestão de riscos, SUS e análise estática/Quality Gate. Como os autores participaram do projeto, os registros podem refletir viés; a limitação principal é não haver tempo de abertura/resolução por impedimento. Trata-se de um único estudo de caso baseado em documentos do próprio projeto e o relatório do Sonar usa métricas resumidas, não a lista completa de apontamentos.

### Impedimentos e tratamentos reportados

| Grupo | Registro do artigo | Situação reportada |
| ----- | ------------------ | ------------------ |
| Técnico | Dados antes restritos ao navegador migrados para API e PostgreSQL | Tratado |
| Infraestrutura | Integração entre back-end, banco Neon e publicação | Tratado |
| Usabilidade | Avaliação com 46 usuários e SUS 73,97/100 | Mitigado |
| Negócio | Modelo de receita ainda indefinido | Em aberto |
| Segurança | Ações de proteção de credenciais e revisão de configurações | Em tratamento; dependem também de configurações nas contas externas |
| Segurança | Medidas para reduzir riscos em recursos externos e links | Tratado, segundo o artigo |
| Segurança | Reforço de autorização, validação, controles de requisição e exposição de dados | Tratado, segundo o artigo |
| Confiabilidade | Remoção de arquivos legados considerados quebrados ou sem uso | Tratado, segundo o artigo |
| Manutenção | Consolidação de páginas institucionais repetidas | Tratado, segundo o artigo |
| Qualidade | Cobertura local, integração contínua e envio de resultados ao SonarQube | Em tratamento |

### SonarQube

O artigo registra que o Quality Gate foi reprovado nas duas análises:

| Métrica | 24/10/2026 | 01/12/2026 | Meta/result. reportado |
| ------- | ---------- | ---------- | ----------------------- |
| Security | E (76 apontamentos) | B (79 apontamentos) | A |
| Reliability | E (9 apontamentos) | A (0) | A |
| Duplicações | 17,3% | 1,1% | Até 3% |
| Coverage no SonarQube | Sem dado | Sem dado | Pelo menos 80% no código novo |
| Maintainability | A (2 apontamentos) | A (0) | Manter |
| Hotspots revisados | 100% | 100% | Manter |
| Quality Gate | Reprovado | Reprovado | Aprovado |

O artigo também relata **44% de cobertura medida localmente**; esse valor não chegou ao painel do SonarQube. A interpretação apresentada é que a nota de Security melhorou apesar do aumento na contagem de apontamentos, mas a lista atual precisa ser conferida no próprio painel. A causa exata da reprovação da reanálise não foi confirmada no relatório, e a explicação para os apontamentos de Reliability é apresentada pelos autores como hipótese.

O arquivo `sonar-project.properties` existe e aponta para `localhost:9000`, com `src` como diretório de análise; sua presença não comprova que o projeto tenha sido analisado neste ambiente. O workflow local de Azure não executa uma análise SonarQube. No Quality Gate descrito pelo artigo, basta uma condição não atendida para reprovar a análise.

### Entregas posteriores e sincronização com este repositório

Segundo o artigo, as ações posteriores incluíram:

- **Front-end:** hospedagem local dos recursos usados via CDN, revisão de links externos e renderização de dados em telas específicas.
- **API:** controles de autorização, validação e tentativas, configuração de segurança/CORS e atualização do tratamento de senhas e tokens; o artigo relata que o `npm audit` não apontava vulnerabilidades em dependências de produção naquele momento.
- **Confiabilidade/manutenção:** remoção de arquivos legados e consolidação de páginas institucionais; o artigo atribui a maior parte da duplicação às páginas repetidas.
- **Testes/CI:** testes para respostas 401/403/409/429, validação de entrada e reversão de transações; cobertura de 44% medida localmente. A cobertura mínima de 80%, a integração dos testes de banco ao CI, as chaves do SonarQube e uma base de teste no Neon permaneciam pendentes.
- **Credenciais:** rotação, limpeza do histórico e secret scanning ainda dependiam de ações nas contas externas.

Para o banco, o artigo descreve três transações de negócio: candidatura com bloqueio da vaga e gravação do histórico, encerramento da vaga com atualização das candidaturas e aprovação de uma candidatura com rejeição das demais. Relata ainda triggers para datas e histórico, bloqueio de candidatura em vaga fechada, uma procedure de encerramento, uma função de ranqueamento, uma view de total de candidatos e consultas com subconsultas e `HAVING`, algumas expostas em rotas de relatório. O artigo também menciona a avaliação de `pg_trgm` para buscas com `ILIKE` iniciado por curinga. A edição/pausa/reabertura de vagas e a paginação de candidatos de 10 em 10 são relatadas; a execução da migration 002 e a administração global permaneciam pendentes.

Há diferenças entre esse relato e os arquivos disponíveis nesta cópia do projeto. Não foram localizados aqui os scripts de migration citados no artigo, as implementações de triggers/procedure/função/view, `CONTRIBUTING.md`, modelos de issue/pull request ou um workflow de análise SonarQube. O `package.json` também não define scripts de teste ou de cobertura. Assim, os resultados do artigo são preservados como **resultados reportados**, não como validação independente do estado deste checkout.

O artigo descreve um fluxo com *feature branches*, *pull requests* e cartões passando por *In Progress*, *Review* e *Done*. Nesta cópia, a documentação do Kanban registra **A Fazer, Em Andamento e Concluído**, mas os arquivos de convenção e templates citados no artigo não estão presentes. A proteção da branch principal, os badges e a configuração completa do board também são apontados como pendências.

Para a publicação no Azure, o artigo deixa sem confirmação o sistema operacional, servidor web, localização do banco, emissão do certificado TLS e endereço público. Há um workflow de GitHub Actions para Azure Web App em `.github/workflows/main_fast-workprojects.yml`, mas a existência do arquivo não comprova que um deploy tenha sido concluído. A documentação deve ser atualizada quando o ambiente e o resultado forem confirmados.

### Conclusões e próximos passos do artigo

O artigo contabiliza **seis itens tratados, dois em tratamento, um mitigado e um em aberto**. Conclui que o Scrum ajudou a tratar os impedimentos técnicos das Sprints, mas que riscos de segurança e qualidade só ficaram evidentes depois da análise estática. Recomenda incluir critérios de qualidade e o Quality Gate na Definição de Pronto e registrar responsável e datas de abertura/resolução dos impedimentos. Entre os riscos e melhorias ainda citados estão o modelo de receita, a verificação de credenciais, a cobertura mínima, recuperação de senha, verificação de e-mail, sessão mais segura (o token ainda permanecia no `localStorage`), administração global e paginação de listas. Como trabalho futuro, sugere comparar projetos que registrem os tempos de resolução e avaliar o efeito de incluir o Quality Gate na Definição de Pronto.

---

## :arrows_counterclockwise: Gestão ágil (Scrum)

**Metodologia combinada:** Design Thinking (concepção) + Scrum (gestão) + SUS (avaliação).

| Sprint | Período            | Objetivo                           | Principais entregas                                                                   |
| ------ | ------------------ | ---------------------------------- | ------------------------------------------------------------------------------------- |
| **1**  | 10/08 – 21/08/2026 | Empatia e definição                | Pesquisa com 35 participantes, requisitos, regras de negócio, Product Backlog inicial |
| **2**  | 22/08 – 04/09/2026 | Ideação e prototipagem             | Arquitetura de informação, telas, início do front-end                                 |
| **3**  | 05/09 – 19/09/2026 | Desenvolvimento, teste e validação | Protótipo funcional e teste SUS                                                       |
| **4**  | 20/09 – 28/09/2026 | Refinamento e finalização          | Revisão de requisitos (RF-006 e RF-008 v1.1), refinamento do backlog, documentação    |

**Ferramentas:** GitHub Projects (Kanban planejado com A Fazer, Em Andamento e Concluído; configuração do board pendente, segundo o artigo), Google Forms (SUS), mensagens e chamadas rápidas (alinhamentos).

O artigo relata a adoção de *feature branches* e *pull requests* e a criação de `CONTRIBUTING.md` e templates. Esses arquivos não foram encontrados nesta cópia do repositório; por isso, o fluxo é identificado como relatado no artigo, não como convenção verificável aqui.

**Priorização:** prioridade **Alta** para os fluxos centrais (cadastro, autenticação, catálogo, vagas, candidatura e contrato) e para os 3 requisitos não funcionais. Prioridade **Média** para o preenchimento de endereço por CEP (RF-004).

---

## :busts_in_silhouette: Equipe

| Integrante                                | Função no projeto                            | Papel no Scrum                         |
| ----------------------------------------- | -------------------------------------------- | -------------------------------------- |
| **Diego Davi de Oliveira Dias**             | Analista de Requisitos                       | Product Owner                          |
| **Gabriel Elias Moreira da Silva Araujo** | Gerente de Projeto e Desenvolvedor Front-End | Scrum Master e Time de Desenvolvimento |
| **Gustavo Gonçalves de Souza**            | Designer UI/UX                               | Time de Desenvolvimento                |
| **Lucas Menegaz**                        | Especialista em Qualidade (QA)               | Time de Desenvolvimento                |

---

## :world_map: Roadmap

**Concluído**

- [x] Protótipo com HTML, CSS e JavaScript
- [x] Catálogo de serviços e listagem de profissionais
- [x] Integração com ViaCEP
- [x] Back-end em Node.js + Express
- [x] Banco PostgreSQL na Neon com cadastros salvos no banco
- [x] Modelo ER do banco de dados
- [x] Cadastro de profissionais e empresas
- [x] Autenticação com bcrypt e JWT
- [x] CRUD de perfis e filtros paginados de profissionais
- [x] Publicação de vagas, candidatura e atualização de status
- [x] Painéis de empresa, profissional e administração
- [x] Sessão do frontend com token JWT no localStorage
- [ ] Fluxo de ofertas diretas e contratos (ainda sem endpoints)
- [x] Avaliação de usabilidade (SUS: 73,97)
- [x] Revisão do backlog (RF-006 e RF-008 v1.1)

**Próximas etapas**

- [ ] Completar autorização por proprietário nas rotas existentes de perfil
- [ ] Módulo de contratos
- [ ] Autenticação segura completa: HTTPS e proteção contra XSS/CSRF
- [ ] Padronizar os elementos visuais entre as telas (corrigir a inconsistência de navegação apontada no SUS)
- [ ] Validar geração e assinatura do contrato eletrônico em ambiente real (RF-009 e RF-010)
- [ ] Sistema de avaliação de profissionais (1 a 5 estrelas e comentário)
- [ ] Filtros avançados por categoria, localização e disponibilidade
- [ ] Configurar scripts de teste/cobertura e integrar o relatório ao CI e ao SonarQube
- [ ] Sincronizar com este checkout as migrations, endpoints e documentação de branches/PRs relatados no artigo, após validar as entregas
- [ ] Confirmar Quality Gate, chaves do SonarQube e base de teste no Neon
- [ ] Confirmar o ambiente e o resultado do deploy no Azure
- [ ] Registrar responsável, data de abertura e data de resolução dos impedimentos
- [ ] Definir modelo de receita para o produto
- [ ] Testes de usabilidade menores a cada Sprint
- [ ] Migração completa dos fluxos simulados do frontend para a API

---

## :page_facing_up: Documentação acadêmica

Este projeto foi desenvolvido como trabalho acadêmico interdisciplinar no curso de **Sistemas de Informação** do [UNIFOA](https://www.unifoa.edu.br/), em Volta Redonda/RJ.

| Etapa      | Disciplina                                                    | Documento                                                   |
| ---------- | ------------------------------------------------------------- | ----------------------------------------------------------- |
| 3º período | Programação para Todos                                        | Documentação original do protótipo (Design Thinking)        |
| 4º período | Gerenciamento Ágil de Sistemas (Prof. Leonardo Dias da Silva) | **A Identificação e o Tratamento de Impedimentos no Desenvolvimento de Aplicações Web com Scrum: um Estudo de Caso na Plataforma FastWork** |

**Ano:** 2026

O artigo combina a experiência do projeto com conceitos de **Scrum**, diferença entre impedimentos e riscos, **System Usability Scale (SUS)** e análise estática/Quality Gate. Seu referencial cita o Scrum Guide, PMBOK, estudos sobre SUS, OWASP Top 10, SonarQube e Subresource Integrity (SRI). Os dados complementam a documentação do projeto; quando uma entrega não aparece nesta cópia, ela permanece identificada como relato do artigo, não como comportamento verificado.

---

## :incoming_envelope: Contato

- :globe_with_meridians: Site: [diegooliveiraz.github.io/FastWork.github.io](https://fast-workprojects.onrender.com)
- :camera: Instagram: [@fast_work2025.1](https://www.instagram.com/fast_work2025.1/)
- :briefcase: GitHub do dev: [github.com/DiegoOliveiraz](https://github.com/DiegoOliveiraz)

---

<div align="center">

© 2025–2026 FastWork · Desenvolvido em Volta Redonda, RJ :brazil:

</div>
