import { useState } from "react";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import Form from "react-bootstrap/Form";
import Rating from "@mui/material/Rating";
const AddMovie = ({ movies, setMovies }) => {
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [posterURL, setPosterURL] = useState("");
  const [rating, setRating] = useState(0);
  
  const handleAdd=()=>{

        if(title === "" || description === "" || posterURL === "" || rating === 0){
            alert('You must fill all the fields')
        }else{
        setMovies([...movies, {title, description, posterURL, rating, id : Math.random()}])
        setTitle('')
        setDescription('')
        setPosterURL('')
        setRating(0)
        handleClose()
        }}
  return (
    <>
      <Button variant="primary" onClick={handleShow}>
        +
      </Button>

      <Modal show={show} onHide={handleClose} animation={false}>
        <Modal.Header closeButton>
          <Modal.Title>Add movie</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form.Group className="mb-3" controlId="formBasicEmail">
            <Form.Label>Title</Form.Label>
            <Form.Control  value={title} onChange={(e)=> setTitle(e.target.value)} type="text" placeholder="Enter title" />
          </Form.Group>
          <Form.Group className="mb-3" controlId="formBasicEmail">
            <Form.Label>Desctiption</Form.Label>
            <Form.Control  value={description} onChange={(e)=> setDescription(e.target.value)} type="text" placeholder="Enter description" />
          </Form.Group>
          <Form.Group className="mb-3" controlId="formBasicEmail">
            <Form.Label>image URL</Form.Label>
            <Form.Control  value={posterURL} onChange={(e)=> setPosterURL(e.target.value)} type="text" placeholder="Enter image link" />
          </Form.Group>
          <Form.Label>Select Rating: </Form.Label>
          <Rating
            name="simple-controlled"
            value={rating}
            onChange={(e) => {
              setRating(e.target.value);
            }}
          />
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" onClick={handleAdd}>
            Add
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};
export default AddMovie;
