
import './App.css'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import Form from 'react-bootstrap/Form';
import { useEffect, useState } from 'react';
import Card from 'react-bootstrap/Card';
import { addRecipeAPI, deleteRecipeAPI, getAllRecipeAPI, getAPurticularRecipeAPI, updateRecipeAPI } from './services/AllAPI';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import Swal from 'sweetalert2'


function App() {
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);


  const [recipe, setrecipe] = useState({
    name: "", cuisine: "", time: "", isFav: ""
  })
  console.log(recipe)
  const [allrecipes, setallrecipes] = useState([])
  const [editID, setEditID] = useState("")





  const handleAddRecipe = async () => {
    const { name, time } = recipe
    if (name && time > 0) {
      try {
        const result = await addRecipeAPI(recipe)
        console.log(result);
        if (result.status == 201) {
          setallrecipes(result.data)
          setrecipe({
            name: "", cuisine: "", time: "", isFav: ""
          })
        }

      } catch (error) {
        console.log(error)
      }



    }
  }

  const getAllRecipes = async () => {
    try {
      const result = await getAllRecipeAPI()
      console.log(result)
      setallrecipes(result.data)
    } catch (error) {
      console.log(error)
    }
  }
  useEffect(() => {
    getAllRecipes()
  }, [])

  const handleEditRecipe = async (id) => {
    setEditID(id)
    handleShow()
    try {
      const result = await getAPurticularRecipeAPI(editID)
      console.log(result)
      setrecipe(result.data)
    } catch (error) {
      console.log(error);


    }
  }
  const handleUpdateRecipe = async () => {
    try {
      const result = await updateRecipeAPI(editID, recipe)
      console.log(result)
      if (result.status == 200) {
        handleClose()
        getAllRecipes()
        setrecipe({ name: "", cuisine: "", time: "", isFav: "" })
      }

    } catch (error) {
      console.log(error);

    }
  }

  const handleDeleteRecipe = async (id) => {
     Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!"
    }).then(async (result) => {
      if (result.isConfirmed) {
     try {
      const result = await deleteRecipeAPI(id)
      console.log(result)
      getAllRecipes()
       } catch (error) {
          console.log(error)
          Swal.fire({
            title: "Error!",
            text: "Something went wrong while deleting.",
            icon: "error"
          });
        }}
    });
    


  }







  return (
    <>
      <Navbar expand="lg" className="bg-body-tertiary">
        <Container>
          <Navbar.Brand href="#home">
            <img
              alt=""
              src="https://i.pinimg.com/originals/ae/c4/b1/aec4b1a59b7165562698470ce91494be.jpg"
              width="30"
              height="30"
              className="d-inline-block align-top"
            />{' '}
            Recipe<span className='text-warning'>Box</span>
          </Navbar.Brand>

          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto">
              <Nav.Link href="#home">Home</Nav.Link>
              <Nav.Link href="#link">Link</Nav.Link>

            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>



      <div className='container mt-5'>
        <div className='d-flex gap-3 '>
          <input className='form control' placeholder='enter item name' type="text" value={recipe.name} onChange={(e) => setrecipe({ ...recipe, name: e.target.value })} />
          <input className='form control' placeholder='enter cuisine' type="text" value={recipe.cuisine} onChange={(e) => setrecipe({ ...recipe, cuisine: e.target.value })} />
          <input className='form control' placeholder='enter cooking time' type="test" value={recipe.time} onChange={(e) => setrecipe({ ...recipe, time: e.target.value })} />

          <Form.Select aria-label="Default select example" value={recipe.isFav} onChange={(e) => setrecipe({ ...recipe, isFav: e.target.value })} >
            <option >is This Your Fav</option>
            <option value="yes">yes</option>
            <option value="no">No</option>

          </Form.Select>
        </div>
        <div className='d-flex justify-content-center'><button className='btn btn-warning mt-5' onClick={handleAddRecipe}>ADD RECIPE</button></div>

      </div>
      <div className='container d-flex flex-wrap gap-4 mt-5'>


        {
          allrecipes?.map((item, index) => (
            <div key={index}>
              <Card style={{ width: '18rem' }}>

                <Card.Body>
                  <Card.Title>{item.name}</Card.Title>

                  <Card.Text>
                    {item.cuisine}
                  </Card.Text>
                  <h5>Cooking Time:{item.time}min</h5>
                  <label htmlFor="">Is your Favourite :<button className='btn btn-success mb-3 mx-3'>{item.isFav}</button></label>


                  <div className="d-flex justify-content-evenly">
                    <button className='btn btn-warning' onClick={() => handleEditRecipe(item?.id)}  >edit</button>
                    <button className='btn btn-danger' onClick={() => handleDeleteRecipe(item?.id)} >delete</button>
                  </div>
                </Card.Body>
              </Card>
            </div>
          ))
        }


      </div>

      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Edit Recipe</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <input className='form-control mb-3' type="text" value={recipe.name} onChange={(e) => setrecipe({ ...recipe, name: e.target.value })} />
          <input className='form-control mb-3' type="text" value={recipe.cuisine} onChange={(e) => setrecipe({ ...recipe, cuisine: e.target.value })} />
          <input className='form-control mb-3' type="text" value={recipe.time} onChange={(e) => setrecipe({ ...recipe, time: e.target.value })} />
          <Form.Select aria-label="Default select example" value={recipe.isFav} onChange={(e) => setrecipe({ ...recipe, isFav: e.target.value })} >
            <option >is This Your Fav</option>
            <option value="yes">yes</option>
            <option value="no">No</option>

          </Form.Select>

        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button className='btn btn-warning' variant="primary" onClick={handleUpdateRecipe}>
            Edit Recipe
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  )
}

export default App
