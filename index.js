require('dotenv').config();
const express = require('express');
const { Client, GatewayIntentBits } = require('discord.js');
const bodyParser = require('body-parser');

const app = express();
app.use(bodyParser.json());

const BOT_TOKEN = process.env.BOT_TOKEN;
const CHANNEL_ID = process.env.CHANNEL_ID;

const client = new Client({ intents: [GatewayIntentBits.Guilds] });

client.once('ready', () => {
  console.log(`Discord Bot ist online als ${client.user.tag}`);
});

client.login(BOT_TOKEN);

app.post('/order/paysafe', async (req, res) => {
  const { discordName, discordId, email, product, price, paysafeCode } = req.body;

  if (!discordName || !discordId || !product || !price || !paysafeCode) {
    return res.status(400).send('Fehlende Daten');
  }

  try {
    const channel = await client.channels.fetch(CHANNEL_ID);
    const message = `Neue Paysafe Bestellung:
**Discord:** ${discordName} (${discordId})
**Produkt:** ${product}
**Preis:** ${price}€
**Email:** ${email || 'Keine angegeben'}
**Paysafe Code:** ${paysafeCode}`;

    await channel.send(message);
    res.status(200).send('Bestellung empfangen');
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Fehler');
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Backend läuft auf Port ${PORT}`);
});
