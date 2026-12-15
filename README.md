# Gestão de Máquinas e Robôs de Solda — versão compartilhada

Aplicativo HTML para apontamento de produção de robôs/máquinas de solda,
com sincronização via Google Sheets + Apps Script. O líder e os colaboradores
usam o mesmo link; cada apontamento salvo vai para a planilha central e o
painel do líder lê dessa planilha.

## Arquivos

- `index.html` — aplicativo completo, mobile-first. Vai para o GitHub Pages.
- `manifest.webmanifest`, `sw.js`, `icon-192.png`, `icon-512.png` e
  `apple-touch-icon.png` — permitem instalar o aplicativo com ícone próprio
  na tela inicial/área de trabalho e abrir a tela sem internet. Também vão
  para o GitHub Pages, junto do `index.html`.
- `apps-script/Code.gs` — backend. Vai colado no Apps Script vinculado à
  planilha. **Não** vai para o GitHub.
- `README.md` — este passo a passo.

## Segurança — leia antes

- O repositório e a página no GitHub Pages ficam **públicos** para quem tiver
  o link. Por isso:
  - Nenhum PIN, senha ou token fica no `index.html` nem no GitHub.
  - O PIN da equipe fica só no `Code.gs` (no Apps Script) e é digitado no
    aplicativo em cada aparelho.
  - Comece com **dados fictícios de teste** e só use dados reais de produção
    depois da aprovação do uso compartilhado.
- **Não compartilhe a planilha publicamente** (nada de “qualquer pessoa com o
  link”). A planilha fica só na conta do dono; o aplicativo acessa pelo
  Apps Script.
- Compartilhe o link do aplicativo e o PIN só com o líder e os colaboradores
  que vão usar. Se o PIN vazar, troque no `Code.gs` e reimplante (passo 3).

## Passo 1 — Criar a planilha central

1. No Google Drive, crie uma planilha nova, por exemplo
   **“Gestão Robôs Solda — dados”**.
2. Não precisa criar abas na mão: na primeira chamada o script cria as abas
   `Apontamentos` e `Maquinas` com os cabeçalhos abaixo.

### Aba `Apontamentos`

`id, data, hora, extra, maquinaId, maquina, operador, peca, meta,
produzidas, retrabalho, refugo, paradaMin, paradaMotivo, obs, modo,
nome1, nome2, codigo1, codigo2, pecasPorCiclo, ciclos1, ciclos2,
pecas1, pecas2, totalCiclos, atualizadoEm`

### Aba `Maquinas`

`id, nome, tipo, ativo, atualizadoEm`

## Passo 2 — Colar o backend no Apps Script

1. Com a planilha aberta: menu **Extensões → Apps Script**.
2. Apague o conteúdo padrão e cole todo o conteúdo de `apps-script/Code.gs`.
3. Na primeira linha de configuração, troque o PIN:

   ```js
   const PIN_EQUIPE = "TROQUE-ESTE-PIN"; // coloque o PIN da equipe
   ```

4. Salve (ícone de disquete ou Ctrl+S).

## Passo 3 — Implantar como aplicativo da Web

1. No Apps Script: **Implantar → Nova implantação**.
2. Tipo: **Aplicativo da Web**.
3. Configurações:
   - **Executar como:** Eu (sua conta).
   - **Quem pode acessar:** Qualquer pessoa.
     (É o PIN que protege leitura/escrita; sem PIN o script recusa.)
4. Clique em **Implantar** e autorize o acesso quando o Google pedir
   (é a sua conta autorizando o seu script a usar a sua planilha).
5. Copie a **URL do aplicativo da Web** (termina em `/exec`).
   É essa URL que vai na aba **Config** do aplicativo, em cada aparelho.

> Ao alterar o `Code.gs` depois (ex.: trocar o PIN), use
> **Implantar → Gerenciar implantações → editar → Nova versão**, para a
> mesma URL passar a valer com o código novo.

## Passo 4 — Publicar o HTML no GitHub Pages

1. Crie um repositório novo no GitHub, por exemplo `gestao-robos-solda`.
2. Envie o `index.html`, o `manifest.webmanifest`, o `sw.js` e os ícones
   (`icon-192.png`, `icon-512.png`, `apple-touch-icon.png`) para a raiz do
   repositório (branch `main`). Não envie o `Code.gs` com o PIN.
