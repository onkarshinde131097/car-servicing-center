import { useNavigate } from 'react-router'
import Navbar from './../../component/navbar';
import Accordion from './../../component/accordion';
import Cards from '../../component/cards/cards';
import 'bootstrap/dist/css/bootstrap.min.css';
import { DropdownButton,Dropdown,Container,Row,Col } from 'react-bootstrap'
import SideNavbar from '../../component/sideNavbar';
import './index.css'

const Home = () => {
  // get the logged in user's information
  const { customer_id, first_name, last_name } = sessionStorage
  const navigate = useNavigate()

  const logoutUser = () => {
    // remove the logged users details from session storage
    sessionStorage.removeItem('customer_id')
    sessionStorage.removeItem('first_name')
    sessionStorage.removeItem('last_name')

    // navigate to sign in component
    navigate('/signin')
  }

  return (
    <div className='home'>
      <Container>
      <Navbar />
      <DropdownButton
      variant="btn btn-primary"
      id="input-group-dropdown-2"
      align="end"
      >
      <Dropdown.Item href="#">Action</Dropdown.Item>
      <Dropdown.Item href="#">Another action</Dropdown.Item>
      <Dropdown.Item href="#">Something else here</Dropdown.Item>
      <Dropdown.Divider />
      <Dropdown.Item onClick={logoutUser} href="#">Log-out</Dropdown.Item>
      </DropdownButton>
        <Row md={12}>
          <Col xs={3}><SideNavbar /></Col>
          <Col xs={9}><Accordion /></Col>
        </Row>
        <Row md={12}>
          <Col xs={3}></Col>
          <Col xs={3}><Cards /></Col>
          <Col xs={3}><Cards /></Col>
          <Col xs={3}><Cards /></Col>
        </Row>
        <br />
        <Row md={12}>
          <Col xs={3}></Col>
          <Col xs={3}><Cards /></Col>
          <Col xs={3}><Cards /></Col>
          <Col xs={3}><Cards /></Col>
        </Row>

      </Container>
    </div>
  )
}

export default Home
