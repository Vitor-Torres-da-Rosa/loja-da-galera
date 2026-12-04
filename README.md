# Loja da Galera

Uma loja de apps simples, tipo Play Store, com os aplicativos feitos por mim e pelos meus amigos.
Site estático: funciona no GitHub Pages, sem servidor.

## Colocar no ar (GitHub Pages)

1. Crie um repositório no GitHub (ex.: `loja-da-galera`) e envie `index.html` e `apps.json`.
2. No repositório: **Settings → Pages → Build and deployment → Source: Deploy from a branch**, branch `main`, pasta `/ (root)`. Salve.
3. Em 1–2 minutos o site fica em `https://SEU-USUARIO.github.io/loja-da-galera/`.

## Apps automáticos do GitHub

A loja lê sozinha os repositórios públicos das contas listadas em `github.json`
(a conta dona do site entra sempre). Cada repositório vira um app:

- **Acessar**: usa o campo *Website* do repositório; se não tiver, o GitHub Pages dele; se não tiver, a página do repositório.
- **Baixar**: aparece quando a última *Release* tem um arquivo `.apk`, `.exe`, `.zip` etc. e o repositório não tem site.
- **Categoria**: vem dos *topics* do repositório (`game`, `jogo`, `social`, `music`, `education`, `tool`).
- Forks, arquivados e o próprio repositório da loja ficam de fora.

Para incluir um amigo, acrescente o usuário dele em `github.json`:

```json
["Vitor-Torres-da-Rosa", "usuario-do-amigo"]
```

## Adicionar um app manualmente

Edite `apps.json` (pelo próprio GitHub, no lápis) e acrescente um item:

```json
{
  "name": "Nome do app",
  "dev": "Quem fez",
  "cat": "Jogos",
  "desc": "O que o app faz.",
  "kind": "web",
  "url": "https://...",
  "color": "#1d5bd8"
}
```

- `kind`: `"web"` mostra o botão **Acessar**; `"dl"` mostra **Baixar** (link de APK, instalador, Drive, GitHub Releases, Play Store…).
- `cat`: Jogos, Utilidades, Produtividade, Social, Educação, Música ou Outros.
- O primeiro item da lista aparece em destaque no topo.

Amigos sem acesso ao repositório também podem editar: o GitHub cria um pull request e você aprova.
Para que eles editem direto, adicione-os em **Settings → Collaborators**.

Dica: o APK também pode ficar no próprio repositório (pasta `apps/`), e o `url` aponta para
`https://SEU-USUARIO.github.io/loja-da-galera/apps/meu-app.apk`.
