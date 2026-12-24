# ⚖️ SK Jurídico 1.7.6 — conserto de 18/12 (J)

## O que foi consertado
- **🧩 Plano B (a "recepção" dentro do app):** quando não tem servidor (APK, PWA, abrir pelo index, Servir), a IA agora usa **qualquer chave** que você salvou: Gemini, OpenRouter, Groq ou a Chave Própria. Antes era só Gemini.
- As chaves de **Groq/OpenRouter salvas em Configurações** agora ficam guardadas no aparelho (antes davam erro sem servidor), e a tela Configurações mostra ✓ quando tem chave.
- **Ler PDF e Word** (botão Arquivo), **baixar Word** (.docx com margens ABNT), **buscar jurisprudência no DataJud** e **ler site** agora funcionam sem servidor (o arquivo `client/public/sk-porteiro.js` faz isso no aparelho).
- A página do **🦙 Ollama** também usa o plano B (não dá mais "HTTP 501").
- Templates: um modelo sem texto não derruba mais a tela.
- Tirei a pasta `_sobras-do-replit` (lixo do Replit).
- **Servidor sem banco (Termux / PC sem Neon):** 📅 Prazos e alertas não dão mais erro 500 — ficam guardados no próprio jurídico. Assinaturas e Drive mostram lista vazia em vez de erro.
- **(D) Montagem no GitHub:** o arquivo `robo-djen.tsx` não tinha subido porque um exemplo de chave dentro dele parecia uma chave de verdade (o enviador bloqueia "segredos"). Troquei esses exemplos (e os exemplos de endereço de banco com usuário e senha) por textos que não parecem segredo. Nenhuma chave de verdade existe no projeto.
- **🧰 Kits atualizados** (Ferramentas): ⚖️ Mini Jurídico 18/12-AQ, 🐞 Caça-Bug 2.35 e 💬 Meu Chat 08/12-D — todos com o AI Studio 18/12-U.

- **(E) Se a montagem der erro:** em Artifacts aparece **ERRO-PARA-O-CLAUDE** — é só baixar e mandar esse arquivo (não precisa copiar registro).

- **(G) Chave do Gemini nova (começa com AQ.):** agora é reconhecida. E a chave salva no campo do Gemini vale sempre como Gemini, comece com o que começar.

- **(H) Telas que nunca abriram:** 🧮 Auditoria e ⚖️ Comparador apontavam para arquivos que não existiam. Agora a Auditoria abre a Calculadora da Sentença e o Comparador abre o Comparador de Versões. Voltaram para 🧰 Ferramentas: 🧪 Laboratório HTML, 📎 Juntador, 🗂 Organizador e 📚 Colecionador.

- **(I) 🐘 Banco Neon SEM servidor:** na versão index / APK / Netlify, vá em Configurações → Banco DB, cole o endereço do Neon e toque em Testar. Daí em diante ementas, histórico, modelos, prazos etc. vão para o Neon (uma tabela fixa para cada coisa: sk_ementas, sk_ai_history…) e aparecem em qualquer aparelho. O endereço fica SÓ no aparelho. As chaves das IAs continuam só no aparelho. Para desligar: cole a palavra desligar e toque em Testar.

- **(J) Perto de onde se faz a petição:** botões 🔎 **Extrator** (Extrator Jurídico: tira do processo as partes, datas e valores) e 🧮 **Calculadora** na barra de cima, ao lado de Meu Chat e Ferramentas. Em 🧰 Ferramentas também entrou o 🌐 Extrator de Sites.

## Como montar (o GitHub faz tudo — o celular não precisa aguentar nada)
1. Mande esta pasta para um repositório **privado** no GitHub (pelo Caça-Bug / Mini SK: ☁️ GitHub → enviar). **Não mande o arquivo .env.**
2. GitHub → **Actions** → **"Montar o SK Jurídico"** → **Run workflow**.
3. Quando ficar verde ✔, em **Artifacts**:
   - **Juridico-abre-pelo-index** → o index.html que abre sozinho (celular, Netlify, PWA);
   - **Juridico-APK** → o app Android.
4. No app: **Configurações → Chaves IA** → cole a chave do Gemini (grátis em aistudio.google.com) ou OpenRouter/Groq → Salvar.

