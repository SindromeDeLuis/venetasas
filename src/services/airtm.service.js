const PROXY_URL = "/.netlify/functions/airtm-p2p";

/**
 * Obtiene las tasas de AirTM
 * @returns {Promise<{usd:number, date:string}>}
 */
export async function getAirTMRates() {
  const response = await fetch(PROXY_URL);

  if (!response.ok) {
    throw new Error("Error proxy AirTM");
  }

  const data = await response.json();

  const key = Object.keys(data.data).find(k => k.toLowerCase() === "ves/usd");
  const usdcBuy = data.data[key]?.addValue;
  const usdcSell = data.data[key]?.withdrawValue;

  return {
    usdc: {
      buy: usdcBuy,
      sell: usdcSell
    },
    updatedAt: new Date().toISOString()
  };
}
