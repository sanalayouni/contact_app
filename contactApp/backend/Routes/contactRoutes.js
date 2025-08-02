const express=require('express');
const { ajouterContact, modifierContact, supprimerContact, listerContact } = require('../Controllers/contactController');

const router =express.Router();

router.post('/ajouter',ajouterContact)
router.get('/:id/modifier',modifierContact)
router.delete('/supprimer/:id', supprimerContact);
router.get('/lister',listerContact)

module.exports=router;