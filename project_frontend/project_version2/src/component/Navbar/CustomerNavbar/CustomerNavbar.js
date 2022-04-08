import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { Navbar, NavDropdown, Nav, Container, Form, FormControl, Button } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import AccountMenu from '../../AccountMenuAvtar/AccountMenuAvtar';
import CustomerSidebar from '../../SideBar/CustomerSidebar';
import { URL } from '../../../config';
import ThumbUpAltSharpIcon from '@mui/icons-material/ThumbUpAltSharp';
import ThumbDownAltSharpIcon from '@mui/icons-material/ThumbDownAltSharp';
import FormatQuoteSharpIcon from '@mui/icons-material/FormatQuoteSharp';
import { pink, blue, green, red } from '@mui/material/colors';
import { useNavigate } from 'react-router'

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
  const [data, setData] = useState([])
  const navigate = useNavigate()

  let token = localStorage.getItem('token')
  console.log(token);

  const loadfeedbackdetails = () => {
    const url = `${URL}/worker/W_viewallratings`
    const options = {
      method: 'GET',
      headers: { 'token': token },
      url,
    };
    axios(options).then((response) => {
        const result = response.data
        console.log(result)
        if (result['status'] == 'success') {
            setData(result['data'])
            console.log(result)
        }
    })
  }

  const logoutUser = () => {
    // remove the logged users details from session storage
    sessionStorage.removeItem('customer_id')
    sessionStorage.removeItem('first_name')
    sessionStorage.removeItem('last_name')
    sessionStorage.removeItem('loginStatus')
    sessionStorage.removeItem('mobile_no')
    sessionStorage.removeItem('email')
    sessionStorage.removeItem('dept_id')
    sessionStorage.removeItem('staff_id')
    localStorage.removeItem('token')
    window.location.reload()
    if(sessionStorage.getItem('role'))
    {
      sessionStorage.removeItem('role')
      // navigate to sign in component
      navigate('/administratorsignin')
    }
    else
      navigate('/signin')
  }

  useEffect((e) => {
    loadfeedbackdetails()
  },[])
 
  return <div>
  <Navbar expand='lg' bg="dark" variant="dark">
    <Container>
    <Navbar.Brand href="/home" style={styles.heading1}>
    Vehicle Servicing
    </Navbar.Brand>
    <Navbar.Toggle aria-controls="responsive-navbar-nav" />
      { !sessionStorage.getItem('loginStatus') ?
        <Navbar.Collapse style={{paddingRight:'18%'}}>
          <Nav className="me">
            <NavDropdown title="ADMINISTRATION" id="collasible-nav-dropdown">
                <NavDropdown.Item href="/administratorsignin">ADMINISTRATOR LOGIN</NavDropdown.Item>
                <NavDropdown.Item href="/">ABOUT US</NavDropdown.Item>
                <NavDropdown.Item href="/">CONTACT US</NavDropdown.Item>
            </NavDropdown>
          </Nav>
        </Navbar.Collapse>
        :
        <>
        <Navbar.Collapse>
        <Nav>
        <NavDropdown title="INQUIRY" id="collasible-nav-dropdown">
            <NavDropdown.Item href="#action/3.1">NEW INQUIRY</NavDropdown.Item>
            <NavDropdown.Item href="#action/3.2">INQUIRY STATUS</NavDropdown.Item>
            <NavDropdown.Item href="#action/3.3">EDIT INQUIRY</NavDropdown.Item>
            <NavDropdown.Divider />
            <NavDropdown.Item onClick={() => logoutUser()}>LOGOUT</NavDropdown.Item>
        </NavDropdown>
        <NavDropdown title="SERVICES AND ACTIONS" id="collasible-nav-dropdown">
            <NavDropdown.Item href="/showservices">AVAILABLE SERVICES</NavDropdown.Item>
            <NavDropdown.Item href="/takeaservice">TAKE A SERVICE</NavDropdown.Item>
            <NavDropdown.Item href="/mastertable">VEHICLE SERVICE DETAILS</NavDropdown.Item>
            <NavDropdown.Divider />
            <NavDropdown.Item href="#action/3.4">YOUR REVIEWS</NavDropdown.Item>
        </NavDropdown>
        <NavDropdown title="INSPECTION AND REGISTRATION" id="collasible-nav-dropdown">
            <NavDropdown.Item href="/vehicleregistration">VEHICLE REGISTRATION</NavDropdown.Item>
            <NavDropdown.Item href="/finalinspectionlist">FINAL INSPECTION DETAILS</NavDropdown.Item>
            <NavDropdown.Item href="/mastercomplaint">RAISE COMPLAINT</NavDropdown.Item>
            <NavDropdown.Divider />
            <NavDropdown.Item href="/departmentalfeedback">YOUR REVIEWS</NavDropdown.Item>
        </NavDropdown>
        </Nav>
        </Navbar.Collapse>
        </>
      }
      { sessionStorage.getItem('loginStatus') != 1 ?
        <>
        <Navbar.Collapse style={{paddingLeft:'10%'}}>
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
        <Button variant="primary">Search</Button>
        </Form>
        </Navbar.Collapse>
        </>
        :
        <>
        <Navbar.Collapse style={{padding:'0 0 0 10%'}}>
          <AccountMenu />
          <Form className="d-flex">
          <FormControl
            type="search"
            placeholder="Search"
            className="me-2"
            aria-label="Search"
          />
          <Button variant="primary">Search</Button>
          </Form>
          </Navbar.Collapse>
        </>
      }
      </Container>
    </Navbar>
    <Navbar style={{backgroundColor:'white',color:'black'}}>
      { sessionStorage.getItem('loginStatus') == 1 ?
      <>
      <Nav>
        <CustomerSidebar pageWrapId={'page-wrap'} outerContainerId={'outer-container'} /><h3 style={{marginLeft: '10px',marginRight:'10px'}}>STAR_DEPT</h3>
      </Nav>
      <marquee>
      {data.map((e) => { return ( 
        <span style={{marginRight:'2%',border:'2px solid black',padding :'0.7%'}}>
          { e.rating < 3 ?
          <>
            <ThumbDownAltSharpIcon sx={{ color: pink[500], margin:'0.7%', fontSize: 20 }} /><b>{e.dept_name}{' : '}</b>{e.feedback_data}{' '}<FormatQuoteSharpIcon sx={{ color: red[800], margin:'0.7%', fontSize: 30 }} />  
          </>
          :
          <>
            <ThumbUpAltSharpIcon sx={{ color: blue[500], margin:'0.7%', fontSize: 20 }} /><b>{e.dept_name}{' : '}</b>{e.feedback_data}{' '}<FormatQuoteSharpIcon sx={{ color: green[500], margin:'0.7%', fontSize: 30 }} />
          </>
          }
        </span>
      )})}
      </marquee>
      </>
      :
      <>
      <Nav>
        <CustomerSidebar pageWrapId={'page-wrap'} outerContainerId={'outer-container'} /><h3 style={{marginLeft: '10px',marginRight:'10px'}}>STAR_DEPT</h3>
      </Nav>
      <marquee>Copyright © 2004-2022 Website.com Solutions Inc. All Rights Reserved. All other trademarks and copyrights are the property of their respective holders.</marquee>
      </>
    }
    </Navbar>
  </div>
}

export default CustomerNavbar;

/* 
  {data.map((e) => { return (
    <Row>
      {e.feedback_data}
    </Row>
  )})}
*/