const router = require('express').Router();

router.get('/', (req, res) => {
  res.render('index', {
    titulo: 'Inicio'
  });
});

router.get('/nosotros', (req, res) => {
  res.render('nosotros', {
    titulo: 'Nosotros'
  });
});

router.get('/servicios', (req, res) => {
  const servicios = [
    'Desarrollo de aplicaciones web',
    'Creación de APIs con Express',
    'Diseño responsive con Bootstrap'
  ];

  res.render('servicios', {
    titulo: 'Servicios',
    servicios
  });
});

router.get('/contactenos', (req, res) => {
  res.render('contactenos', {
    titulo: 'Contáctenos'
  });
});

module.exports = router;