// Entrega o texto das cartinhas só depois da hora marcada.
// O texto fica na variável de ambiente CARTAS da Vercel (array JSON de strings),
// nunca no repositório nem no index.html, então não dá pra ler antes pelo código-fonte.
// As fotos ficam no repositório, mas cifradas; a chave (CARTAS_CHAVE) também só sai daqui depois da hora.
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
  // chave AES-GCM (base64) que decifra as fotos em img/lembranca-N.bin
  return res.status(200).json({ cartas, chave: process.env.CARTAS_CHAVE || null });
};
