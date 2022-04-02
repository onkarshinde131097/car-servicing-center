import React from 'react';
import { Navbar, NavDropdown, Nav, Container, Form, FormControl, Button } from 'react-bootstrap'
import AccountMenu from '../../AccountMenuAvtar/AccountMenuAvtar';
import AdminSidebar from '../../SideBar/AdminSidebar';

const styles = {
  
  heading1 : {
    fontFamily: 'Dancing Script',
    fontSize : '2em',
    padding:'0 1% 0 2%'
  },

  heading2 : {
    fontFamily: 'Tourney',
  },
}

function AdminNavbar() {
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
      </Navbar.Collapse>
      <Navbar.Collapse style={{padding:'0 0 0 25%'}}>
        <AccountMenu />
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
    <Navbar style={{background:'white',color:'black'}}>
    <Nav>
      <AdminSidebar pageWrapId={'page-wrap'} outerContainerId={'outer-container'} /><h3 style={{marginLeft: '10px',marginRight:'10px'}}>STAR_DEPT</h3>
    </Nav>
    <marquee>Copyright © 2004-2022 Website.com Solutions Inc. All Rights Reserved. All other trademarks and copyrights are the property of their respective holders.</marquee>
    </Navbar>
  </div>;
}

export default AdminNavbar;
