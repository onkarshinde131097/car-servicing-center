import React, { useEffect } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'
import { useState } from 'react'
import { URL } from './../../../config';
import { useNavigate } from 'react-router'
import { toast } from 'react-toastify'
import { Form, Col, Row } from 'react-bootstrap'

import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css'
import AdminNavbar from '../../../component/Navbar/AdminNavbar/AdminNavbar';

const AdministratorSignup = () => {
  const [deptlist, setDeptlist] = useState([])
  const [first_name, setFirst_name] = useState('')
  const [last_name, setLast_name] = useState('')
  const [mobile_no, setMobile_no] = useState('')
  const [role, setRole] = useState('')
  const [email, setEmail] = useState('')
  const [password] = useState('master')
  const [confirmPassword] = useState('master')
  const [dept_id, setDept_id] = useState(0)
  const [salary, setSalary] = useState(7000)

  let token = localStorage.getItem('token')
  console.log(token);
  
  // used to navigate from one component to another
  const navigate = useNavigate()

  const AddStaff = () => {
    if (first_name.length === 0) {
      toast.warning('Please enter first name')
    } else if (last_name.length === 0) {
      toast.warning('Please enter last name')
    } else if (mobile_no.length === 0) {
      toast.warning('Please enter mobile Number')
    } else if (email.length === 0) {
      toast.warning('Please enter email')
    } else if (password.length === 0) {
      toast.warning('Please enter password')
    } else if (confirmPassword.length === 0) {
      toast.warning('Please confirm your password')
    } else if (password !== confirmPassword) {
      toast.warning('Password does not match')
    } else if (dept_id === 0) {
      toast.warning('dept_no does not match') 
    } else if (salary < 7000) {
      toast.warning('Salary is below than Basic Salary') 
    } else if (role.length == 0) {
      toast.warning('Please select appropriate role from below list') 
    } else {
      const body = {
        first_name,
        last_name,
        mobile_no,
        email,
        password,
        dept_id,
        salary,
        role,
      }

      // url to call the api
      const url = `${URL}/admin/S_signup`
      // http method: post
      // body: contains the data to be sent to the API
      const options = {
        method: 'POST',
        headers: { 'token': token },
        data : body,
        url,
      };
      axios(options).then((response) => {
        // get the data from the response
        const result = response.data
        console.log(result)
        if (result['status'] === 'success') {
          toast.success(`Successfully signed up ${first_name}${' '}${last_name} by [ ${sessionStorage.getItem('first_name')} : (${'role'}) ]`)

          // navigate to the signin page
          navigate('/administratoraddress')
        } else {
          toast.error(result['error'])
        }
      })
    }
  }

  const handlechange = () => {
    navigate('/adminhome')
  }

  const loaddeptlist = () => {
    const url = `${URL}/department/D_deptnamelist`

    const options = {
      method: 'GET',
      headers: { 'token': token },
      url,
    };
    axios(options).then((Response) => {
      const result = Response.data
      if(result.status === 'success')
      {
          console.log(result.data)
          toast.success('fetched')
          setDeptlist(result.data)
      }
    })
}

useEffect((e) => {
    if(sessionStorage.getItem('loginStatus') != 1)
    {
        navigate('/administratorsignin')
    }
    loaddeptlist()
},[])

  return (
  <div style={{color:'white'}}>
    <AdminNavbar />
    <div id='wholepage' style={{backgroundImage:`url('https://personalitymeasurement.com/wp-content/uploads/2016/06/StockSnap_XZHBQOR9GM.jpg')`,opacity:'0.9',backgroundRepeat:'no-repeat',backgroundAttachment:'fixed',backgroundSize:'100% 120%'}}>
      <div className="row">
        <div className="col" id='timeline'>
        </div>
        <div className="col" style={{padding:'7% 0 7% 1%',margin:'0 3% 0 0'}}>
          <div className="form" id='form' style={{border:'1px solid white'}}><br />
          <h1 id='fontcolorH1'>Administrator Signup</h1>
            <div className="mb-3">
              <label htmlFor="" className="label-control">
                First Name
              </label>
              <input
                onChange={(e) => {
                  setFirst_name(e.target.value)
                }}
                type="text"
                className="form-control"
              />
            </div>

            <div className="mb-3">
              <label htmlFor="" className="label-control">
                Last Name
              </label>
              <input
                onChange={(e) => {
                  setLast_name(e.target.value)
                }}
                type="text"
                className="form-control"
              />
            </div>

            <div className="mb-3">
              <label htmlFor="" className="label-control">
                Mobile No.
              </label>
              <input
                onChange={(e) => {
                  setMobile_no(e.target.value)
                }}
                type="text"
                className="form-control"
              />
            </div>

            <div className="mb-3">
              <label htmlFor="" className="label-control">
                Email Address
              </label>
              <input
                onChange={(e) => {
                  setEmail(e.target.value)
                }}
                type="text"
                className="form-control"
              />
            </div>

            <div className="mb-3">
              <label htmlFor="" className="label-control">
                Salary
              </label>
              <input
                onChange={(e) => {
                  setSalary(e.target.value)
                }}
                type="number"
                className="form-control"
              />
            </div>

            <Row  className="mb-3">
            <Form.Group as={Col} xs={5}>
                <Form.Label >Dept_name</Form.Label>
            </Form.Group>
            <Form.Group as={Col} xs={7}>
                <Form.Select onChange={(e) => setDept_id(e.target.value)}>
                    <option>...other</option>
                    {deptlist.map((e) => {
                        return(
                          <option value={e.dept_id}>{e.dept_name}</option>
                        )
                    })}
                </Form.Select>
            </Form.Group>
            </Row>

            <Row>
              <Form.Group as={Col} xs={5}>
              <Form.Label>Organizational Role</Form.Label>
              </Form.Group>

              <Form.Group as={Col} xs={7}>
                  <Form.Select onChange={(e) => setRole(e.target.value)}>
                  <option>...select role</option>
                  <option>admin</option>
                  <option>worker</option>
                  </Form.Select>
              </Form.Group>
            </Row>

            <br />
            <div className="mb-3">
              <div>
                <Link to="/adminsistratorsignin">Signin here</Link>
              </div>
              <Row>
                  <Form.Group as={Col} xs={4}>
                    <button className="btn btn-success"  onClick={(e) => { AddStaff()}}>
                      Add Employee
                    </button>
                  </Form.Group>

                  <Form.Group as={Col} xs={4}>
                  </Form.Group>

                  <Form.Group as={Col} xs={4}>
                    <button onClick={() => handlechange()} className="btn btn-danger">
                      Cancle Process
                    </button>
                  </Form.Group>
                </Row>
              <br />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  )
}

export default AdministratorSignup
