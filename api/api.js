// Node 18+ (fetch nativo)
const BASE = "https://proxys.app/api/public";
const API_TOKEN = "SEU_TOKEN_DE_API"; // Meu painel -> APIs
const ROTATE_TOKEN = "SEU_TOKEN_DE_ROTACAO"; // Meu painel -> APIs

(async () => {
  console.log(await (await fetch(`${BASE}/proxy-status/${API_TOKEN}`)).json());
  console.log(await (await fetch(`${BASE}/rotate/${ROTATE_TOKEN}`)).json());
  console.log(await (await fetch(`${BASE}/current-ip/${API_TOKEN}`)).json());
})();
