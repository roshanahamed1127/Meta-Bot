const express = require('express');
const app = express();
app.use(express.json());

app.get('/webhook', (req, res) => {
  if (req.query['hub.verify_token'] === 'beetle123') {
    res.send(req.query['hub.challenge']);
  } else {
    res.send('Error');
  }
});

app.post('/webhook', (req, res) => {
  console.log("Message Vanthuchu!");
  res.sendStatus(200);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Bot Ooduthu!"));
