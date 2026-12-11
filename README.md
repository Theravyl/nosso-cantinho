# Nosso Cantinho ♡

Site estático de casal feito com HTML, CSS e JavaScript. Funciona no GitHub Pages.

## Publicar no GitHub Pages

1. Crie um repositório no GitHub, por exemplo `nosso-cantinho`.
2. Envie `index.html`, `style.css` e `script.js` para a raiz do repositório.
3. Abra **Settings → Pages**.
4. Em **Build and deployment**, escolha **Deploy from a branch**.
5. Selecione a branch `main` e a pasta `/ (root)`, depois clique em **Save**.
6. Aguarde a publicação. O endereço ficará parecido com `https://SEU-USUARIO.github.io/nosso-cantinho/`.

## Personalizar

- **Data do contador:** abra o site e escolha a data no campo “Data especial”.
- **Playlist:** cole o link de uma playlist ou música do Spotify/YouTube.
- **Fotos e nomes:** no `index.html`, substitua o bloco `photo-placeholder` por uma imagem, ou personalize os textos.
- **Cores e fontes:** edite as variáveis no começo de `style.css`.

## Importante sobre os dados

Cartinhas, recadinhos, data e playlist usam `localStorage`. Isso significa que ficam salvos somente no navegador e dispositivo em que foram criados. Não são enviados ao GitHub e não aparecem automaticamente no computador da outra pessoa. Para um mural realmente compartilhado entre vocês, será necessário integrar um serviço de banco de dados/autenticação (por exemplo, Supabase ou Firebase).

Não coloque informações sensíveis ou íntimas no site público. Um repositório público e o endereço do GitHub Pages podem ser acessados por qualquer pessoa que tenha o link.
