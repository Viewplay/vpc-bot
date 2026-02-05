const express = require("express");
const bodyParser = require("body-parser");
const { v4: uuidv4 } = require("uuid");

const app = express();
const PORT = 3000;

app.use(bodyParser.json());

// 🧠 En mémoire : liste des commandes à surveiller
const orders = [];

const ADDRESS_MAP = {
  bitcoin: "bc1qw9yump7f5qhy89uzsr6nl690fwf8kepay69fxl",
  ethereum: "0x8C0E8221AC7f8a82CA74c7A50e599DA2381D336c",
  solana: "7QK1uo5gJx6H9S9Gx7o1JLJEQ2cN5yRpzLHuUua6s89p",
  "usd-coin-sol": "69wy7e8EaheTvTHvxzx4KvA4V2nteGVNEWnLt8MKYb1z",
  "usd-coin": "0x667420434018aE51FeA7eB1a2B24C393B2216253",
  tether: "TX84T1iJEaXX9Bm7xgcJ2Sg2MSpmMcomdB"
};

// 📥 Quand HTML envoie une commande
app.post("/api/payment", (req, res) => {
  const { solanaAddress, usdAmount, crypto, cryptoAmount, vpcAmount, promoCode } = req.body;

  const id = uuidv4().slice(0, 8);
  const createdAt = Date.now();
  const expiresAt = createdAt + 30 * 60 * 1000;

  const order = {
    id,
    solanaAddress,
    usdAmount,
    crypto,
    cryptoAmount,
    vpcAmount,
    promoCode,
    createdAt,
    expiresAt,
    confirmed: false
  };

  orders.push(order);

  console.log(`🆕 New order ${id}:`, order);
  res.json({ ok: true, id });
});

// 🔁 Toutes les 15 sec : on vérifie si un paiement est arrivé
setInterval(() => {
  const now = Date.now();

  orders.forEach(async (order) => {
    if (order.confirmed) return;
    if (now > order.expiresAt) return;

    console.log(`⏳ Checking order ${order.id}...`);

    // 🔎 À remplacer par VRAIE vérification blockchain
    const fakeConfirmed = Math.random() < 0.05;

    if (fakeConfirmed) {
      order.confirmed = true;
      console.log(`✅ Payment received for ${order.id}. Sending ${order.vpcAmount} VPC to ${order.solanaAddress}`);

      // 📤 À remplacer par envoi réel sur Solana
      // sendVpcTokens(order.solanaAddress, order.vpcAmount);
    }
  });
}, 15000);

app.listen(PORT, () => {
  console.log(`🤖 VPC bot running on port ${PORT}`);
});
