# Pro Edit - G.E

Painel para o Adobe Premiere Pro 2022 ou mais novo, by Guilherme Erhardt.

## [Baixar o Pro Edit](https://github.com/guilhermesilva121200-hash/pro-edit-atualizacoes/releases/latest)

Na página que abrir, clique no arquivo em **Assets**. Se for um zip, descompacte antes de instalar.

- **Windows 64 bits:** feche o Premiere e abra `Instalar Pro Edit - Windows.exe`. Se o Windows avisar que protegeu o computador, clique em "Mais informações" e "Executar assim mesmo".
- **Mac (macOS 12 ou mais novo):** descompacte `Pro Edit - Mac.zip` e abra `Instalar Pro Edit.command`. Se o Mac bloquear, vá em Ajustes do Sistema > Privacidade e Segurança > "Abrir Mesmo Assim".

Depois, no Premiere: Janela > Extensões > Pro Edit - G.E. O passo a passo completo está no `LEIA-ME.txt`.
As versões seguintes chegam por dentro do painel, sem baixar de novo.

## Como as atualizações funcionam

Daqui o painel Pro Edit (Premiere Pro) lê as versões novas. Uso pessoal, by Guilherme Erhardt.

- `versao.json`: a versão mais nova, o que mudou e qual pacote baixar.
- `pacotes/`: os arquivos do painel de cada versão. O motor, as músicas e os objetos vêm só no instalador.
- `publicar.js`: monta uma versão nova: `node publicar.js <pasta do painel> 1.2 "o que mudou"`. Depois é só commit e push na `main`.

Não apague nem renomeie este repositório: o endereço dele está dentro dos painéis já instalados.
