import { useNavigate } from 'react-router'
import Navbar from '../../component/Navbar/navbar';
import Accordion from './../../component/accordion';
import Cards from '../../component/cards/cards';
import 'bootstrap/dist/css/bootstrap.min.css';
import { DropdownButton,Dropdown,Container,Row,Col } from 'react-bootstrap'
import SideNavbar from '../../component/Navbar/sideNavbar';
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
      {/* <DropdownButton
      variant="btn btn-primary"
      title="project-dropdown"
      id="input-group-dropdown-2"
      align="end"
      >
      <Dropdown.Item href="#">Action</Dropdown.Item>
      <Dropdown.Item href="#">Another action</Dropdown.Item>
      <Dropdown.Item href="#">Something else here</Dropdown.Item>
      <Dropdown.Divider />
      <Dropdown.Item onClick={logoutUser} href="#">Log-out</Dropdown.Item>
      </DropdownButton> */}
        <Row md={12}>
          <Col xxl={2}><div className='karan'><SideNavbar /></div></Col>
          <Col xs={10}>
          <Row md={12}>
          <Col xs={12}><Accordion /></Col>
          </Row>
          <Row md={12}>
          <Col xs={1}></Col>
          <Col xs={3}><Cards /></Col>
          <Col xs={3}><Cards /></Col>
          <Col xs={3}><Cards /></Col>
          <Col xs={1}></Col>
          </Row>
          <br />
          <Row md={12}>
          <Col xs={1}></Col>
          <Col xs={3}><Cards /></Col>
          <Col xs={3}><Cards /></Col>
          <Col xs={3}><Cards /></Col>
          <Col xs={1}></Col>
          </Row>
          </Col>
        </Row>

      </Container>
    </div>
  )
}

export default Home
