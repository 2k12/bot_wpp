const { Client, LocalAuth } = require("whatsapp-web.js");
const qrcode = require("qrcode-terminal");

const documentos = require("./data/documentos.json");
const flujos = require("./data/flujos.json");
const normativas = require("./data/normativas.json");
const { listaConNumeros } = require("./utils/responder");

const client = new Client({
  authStrategy: new LocalAuth(),
  puppeteer: { headless: true },
});

client.on("qr", (qr) => {
  qrcode.generate(qr, { small: true });
});

client.on("ready", () => {
  console.log("✅ ProcBot activo");
});

client.on("message", (message) => {
  const msg = message.body.toLowerCase().trim();

  // MENÚ
  if (msg === "menu") {
    message.reply(
      "📋 *ProcBot*\n\n" +
        "Comandos:\n" +
        "• documentos <proceso>\n" +
        "• flujo <proceso>\n" +
        "• normativa <tema>"
    );
    return;
  }

  if (msg.startsWith("documentos ")) {
    const key = msg.replace("documentos ", "");
    if (documentos[key]) {
      message.reply(
        listaConNumeros(documentos[key].titulo, documentos[key].items)
      );
    } else {
      message.reply("❌ Proceso no encontrado. Escribe *menu*");
    }
    return;
  }

  if (msg.startsWith("flujo ")) {
    const key = msg.replace("flujo ", "");
    if (flujos[key]) {
      message.reply(listaConNumeros(flujos[key].titulo, flujos[key].pasos));
    } else {
      message.reply("❌ Flujo no encontrado. Escribe *menu*");
    }
    return;
  }

  if (msg.startsWith("normativa ")) {
    const key = msg.replace("normativa ", "");
    if (normativas[key]) {
      message.reply(`📜 *Normativa*\n\n${normativas[key]}`);
    } else {
      message.reply("❌ Normativa no encontrada. Escribe *menu*");
    }
    return;
  }

  message.reply("❌ Comando no válido. Escribe *menu*");
});

client.initialize();
