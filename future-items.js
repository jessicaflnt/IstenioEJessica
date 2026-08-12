// =========================================================================================
// API — Sugestões futuras (Ep. 05 "Cenas que ainda quero viver")
// -----------------------------------------------------------------------------------------
// Essa função roda automaticamente no Vercel (não precisa mexer aqui).
// Ela guarda, num banco de dados chamado Vercel KV, as sugestões que o Istenio
// adicionar pelo site — assim vocês dois veem as mesmas sugestões em qualquer aparelho.
//
// COMO ATIVAR (depois de subir o projeto no Vercel):
//   1) No painel do projeto no Vercel, vá na aba "Storage".
//   2) Clique em "Create Database" → escolha "KV".
//   3) Conecte esse banco de dados ao seu projeto (o Vercel faz isso com poucos cliques).
//   4) Publique/republique o site (redeploy). Pronto — não precisa mudar nada de código.
//
// Enquanto o KV não estiver conectado, essa função simplesmente não consegue salvar,
// e o site continua funcionando normalmente só com os itens fixos do script.js.
// =========================================================================================

const { kv } = require('@vercel/kv');

const CHAVE = 'future_items';
const CATEGORIAS_VALIDAS = ['lugares', 'coisas', 'pequenas'];

module.exports = async (req, res) => {
  try {
    if (req.method === 'GET') {
      const items = (await kv.get(CHAVE)) || [];
      return res.status(200).json(items);
    }

    if (req.method === 'POST') {
      const { categoria, nome } = req.body || {};

      if (!nome || typeof nome !== 'string' || !nome.trim()) {
        return res.status(400).json({ error: 'Faltou o texto da sugestão.' });
      }
      if (!CATEGORIAS_VALIDAS.includes(categoria)) {
        return res.status(400).json({ error: 'Categoria inválida.' });
      }

      const items = (await kv.get(CHAVE)) || [];
      items.push({
        categoria,
        nome: nome.trim().slice(0, 80),
        criadoEm: new Date().toISOString(),
      });
      await kv.set(CHAVE, items);

      return res.status(200).json(items);
    }

    res.setHeader('Allow', ['GET', 'POST']);
    return res.status(405).json({ error: 'Método não permitido.' });
  } catch (err) {
    console.error('Erro em /api/future-items:', err);
    return res.status(500).json({ error: 'Erro no servidor. Verifique se o Vercel KV está conectado ao projeto.' });
  }
};
