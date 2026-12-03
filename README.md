# um cantinho só seu

Página estática feita para a minha prima: um "computadorzinho" retrô (nanda.os) com janelas que abrem pelos ícones do desktop ou pelo menu iniciar.

- **vitrola.exe**: estante com 5 álbuns do One Direction; o disco sai da capa, encaixa na vitrola e toca pelo YouTube
- **cats.exe**: vídeo de gatos e uma chuva de gatos com erro de "gatos demais"
- **dwight.jpg**: o Dwight meditando
- **frases.txt**: frases de livros e poemas, com um rascunho que fica salvo no navegador
- **abraco.exe**: abraço sob demanda
- **correio**: cartinhas trancadas até o fim da contagem (03/12, 16h, horário de Brasília)
- janelas arrastáveis, janela principal com minimizar, tela cheia e fechar, sons gerados com a Web Audio API

A versão original (recuperada da Netlify) está na tag `v1`.

## Stack

- HTML, CSS e JavaScript puros, num único `index.html`
- Sem build, sem dependências
- Embeds: Spotify e YouTube (IFrame API)
- Ícones: Fluent Emoji, da Microsoft (MIT), via jsDelivr

## Rodar localmente

Sirva a pasta (o player do YouTube não funciona abrindo o arquivo direto):

```bash
python -m http.server 8000
```

Para ver as cartinhas abertas antes da hora, acesse `http://localhost:8000/?abrir` (só funciona em localhost; o texto real não aparece localmente).

## Cartinhas

O texto das cartas não fica no repositório. Ele está na variável de ambiente `CARTAS` do projeto na Vercel, um array JSON de strings na mesma ordem dos títulos em `index.html`. A função `api/cartas.js` só devolve esse texto depois da data marcada; antes disso responde 403. Cada carta tem o botão "lembre que vale a pena", que abre uma foto com uma animação própria. As fotos ficam em `img/lembranca-N.bin`, cifradas com AES-256-GCM (12 bytes de IV seguidos dos dados cifrados). A chave, em base64, está na variável `CARTAS_CHAVE` da Vercel e também só é entregue pela função depois da data; o navegador decifra com a Web Crypto API.

Um piano (`audio/piano.mp3`, "Nostalgia", de GTG, pela licença do Pixabay) começa na primeira carta aberta e repete até ela fechar a última das quatro. Ele abaixa sozinho enquanto a vitrola ou o vídeo dos gatos tocam.

A data aparece em dois lugares (`FIM` no `index.html` e em `api/cartas.js`) e precisa ser igual nos dois. Depois de mudar a variável na Vercel, é preciso fazer um novo deploy para a função ler o valor novo.

## Deploy

Hospedado na Vercel como site estático com uma função em `api/` (sem framework, sem build command). Todo push na `main` publica.