## 19/12-A — terminal do PC e Laboratório dentro
- **No programa do PC (.exe)**: o jurídico agora liga sozinho o **💻 terminal do computador** e a **⇅ ponte de arquivos** (no lugar do Termux). As ferramentas de dentro (Mini Jurídico, Caça-Bug, Meu Chat, Laboratório) enxergam o terminal sem configurar nada. Projetos ficam em `C:\Mini-SK`.
- **🔬 Laboratório SK** dentro de Ferramentas: Laboratório 2, Caça-Bug, Montador Universal, Monta Projeto, Backup do PC, Faxina, Raio-X… com o botão **📥 Mandar** para entregar o projeto à ferramenta.
- **🧪 Testar IA** e **🌱 Meu Caminho** também em Ferramentas.
- Arquivos novos: `electron/preload.cjs`, `electron/terminal.cjs`, `electron/ponte.cjs`; peça nova no package.json: `ws`.
- Para gerar: mande a pasta para o repositório e rode **Actions → Montar o SK Jurídico** (sai o .exe, o APK e o index).

## 20/12-A — voz Francisco dentro do programa do PC
- O programa do PC liga sozinho a **🗣 voz Francisco** grátis (a mesma do AI Studio) em `http://127.0.0.1:7790`. Os apps de dentro (Chat Leve, Um por Um, AI Studio, Meu Chat) usam ela em ⚙️ → Voz → 🗣 Francisco.
- Arquivo novo: `electron/voz.cjs`; peça nova no package.json: `msedge-tts`. Precisa de internet.

## 20/12-B — "premium" travando no programa do PC
- Causa: o modo premium pede o modelo **Pro** do Gemini, e a chave **grátis** não tem cota para o Pro (erro 429 / "limit: 0"). No APK funcionava porque a recepção usa o modelo Flash.
- Conserto: `server/gemini-reserva.ts` agora, quando o modelo não tem cota nesta chave, tenta sozinho o próximo da lista (Flash). Lista em `shared/modelos-ia.ts` (+ `gemini-flash-latest`).
- APK: `capacitor.config.ts` (allowMixedContent) e `ferramentas/permissoes-android.cjs` (usesCleartextTraffic) liberados para o app falar com o **terminal** e a **voz Francisco** do próprio celular (127.0.0.1). O microfone já estava liberado.

## 20/12-C — 📏 Medidor e economia
- **Achado:** em TODO pedido para a IA, o jurídico mandava escondido as **últimas 200 respostas inteiras** ("HISTÓRICO COMPLETO DO ADVOGADO", campo `recentContext`). Isso gasta muito e pode travar.
- `client/public/medidor.js` (carregado no `client/index.html` depois do plano-b): botãozinho **📏** no canto mostra quantos tokens vão em cada pedido (seu texto, histórico, conversa, ementas, pedido fixo do servidor) e tem a chave **🧠 Memória**: Desligada (padrão), Últimas 3 resumidas, ou Tudo (como antes).

## 22/12-A — mais leve, sem repetidos
- **Uma cópia só** de cada: `ferramentas/cacabug` (antes eram 2), `ferramentas/ai-studio` (o novo 21/12-X; antes eram 2 velhas), `ferramentas/meu-chat` (o novo 19/12-A; antes eram 2 + 1 embutida). O Mini Jurídico e o Laboratório apontam para essas cópias.
- **Mini SK** (17/12-M) entrou em `ferramentas/mini-sk`.
- Em Ferramentas: 💬 Meu Chat (chat profissional), ⚡ AI Studio, 🧑‍💻 Mini SK, 🐞 Caça-Bug.

## 22/12-B e 22/12-C
- **22/12-B:** o programa do PC apaga o cache velho do site ao abrir (as ferramentas ficavam "pensando" com .js velho); `sw.js` com nome novo, não mexe em `/ferramentas/`; servidor: `/ferramentas/x/` abre o index da ferramenta e arquivo que falta dá 404.
- **22/12-C:** `ferramentas/um-por-um/` = SK Um por Um 22/12-J (modular, backup de tudo com chaves trancadas por senha). Saíram as cópias velhas `laboratorio-sk/ferramentas/um-por-um.html` e `mini-juridico/js/lib/ferr/um-por-um_html.js`. Novo: `ferramentas/colecionador-receitas.html` (o 📜 Colecionador de Receitas do Caça-Bug, direto na lista).

