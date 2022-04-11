import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { Navbar, NavDropdown, Nav, Container, Form, FormControl, Button } from 'react-bootstrap'
import AccountMenu from '../../AccountMenuAvtar/AccountMenuAvtar';
import AdminSidebar from '../../SideBar/AdminSidebar';
import { URL } from '../../../config';
import ThumbUpAltSharpIcon from '@mui/icons-material/ThumbUpAltSharp';
import ThumbDownAltSharpIcon from '@mui/icons-material/ThumbDownAltSharp';
import FormatQuoteSharpIcon from '@mui/icons-material/FormatQuoteSharp';
import { pink, blue, green, red } from '@mui/material/colors';
import { useNavigate } from 'react-router';
import Logo from '../../../Assets/images/pngwing.com (3).png'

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
    <Navbar.Brand href="/adminhome" style={styles.heading1}>
      <img src={Logo} height='60' style={{padding:'1%'}}/>{'  '}Vehicle Servicing Center
    </Navbar.Brand>
    <Navbar.Toggle aria-controls="responsive-navbar-nav" />
    <Navbar.Collapse>
      <Nav className="me">
        <NavDropdown title="ADMINISTRATOR" id="collasible-nav-dropdown">
            <NavDropdown.Item href="/home">APPLICATION HOME</NavDropdown.Item>
            <NavDropdown.Item href="/administratorsignin">ADMIN LOGIN</NavDropdown.Item>
            <NavDropdown.Item href="/adminhome">ADMIN HOME</NavDropdown.Item>
            <NavDropdown.Item href="/workerhome">OTHER STAFF HOME</NavDropdown.Item>
            <NavDropdown.Divider />
            <NavDropdown.Item onClick={() => logoutUser()}>LOGOUT</NavDropdown.Item>
        </NavDropdown>
        <NavDropdown title="WORK DETAILS" id="collasible-nav-dropdown">
            <NavDropdown.Item href="/workervehiclemapping">WORKER AND VEHICLE MAPPING</NavDropdown.Item>
            <NavDropdown.Item href="/mastertable">VEHICLE DETAILS LIST</NavDropdown.Item>
        </NavDropdown>
      </Nav>
      </Navbar.Collapse>
      <Navbar.Collapse style={{padding:'0 0 0 25%',paddingLeft:'10%'}}>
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
    <Navbar style={{backgroundColor:'white',color:'black'}}>
      { sessionStorage.getItem('loginStatus') == 1 ?
      <>
      <Nav>
        <AdminSidebar pageWrapId={'page-wrap'} outerContainerId={'outer-container'} /><h3 style={{marginLeft: '10px',marginRight:'10px'}}>STAR_DEPT</h3>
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
        <AdminSidebar pageWrapId={'page-wrap'} outerContainerId={'outer-container'} /><h3 style={{marginLeft: '10px',marginRight:'10px'}}>STAR_DEPT</h3>
      </Nav>
      <marquee>Copyright © 2004-2022 Website.com Solutions Inc. All Rights Reserved. All other trademarks and copyrights are the property of their respective holders.</marquee>
      </>
    }
    </Navbar>
  </div>;
}

export default AdminNavbar;
// AdminSidebar