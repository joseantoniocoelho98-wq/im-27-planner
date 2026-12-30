# Im-27 — Planner pessoal (web app)

Versão do planner feita para usar fora do Claude: é um site estático
(HTML/CSS/JS, sem servidor e sem conta). Depois de publicado em qualquer
hospedagem, abre por um link, pode ser instalado na tela inicial do celular
e funciona offline.

## Como os dados funcionam

- Tudo o que ela preenche fica salvo **no próprio aparelho**
  (armazenamento do navegador), automaticamente.
- Não há login, nuvem nem sincronização entre aparelhos.
- Para levar os dados a outro celular/computador, ou como cópia de
  segurança: **Configurações → Dados → Exportar dados** gera um arquivo
  `.json`; no outro aparelho, **Configurações → Dados → Importar backup**.
- Limpar os dados do navegador apaga o planner daquele aparelho — por isso
  vale exportar um backup de vez em quando.
- Fotos do vision board também ficam no aparelho e entram no backup;
  muitas fotos grandes podem encher o espaço do navegador.

## Trazer os dados que já estão no Claude

1. No planner dentro do Claude: **Configurações → Dados → Exportar dados**
   (baixa um arquivo `im27-backup-AAAA-MM-DD.json`; se aparecer um texto
   para copiar, cole num arquivo com esse nome).
2. No web app publicado: **Configurações → Dados → Importar backup** e
   escolha esse arquivo. Isso substitui os dados atuais do web app.

## Publicar (escolher uma opção, todas gratuitas)

### GitHub Pages (recomendado: link permanente, instalável, offline)

1. Criar um repositório público novo, ex.: `im-27-planner`.
2. Enviar todos os arquivos desta pasta para a raiz do repositório.
3. No repositório: **Settings → Pages → Branch: main / (root) → Save**.
4. Em 1–2 minutos o link fica no formato
   `https://USUARIO.github.io/im-27-planner/`.

O código fica público, mas nenhum dado pessoal vai junto: o planner começa
vazio e os dados dela nunca saem do aparelho dela.

### Netlify Drop (mais rápido, sem conta para testar)

Arrastar esta pasta em https://app.netlify.com/drop gera um link na hora.
Para o link ser permanente e editável depois, criar conta gratuita e
reivindicar o site.

## Instalar no celular

- **Android (Chrome):** abrir o link → menu ⋮ → **Instalar aplicativo**
  (ou "Adicionar à tela inicial").
- **iPhone (Safari):** abrir o link → botão Compartilhar →
  **Adicionar à Tela de Início**.

Depois de instalado e aberto uma vez com internet, funciona offline.

## Arquivos

- `index.html` — página principal
- `core.js`, `pages.js`, `depts.js`, `bible.js` — o aplicativo
- `style.css` — visual (seis paletas)
- `manifest.json` + `icon.png` — instalação como aplicativo
- `sw.js` — funcionamento offline (ao publicar uma versão nova dos
  arquivos, aumente o número em `CACHE` dentro dele)

