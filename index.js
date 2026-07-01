const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.join(__dirname, 'public')));

const webRoutes = require('./routes/web');
app.use('/', webRoutes);

app.use((req, res) => {
  res.status(404).render('index', {
    titulo: 'Página no encontrada'
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});