## 23/12-D
- 🐞 Caça-Bug 2.36 no lugar do 2.35 (Um por Um 22/12-J, Cesta de Ideias, Recorta e Monta, Juntar MDs, Gerador de Relatório; toda ferramenta que abre .zip recebe o projeto).
- Servidor: `/ferramentas` (a tela de ferramentas do jurídico) volta a abrir ao recarregar; só `/ferramentas/<arquivo>` é arquivo de ferramenta.
- GitHub (.exe): o teste não impede mais o .exe de sair; o Releases não trava o Artifacts; o registro **REGISTRO-PC-PARA-O-CLAUDE** sai sempre.
- Exemplos `postgresql://usuario:senha@` trocados por `USUARIO-E-SENHA` (o GitHub não confunde com senha de verdade).

## 24/12-E
- 503 (Gemini "ocupado"/UNAVAILABLE/overloaded): `server/gemini-reserva.ts` tenta o próximo modelo da lista, sem guardar a troca.
- 🗣 `/api/tts` = voz Francisco pelo `msedge-tts` (sem Python; funciona no .exe; precisa de internet). Python `edge_tts` só de reserva, com a pasta temporária do sistema (antes usava `/tmp`, que não existe no Windows). `msedge-tts` externo no `build-server.mjs`.
- 🧹 Botão **Filtrar** ao lado do DITAR na minuta; no Filtrador, **➡ Mandar para a minuta** devolve o texto filtrado para o campo (localStorage `sk_para_minuta`).
- Livre: o aviso "Gemini (Replit)" virou "Gemini das ⚙️ Configurações" (é essa chave que ele usa quando o Livre não tem chave própria).
- 🎤 `client/src/lib/ouvir.ts` + rota `POST /api/transcrever`: no programa do PC (Electron) e onde o reconhecimento do navegador falha, o microfone GRAVA e o servidor transcreve com a chave das Configurações (Groq Whisper grátis `gsk_…`; senão Gemini). Usado no DITAR do jurídico e no 🎙 VOZ do Livre.
- Livre: caixinhas de código claras (antes pretas com a letra sumindo).
- 🧠 `client/src/components/minhas-ias.tsx`: lista de chaves com o NOME que você der (localStorage `sk_minhas_ias`). No menu de modelo do jurídico aparecem pelo nome; escolher = usar como chave própria (custom_api_key/url/model). Ollama: chave `ollama`.
- 🎤 Livre: o microfone do campo de escrever também grava e transcreve no PC.

## 24/12-F
- 📥 **Mandar** na tela de cada ferramenta (`client/src/pages/ferramentas.tsx` → `FerramentaAberta`): igual o Laboratório — entrega QUALQUER arquivo (zip, PDF, docx…) à ferramenta aberta, pelo `__hub`/`__receber` dela, pelo campo de abrir arquivo, ou soltando na área de arrastar. Testado com Limpador, Extrator de Regras e Perito (PDF e .ts).

## 24/12-G — tudo atualizado num .exe só
- 🐞 `ferramentas/cacabug` = Caça-Bug 2.39 (com o 🔁 Um por Um 24/12-M e o 🧰 Kit dentro).
- 🔁 `ferramentas/um-por-um` = Um por Um 24/12-M.
- 🔬 Laboratório destravado: a trava "tela-firme" saiu de 39 arquivos das ferramentas (só ficou a linha `html,body{overscroll-behavior:none}`, que não trava) e o índice do Laboratório tem a "caixa" #rolo do Caça-Bug (a página não rola → nada para esticar).

## 24/12-H — a GUARDA do Caça-Bug em todas as ferramentas
- Em cada `.html` de `client/public/ferramentas` entrou o `<script id="tela-firme-guarda">` (o mesmo do Caça-Bug): se a tela não rolar 2 vezes seguidas, desliga a trava (`overscroll-behavior:auto!important`) e lembra neste aparelho (`localStorage tela-firme:desligada`). Era isso que fazia o Caça-Bug ser o único que rolava no celular do Maikon.

## 24/12-I — um lugar só
- 🐞 `ferramentas/cacabug` = Caça-Bug 2.40 (com as ferramentas boas do Laboratório dentro: Extrator de Regras, Montador Universal, Colecionador, Testar IA, Meu Caminho, Backup do PC, Colador; e o 🔁 Um por Um 24/12-M).
- O item "Laboratório SK" saiu da lista de Ferramentas (a pasta ficou, porque o Chat Leve, o Testador de APIs, o Testar IA e o Meu Caminho da lista moram nela).
- 24/12-J: o "Laboratório SK" voltou para a lista (destravado, com a guarda).
