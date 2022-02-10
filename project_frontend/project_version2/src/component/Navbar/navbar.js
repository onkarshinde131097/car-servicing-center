import React from 'react';
import { Navbar, NavDropdown, Nav, Container, Form, FormControl, Button } from 'react-bootstrap'

const styles = {
  
  heading1 : {
    fontFamily: 'Dancing Script',
    fontSize : '2em',
  },

  heading2 : {
    fontFamily: 'Tourney',
  },
}

function navbar() {
  return <div>
    <Navbar collapseOnSelect expand="lg" bg="dark" variant="dark">
    <Container>
    <Navbar.Brand href="/home" style={styles.heading1}>Vehicle Servicing</Navbar.Brand>
    <Navbar.Toggle aria-controls="responsive-navbar-nav" />
    <Navbar.Collapse id="responsive-navbar-nav">
        <Nav className="me-auto">
        <NavDropdown title="ADMIN PANEL" id="collasible-nav-dropdown">
            <NavDropdown.Item href="/home">HOME</NavDropdown.Item>
            <NavDropdown.Item href="/admin">Admin Page</NavDropdown.Item>
            <NavDropdown.Item href="#action/3.3">WORK_DETAILS</NavDropdown.Item>
            <NavDropdown.Item href="#action/3.4">PAYMENT_STATUS</NavDropdown.Item>
            <NavDropdown.Item href="#action/3.5">MIS</NavDropdown.Item>
            <NavDropdown.Item href="#action/3.6">1</NavDropdown.Item>
            <NavDropdown.Divider />
            <NavDropdown.Item href="#action/3.6">logout</NavDropdown.Item>
        </NavDropdown>
        <NavDropdown title="Dropdown" id="collasible-nav-dropdown">
            <NavDropdown.Item href="#action/3.1">Action</NavDropdown.Item>
            <NavDropdown.Item href="#action/3.2">Another action</NavDropdown.Item>
            <NavDropdown.Item href="#action/3.3">Something</NavDropdown.Item>
            <NavDropdown.Divider />
            <NavDropdown.Item href="#action/3.4">Separated link</NavDropdown.Item>
        </NavDropdown>
        <NavDropdown title="Dropdown" id="collasible-nav-dropdown">
            <NavDropdown.Item href="#action/3.1">Action</NavDropdown.Item>
            <NavDropdown.Item href="#action/3.2">Another action</NavDropdown.Item>
            <NavDropdown.Item href="#action/3.3">Something</NavDropdown.Item>
            <NavDropdown.Divider />
            <NavDropdown.Item href="#action/3.4">Separated link</NavDropdown.Item>
        </NavDropdown>
        </Nav>
        Project Started
        <Nav>
        <Nav.Link href="#deets">More deets</Nav.Link>
        <Nav.Link eventKey={2} href="#memes">Dank memes</Nav.Link>
        <Form className="d-flex">
        <FormControl
          type="search"
          placeholder="Search"
          className="me-2"
          aria-label="Search"
        />
        <Button variant="outline-success">Search</Button>
        </Form>
        </Nav>
    </Navbar.Collapse>
    </Container>
    </Navbar>
  </div>;
}

export default navbar;
