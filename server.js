require('dotenv').config();
const express = require('express');
const path = require('path');

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

app.use('/api/importar', require('./routes/importar'));
app.use('/dias', require('./routes/dias'));
app.use('/whatsapp', require('./routes/whatsapp'));

app.get('/', (_, res) => {
  res.sendFile(path.join(__dirname, 'public/index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log('✅ Livro de Recebimento rodando na porta', PORT);
});
