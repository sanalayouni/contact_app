 //importer le modele=base de donnee:
 const ContactModel=require('../Models/Contact')
 //fonction ajouter contact


 exports.ajouterContact= async (req, res) => {
  // Print the data received from the client (shows in terminal)
  console.log(req.body);
  // Create a new contact object using the data from the client 
  const contact = new ContactModel({
    nom: req.body.nom,
    numero: req.body.numero
  });
  // Save the new contact to the database
  const savedContact = await contact.save();

  //send response to postman:
  res.status(200).json(savedContact);
}

//fonction modifier:


exports.modifierContact=async (req, res) => {
  const param=req.params.id
  const modifyObj={
    nom :req.body.nom,
    numero:req.body.numero
  }
  try {
    // Attempt to update the contact in MongoDB
    const updatedContact = await ContactModel.findByIdAndUpdate(param, modifyObj, {
      new: true, // return the updated document
      runValidators: true, // validate before updating
    });

    if (updatedContact) {
      res.status(200).send({ message: 'Contact updated successfully', contact: updatedContact });
    } else {
      res.status(404).send({ message: 'Contact not found' });
    }
  } catch (error) {
    console.error('Error updating contact:', error);
    res.status(500).send({ message: 'Server error', error });
  }
  
  
}


//fonction supprimer:

exports.supprimerContact=async (req, res) => {
  const param=req.params.id;
  console.log(param)
  
  try {
    const deletedContact = await ContactModel.findByIdAndDelete(param);

    if (deletedContact) {
      res.status(200).send({ message: 'Contact deleted successfully' });
    } else {
      res.status(404).send({ message: 'Contact not found' });
    }
  } catch (error) {
    console.error('Error deleting contact:', error);
    res.status(500).send({ message: 'Server error' });
  }
  
}

//fonction lister:
exports.listerContact=async (req, res) => {
  
  const contacts = await ContactModel.find();
  res.status(200).json(contacts);
   
}