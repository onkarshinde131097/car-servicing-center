import React from 'react';
import { Navbar, NavDropdown, Nav, Container, Form, FormControl, Button } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import AccountMenu from '../../AccountMenuAvtar/AccountMenuAvtar';
import CustomerSidebar from '../../SideBar/CustomerSidebar';

const styles = {
  
  heading1 : {
    fontFamily: 'Dancing Script',
    fontSize : '2em',
  },

  heading2 : {
    fontFamily: 'Tourney',
  },
}

function CustomerNavbar() {
  return <div>
  <Navbar collapseOnSelect Collapse expand='lg' bg="dark" variant="dark">
    <Container>
    <Navbar.Brand href="/home" style={styles.heading1}>
    Vehicle Servicing
    </Navbar.Brand>
    <Navbar.Toggle aria-controls="responsive-navbar-nav" />
    <Navbar.Collapse>
        <Nav className="me">
        <NavDropdown title="Administration" id="collasible-nav-dropdown">
            <NavDropdown.Item href="/adminhome">Admin Home</NavDropdown.Item>
            <NavDropdown.Item href="/adminsistratorsignin">Administrator login</NavDropdown.Item>
            <NavDropdown.Item href="/workerhome">Worker Home</NavDropdown.Item>
            <NavDropdown.Divider />
            <NavDropdown.Item href="#action/3.6">logout</NavDropdown.Item>
        </NavDropdown>
        </Nav>
        <Nav>
        <NavDropdown title="Inquiry" id="collasible-nav-dropdown">
            <NavDropdown.Item href="#action/3.1">New Inquiry</NavDropdown.Item>
            <NavDropdown.Item href="#action/3.2">Inquiry status</NavDropdown.Item>
            <NavDropdown.Item href="#action/3.3">Edit Inquiry</NavDropdown.Item>
            <NavDropdown.Divider />
            <NavDropdown.Item href="#action/3.4">Logout</NavDropdown.Item>
        </NavDropdown>
        <NavDropdown title="Services" id="collasible-nav-dropdown">
            <NavDropdown.Item href="#action/3.1">Car services</NavDropdown.Item>
            <NavDropdown.Item href="#action/3.2">Feedback for services</NavDropdown.Item>
            <NavDropdown.Item href="#action/3.3">Complaint Box</NavDropdown.Item>
            <NavDropdown.Divider />
            <NavDropdown.Item href="#action/3.4">Customers reviews</NavDropdown.Item>
        </NavDropdown>
        </Nav>
        <AccountMenu />
      <Nav>
        <Nav.Link><Link to='/signin' className='btn btn-outline-success'>Login</Link></Nav.Link>
        <Nav.Link eventKey={2}><Link to="/signup" className='btn btn-outline-warning'>Register</Link></Nav.Link>
      </Nav>
        <Form className="d-flex">
        <FormControl
          type="search"
          placeholder="Search"
          className="me-2"
          aria-label="Search"
        />
        <Button variant="outline-primary">Search</Button>
        </Form>
      
      </Navbar.Collapse>
    </Container>
    </Navbar>
    <Navbar style={{background:'white'}}>
    <Nav>
      <CustomerSidebar pageWrapId={'page-wrap'} outerContainerId={'outer-container'} /><h3 style={{marginLeft: '10px',marginRight:'10px'}}>STAR_DEPT</h3>
    </Nav>
    <marquee direction="left">Copyright © 2004-2022 Website.com Solutions Inc. All Rights Reserved. All other trademarks and copyrights are the property of their respective holders.</marquee>
    </Navbar>
  </div>;
}

export default CustomerNavbar;
