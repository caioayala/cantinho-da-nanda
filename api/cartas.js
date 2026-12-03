// Entrega o texto das cartinhas só depois da hora marcada.
// O texto fica na variável de ambiente CARTAS da Vercel (array JSON de strings),
// nunca no repositório nem no index.html, então não dá pra ler antes pelo código-fonte.
// A data precisa ser a mesma do FIM no index.html.
const FIM = Date.parse('2026-12-03T16:00:00-03:00');

module.exports = (req, res) => {
  res.setHeader('Cache-Control', 'no-store');

  const falta = FIM - Date.now();
  if (falta > 0) {
    return res.status(403).json({ trancado: true, falta });
  }

  let cartas;
  try {
    cartas = JSON.parse(process.env.CARTAS || '[]');
  } catch {
    cartas = [];
  }
  return res.status(200).json({ cartas });
};
