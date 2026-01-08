function listaConNumeros(titulo, lista) {
  let texto = `📌 *${titulo}*\n\n`;
  lista.forEach((item, i) => {
    texto += `${i + 1}. ${item}\n`;
  });
  return texto;
}

module.exports = { listaConNumeros };
