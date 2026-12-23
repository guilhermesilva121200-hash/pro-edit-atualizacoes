# Pro Edit - G.E | atualizações

Daqui o painel Pro Edit (Premiere Pro) lê as versões novas. Uso pessoal, by Guilherme Erhardt.

- `versao.json`: a versão mais nova, o que mudou e qual pacote baixar.
- `pacotes/`: os arquivos do painel de cada versão. O motor, as músicas e os objetos vêm só no instalador.
- `publicar.js`: monta uma versão nova: `node publicar.js <pasta do painel> 1.2 "o que mudou"`. Depois é só commit e push na `main`.

Não apague nem renomeie este repositório: o endereço dele está dentro dos painéis já instalados.
