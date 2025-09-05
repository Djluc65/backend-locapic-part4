var express = require('express');
var router = express.Router();

const Place = require('../models/places');
const { checkBody } = require('../modules/checkBody');

// POST /places - Ajouter un marqueur en base de données
router.post('/', (req, res) => {
  if (!checkBody(req.body, ['nickname', 'name', 'latitude', 'longitude'])) {
    res.json({ result: false, error: 'Missing or empty fields' });
    return;
  }

  const newPlace = new Place({
    nickname: req.body.nickname,
    name: req.body.name,
    latitude: req.body.latitude,
    longitude: req.body.longitude,
  });

  newPlace.save().then(() => {
    res.json({ result: true });
  });
});

// GET /places/:nickname - Récupérer tous les marqueurs d'un utilisateur
router.get('/:nickname', (req, res) => {
  Place.find({ nickname: req.params.nickname }).then(data => {
    res.json({ result: true, places: data });
  });
});

// DELETE /places - Supprimer un marqueur
router.delete('/', (req, res) => {
  if (!checkBody(req.body, ['nickname', 'name'])) {
    res.json({ result: false, error: 'Missing or empty fields' });
    return;
  }

  Place.deleteOne({ 
    nickname: req.body.nickname, 
    name: req.body.name 
  }).then(deleteDoc => {
    if (deleteDoc.deletedCount > 0) {
      res.json({ result: true });
    } else {
      res.json({ result: false, error: 'Place not found' });
    }
  });
});

module.exports = router;