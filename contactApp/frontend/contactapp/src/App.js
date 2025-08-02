//import logo from './logo.svg';
import "./App.css";
import { use, useEffect, useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import Container from "react-bootstrap/Container";
import Form from 'react-bootstrap/Form';
import { listerContact ,ajouterContactActions} from './Actions/contact.actions';
import { supprimerContactActions } from './Actions/contact.actions';
import Table from 'react-bootstrap/Table';
//import Nav from 'react-bootstrap/Nav';
import Navbar from "react-bootstrap/Navbar";
//import NavDropdown from 'react-bootstrap/NavDropdown';
//importer css de bootstrap
import "bootstrap/dist/css/bootstrap.min.css";
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
function App() {
  const dispatch= useDispatch();
  const contacts= useSelector((state) => state.contact.contacts);
  useEffect(() => {
    // Dispatch the action to list contacts
    dispatch(listerContact());
  });
  const deleteContact = async(id) => {
    //console.log(id);
    await dispatch(supprimerContactActions(id));
    await dispatch(listerContact());
   } 
  const [nom, setNom] = useState('');
  const [numero, setNumero] = useState('');
  const addContact = () => {console.log(nom);
  
    console.log(numero);
    const contact = {
      nom: nom,
      numero: numero
    };
    dispatch(ajouterContactActions(contact));
  }
 
  {/*pour add*/}
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  {/*pour modifier*/}
  const [edit, setEdit] = useState(false);

  const handleCloseEdit = () => setEdit(false);
  const handleShowEdit = () => setEdit(true);

  
  return (
    <>
      <Navbar expand="lg" bg="primary">
        <Container>
          <Navbar.Brand href="#home" style={{ color: "white" }}>
            Contacts
          </Navbar.Brand>
        </Container>
      </Navbar>

      <div className="p-4">
        <Button variant="primary" onClick={handleShow}>Ajouter</Button>
        <h2>Liste des contacts:</h2>
        {contacts ?
        <Table striped bordered hover size="sm">
      <thead>
        <tr>
          <th>#</th>
          <th>Nom</th>
          <th>Numero</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {contacts.map((contact, index) => (
          <tr key={index}>
            <td>{ index + 1 }</td>
            <td>{contact.nom}</td>
            <td>{contact.numero}</td>
            <td>
              <Button variant="success" className="me-2" onClick={handleShowEdit}>Modifier</Button>
              <Button variant="danger" onClick={ () => deleteContact(contact._id)}>Supprimer</Button>
            </td>
          </tr>
        ))}
          
        
      </tbody>
    </Table>
        : 'aucun contact trouvé'}
      </div>
      {/*popup add*/}
      <Modal
        show={show}
        onHide={handleClose}
        backdrop="static"
        keyboard={false}
      >
        <Modal.Header closeButton>
          <Modal.Title>Ajouter Contact</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Nom</Form.Label>
        <Form.Control value={nom} onChange={ (e)=>{setNom(e.target.value)}}placeholder="Enter nom de cette contact" />
        
      </Form.Group>

      <Form.Group className="mb-3" controlId="formBasicPassword">
        <Form.Label>Numero</Form.Label>
        <Form.Control value={numero}  onChange={ (e)=>{setNumero(e.target.value)}} placeholder="enter le Numero de cette contact" />
      </Form.Group>

    </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Fermer
          </Button>
          <Button variant="primary" onClick={addContact}>Ajouter Contact</Button>
        </Modal.Footer>
      </Modal>

      {/*popup modifier*/}
      <Modal
        show={edit}
        onHide={handleCloseEdit}
        backdrop="static"
        keyboard={false}
      >
        <Modal.Header closeButton>
          <Modal.Title>Modifier Contact</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Nom</Form.Label>
        <Form.Control  placeholder="Enter nom de cette contact" />
        
      </Form.Group>

      <Form.Group className="mb-3" controlId="formBasicPassword">
        <Form.Label>Numero</Form.Label>
        <Form.Control  placeholder="enter le Numero de cette contact" />
      </Form.Group>

    </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleCloseEdit}>
            Fermer
          </Button>
          <Button variant="primary">Ajouter Contact</Button>
        </Modal.Footer>
      </Modal>
      
      
    </>
  );
}

export default App;