3. No repositório: **Settings → Pages → Build and deployment**:
   - Source: **Deploy from a branch**
   - Branch: `main` / `/ (root)` → **Save**
4. Aguarde alguns minutos. O link fica no formato
   `https://SEU-USUARIO.github.io/gestao-robos-solda/`.

## Passo 5 — Configurar cada aparelho

1. Abra o link do GitHub Pages no celular/computador.
2. Aba **Config**: cole a URL do Apps Script, digite o PIN da equipe e o
   nome do operador. Toque em **Salvar e sincronizar**.
3. Use **Testar conexão** para confirmar “Conexão OK e PIN aceito”.
4. Aba **Máquinas**: cadastre a faixa de robôs (ex.: do Robô 1 até o Robô 5,
   tipo Motoman) e outras máquinas MIG / TIG automático, se houver.
5. Faça um apontamento de teste com dados fictícios e confira se aparece no
   painel em outro aparelho e na aba `Apontamentos` da planilha.

Sem URL configurada, o aplicativo funciona em **modo local/demo**
(dados só naquele aparelho, sem sincronizar) e mostra um aviso na tela.

## Instalar ícone na tela inicial / área de trabalho

- **Android (Chrome):** abra o link → menu **⋮** → **Adicionar à tela
  inicial** ou **Instalar app** → confirme. O ícone abre o aplicativo direto.
- **iPhone (Safari):** abra o link → botão **Compartilhar** → **Adicionar à
  Tela de Início**.
- **Computador (Chrome):** abra o link → ícone de instalar na barra de
  endereço, ou menu **⋮ → Salvar e compartilhar → Criar atalho** (marque
  “Abrir como janela” se quiser cara de aplicativo).

## Como funciona no dia a dia

- **Apontar:** data, operador, robô/máquina, faixa de hora (normal 6h–16h,
  última 15h–16h; hora extra após 16h), peça, meta, produzidas, retrabalho,
  refugo, parada com motivo e observação.
- **Calculadora simples:** soma, subtração, multiplicação, divisão, %,
  vírgula decimal; resultado vai direto para “Produzidas”.
- **Peças e ciclos:** Lado A/Lado B ou Porta 1/Porta 2, códigos editáveis
  (ex.: PFX107/PFX108), peças por ciclo por lado (1, 3, 8 ou outro;
  8+8=16), botões +1/−1 ciclo, ou informe o total e ele divide entre os
  lados (100 = 50 + 50). Os ciclos ficam gravados e aparecem no histórico,
  no painel e no relatório.
- **Painel do líder:** totais do dia, peças boas, retrabalho, refugo,
  paradas, hora extra, alertas, produção por hora, paradas por motivo e
  status das máquinas. Botão **Atualizar / sincronizar** busca os dados
  mais recentes da planilha.
- **Relatório:** período (dia, 7 dias, 30 dias ou personalizado), máquina,
  resumo ou detalhado, prévia, compartilhar/copiar texto para WhatsApp e
  CSV para baixar/compartilhar.
- **Histórico:** editar e excluir apontamentos.

## Ações da API (Apps Script)

Todas via `POST` JSON com `pin`, `Content-Type: text/plain` (evita
preflight de CORS no Apps Script):

- `ping` — testa conexão e PIN.
- `listarApontamentos` — aceita `de`/`ate` opcionais (AAAA-MM-DD).
- `salvarApontamento` — cria ou atualiza pelo `id`.
- `excluirApontamento` — exclui pelo `id`.
- `listarMaquinas`, `salvarMaquina`, `cadastrarFaixaRobos`.

## Problemas comuns

- **“PIN incorreto”:** confira o PIN digitado no aparelho e o `PIN_EQUIPE`
  no `Code.gs`; depois de trocar, reimplante nova versão.
- **Não sincroniza:** confira se a URL termina em `/exec`, se a implantação
  está como “Qualquer pessoa” e se há internet no aparelho.
- **Alterei o HTML e não mudou:** o GitHub Pages pode levar minutos;
  feche e abra o aplicativo ou recarregue a página.
