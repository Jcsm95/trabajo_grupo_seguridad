
const express = require('express');
const app = express();
const PORT = process.env.PORT || 8082;

// Ruta raíz y cualquier subruta: respondemos con el mensaje
app.use((req, res) => {
  res.type('text').send('Hola yra0005@alu.medac.es');
});

app.listen(PORT, () => {
  console.log(`YRA app listening on port ${PORT}`);
});

