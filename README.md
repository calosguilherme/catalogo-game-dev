# Catálogo de jogos

Site com os jogos e o mod de Carlos Guilherme: vídeo, explicação, link para jogar e status de cada um.

No ar em https://calosguilherme.github.io/catalogo-game-dev/

## Como atualizar

- Textos, links e situação de cada jogo ficam em `jogos.js`. A lista começa pela data de atualização, e quem visita pode trocar para ordem de nome.
- Cada jogo usa três arquivos com o mesmo nome do `id`: a capa `midia/capas/id.jpg` (600 x 800), o vídeo sem som `midia/id.mp4` e a imagem dele `midia/id.jpg`.
- A data de cada jogo é a do último envio ao repositório dele no GitHub, escrito em `repo`. A rotina `.github/workflows/datas.yml` confere todo dia e grava em `datas.js`. Jogo sem `repo` usa a data escrita em `atualizado`.
- Os repositórios privados precisam da chave `CHAVE_JOGOS` em Settings > Secrets and variables > Actions: uma chave do tipo fine-grained, só com a permissão Metadata (leitura). Se ela vencer, as datas param onde estavam e a rotina aparece com erro.
- Para atualizar as datas na hora: aba Actions > Datas dos jogos > Run workflow.
- Para ver no computador, abra o `index.html` no navegador. Não precisa instalar nada.
- O site sai da branch `main`: a cada push nela, o GitHub Pages atualiza sozinho.
