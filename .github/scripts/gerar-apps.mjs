// Gera github-apps.json com os repositórios públicos das contas em github.json.
import { readFileSync, writeFileSync } from 'node:fs';

const TOKEN = process.env.GH_TOKEN;
const SELF = (process.env.GITHUB_REPOSITORY || '').toLowerCase();
const H = { Accept: 'application/vnd.github+json', ...(TOKEN ? { Authorization: `Bearer ${TOKEN}` } : {}) };
const DL = /\.(apk|aab|exe|msi|dmg|pkg|appimage|deb|zip|ipa)$/i;
const ICONS = ['icon-192.png', 'icon-512.png', 'icon.png', 'icon.svg', 'logo.png', 'logo.svg', 'favicon.png', 'apple-touch-icon.png'];
const TOPIC = { Jogos: ['game', 'games', 'jogo', 'jogos'], Social: ['social', 'chat'], 'Educação': ['education', 'educacao', 'estudo'], 'Música': ['music', 'musica'], Utilidades: ['tool', 'tools', 'utility', 'util'], 'Produtividade': ['finance', 'financas', 'productivity', 'produtividade'] };

const get = async (url) => { const r = await fetch(url, { headers: H }); return r.ok ? r.json() : null; };

let users = [];
try { users = JSON.parse(readFileSync('github.json', 'utf8')); } catch {}
const owner = SELF.split('/')[0];
users = [...new Set([owner, ...users].filter(u => typeof u === 'string' && /^[a-z0-9-]{1,39}$/i.test(u)).map(u => u.toLowerCase()))];

const apps = [];
for (const user of users) {
  const repos = (await get(`https://api.github.com/users/${user}/repos?per_page=100&sort=pushed`)) || [];
  for (const r of repos) {
    if (r.fork || r.archived || r.private) continue;
    if (r.full_name.toLowerCase() === SELF || /\.github\.io$/i.test(r.name)) continue;
    let url = /^https:\/\//i.test(r.homepage || '') ? r.homepage : r.has_pages ? `https://${r.owner.login.toLowerCase()}.github.io/${r.name}/` : '';
    let kind = 'web';
    if (!url) {
      const rel = await get(`https://api.github.com/repos/${r.full_name}/releases/latest`);
      const asset = rel?.assets?.find(a => DL.test(a.name));
      if (asset) { url = asset.browser_download_url; kind = 'dl'; }
    }
    if (!url) url = r.html_url;
    let icon = '';
    const files = (await get(`https://api.github.com/repos/${r.full_name}/contents/`)) || [];
    const names = new Set(Array.isArray(files) ? files.map(f => f.name) : []);
    const found = ICONS.find(n => names.has(n));
    if (found) icon = r.has_pages ? `https://${r.owner.login.toLowerCase()}.github.io/${r.name}/${found}` : `https://raw.githubusercontent.com/${r.full_name}/${r.default_branch}/${found}`;
    const t = r.topics || [];
    const cat = Object.keys(TOPIC).find(k => TOPIC[k].some(x => t.includes(x))) || 'Outros';
    apps.push({ name: r.name.replace(/[-_]+/g, ' '), dev: r.owner.login, cat, desc: r.description || 'Projeto no GitHub.', kind, url, icon, gh: true, t: Date.parse(r.pushed_at) || 0, id: r.id });
  }
}
apps.sort((a, b) => b.t - a.t);
writeFileSync('github-apps.json', JSON.stringify(apps, null, 1) + '\n');
console.log(`${apps.length} apps de ${users.length} conta(s):`, apps.map(a => a.name).join(', '));
