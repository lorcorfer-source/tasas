export default async function handler(req, res) {
  // CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method Not Allowed' });

  const SUMUP_API_KEY = process.env.SUMUP_API_KEY;
  const MERCHANT_CODE = "ME7RMQN3";

  if (!SUMUP_API_KEY) {
    return res.status(500).json({ error: 'API Key no configurada en variables de entorno' });
  }

  try {
    const checkoutRef = "FRAC-SOLER-" + Date.now();

    const checkoutRes = await fetch("https://api.sumup.com/v0.1/checkouts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${SUMUP_API_KEY}`
      },
      body: JSON.stringify({
        checkout_reference: checkoutRef,
        amount: 786.06,
        currency: "EUR",
        merchant_code: MERCHANT_CODE,
        description: "Fraccionamiento deuda SS - FRANCISCO SOLER VALLEZ - Pago inicial 40%"
      })
    });

    const checkout = await checkoutRes.json();

    if (!checkoutRes.ok) {
      throw new Error(checkout.message || "Error creando checkout en SumUp");
    }

    return res.status(200).json({
      checkoutId: checkout.id,
      checkoutRef
    });

  } catch (err) {
    console.error("Error SumUp:", err.message);
    return res.status(500).json({ error: err.message });
  }
}
