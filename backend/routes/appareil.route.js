const express = require("express");
const router = express.Router();

// Liste statique d'appareils avec des IDs uniques
let appareilList = [
  { id: 1, name: "Machine à laver", status: "Eteint" },
  { id: 2, name: "Tv", status: "Allumé" },
  { id: 3, name: "Climatiseur", status: "Eteint" },
  { id: 4, name: "PC", status: "Allumé" },
  { id: 5, name: "Aspirateur", status: "Eteint" },
];

// GET: Tous les appareils
router.get("/", (req, res) => {
  res.status(200).json(appareilList);
});

// Mettre à jour l'état d'un appareil
router.put("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const { status } = req.body;
  
  const appareilIndex = appareilList.findIndex(a => a.id === id);
  
  if (appareilIndex === -1) {
    return res.status(404).json({ message: 'Appareil non trouvé' });
  }
  
  appareilList[appareilIndex].status = status;
  res.status(200).json(appareilList[appareilIndex]);
});

// Tout allumer
router.post("/all/on", (req, res) => {
  appareilList = appareilList.map(appareil => ({
    ...appareil,
    status: "Allumé"
  }));
  res.status(200).json({ message: 'Tous les appareils ont été allumés', appareils: appareilList });
});

// Tout éteindre
router.post("/all/off", (req, res) => {
  appareilList = appareilList.map(appareil => ({
    ...appareil,
    status: "Eteint"
  }));
  res.status(200).json({ message: 'Tous les appareils ont été éteints', appareils: appareilList });
});

// POST: Ajouter un appareil
router.post("/", (req, res) => {
  const newAppareil = {
    id: appareilList.length + 1,
    name: req.body.name,
    status: req.body.status
  };
  appareilList.push(newAppareil);
  res.status(201).json(newAppareil);
});

module.exports = router;