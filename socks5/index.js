const { SocksProxyAgent } = require("socks-proxy-agent"); // npm install socks-proxy-agent axios
const axios = require("axios");

const agent = new SocksProxyAgent(
  // socks5h: DNS resolvido no Proxy Móvel (rede da operadora), não aqui.
  "socks5h://SEU_USUARIO:SUA_SENHA@SEU_HOST:12345"
);

async function requestWithRetry(url, tries = 2) {
  // O IP do Proxy Móvel roda automaticamente a cada ~5 min (até 10s de
  // interrupção durante a troca) — uma nova tentativa evita erro só por
  // causa disso.
  for (let attempt = 0; attempt < tries; attempt++) {
    try {
      return await axios.get(url, { httpsAgent: agent, timeout: 10000 });
    } catch (err) {
      if (attempt === tries - 1) throw err;
      await new Promise((r) => setTimeout(r, 2000));
    }
  }
}

requestWithRetry("https://api.ipify.org?format=json")
  .then((res) => console.log(res.data))
  .catch((err) => console.error("Falha ao conectar:", err.message));
