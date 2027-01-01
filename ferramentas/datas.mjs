// Pergunta ao GitHub quando cada jogo recebeu o último envio e grava em datas.js.
// Jogo que não responde fica com a última data conhecida, e a rotina termina com erro para o GitHub avisar.
import { readFileSync, writeFileSync } from 'node:fs'
import vm from 'node:vm'

const API = process.env.API || 'https://api.github.com', chave = process.env.CHAVE_JOGOS
const le = (arquivo, nome) => { try { return vm.runInNewContext(readFileSync(arquivo, 'utf8') + `;${nome}`) } catch (e) { if (e.code === 'ENOENT') return {}; throw e } }
const jogos = le('jogos.js', 'JOGOS').filter(j => j.repo), antes = le('datas.js', 'DATAS'), datas = {}
const brasilia = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Sao_Paulo', year: 'numeric', month: '2-digit', day: '2-digit' })
let falhas = 0

for (const { id, repo } of jogos) {
  if (antes[id]) datas[id] = antes[id]
  try {
    const r = await fetch(`${API}/repos/calosguilherme/${repo}`, {
      headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'catalogo', ...(chave && { Authorization: `Bearer ${chave}` }) },
      signal: AbortSignal.timeout(15000),
    })
    if (!r.ok) {
      if (!chave && r.status === 404) { console.log(`${id}: privado, esperando a chave`); continue }
      throw new Error(`resposta ${r.status}`)
    }
    const data = new Date((await r.json()).pushed_at)
    if (!(data > 0)) throw new Error('veio sem data')
    datas[id] = brasilia.format(data)
    console.log(`${id}: ${datas[id]}`)
  } catch (e) { falhas++; console.log(`::error::${id}: não consegui ler a data (${e.message})`) }
}

writeFileSync('datas.js', `// Feito pela rotina diária (.github/workflows/datas.yml). Não edite à mão.\nconst DATAS = ${JSON.stringify(datas, null, 2)}\n`)
if (falhas) process.exitCode = 1
