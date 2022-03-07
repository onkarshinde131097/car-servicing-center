import React from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'
import { useState } from 'react'
import { URL } from './../../../config';
import { useNavigate } from 'react-router'
import { toast } from 'react-toastify'

import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css'

const AdministratorSignup = () => {
  const [first_name, setFirst_name] = useState('')
  const [last_name, setLast_name] = useState('')
  const [mobile_no, setMobile_no] = useState('')
  const [email, setEmail] = useState('')
  const [password] = useState('master')
  const [confirmPassword] = useState('master')
  const [dept_id, setDept_id] = useState(0)
  const [salary, setSalary] = useState(7000)

  // used to navigate from one component to another
  const navigate = useNavigate()

  const AddWorker = () => {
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
    } else {
      const body = {
        first_name,
        last_name,
        mobile_no,
        email,
        password,
        dept_id,
        salary,
      }

      // url to call the api
      const url = `${URL}/worker/W_signup`

      // http method: post
      // body: contains the data to be sent to the API
      axios.post(url, body).then((response) => {
        // get the data from the response
        const result = response.data
        console.log(result)
        if (result['status'] === 'success') {
          toast.success('Successfully signed up New Admin')

          // navigate to the signin page
          navigate('/address')
        } else {
          toast.error(result['error'])
        }
      })
    }
  }

  const AddAdmin = () => {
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
    } else {
      const body = {
        first_name,
        last_name,
        mobile_no,
        email,
        password,
        dept_id,
        salary,
      }

      // url to call the api
      const url = `${URL}/admin/A_signup`
      // http method: post
      // body: contains the data to be sent to the API
      axios.post(url, body).then((response) => {
        // get the data from the response
        const result = response.data
        console.log(result)
        if (result['status'] === 'success') {
          toast.success('Successfully signed up New Worker')

          // navigate to the signin page
          navigate('/address')
        } else {
          toast.error(result['error'])
        }
      })
    }
  }

  return (
    <div id='wholepage'>
      <div className="row">
        <div className="col" id='timeline'>
        </div>
        <div className="col">
          <div className="form" id='form'>
          <h1 id='fontcolorH1'>Administrator Signup</h1>
            <div className="mb-3">
              <label htmlFor="" className="label-control"  id='fontcolor'>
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
              <label htmlFor="" className="label-control"  id='fontcolor'>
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
              <label htmlFor="" className="label-control"  id='fontcolor'>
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
              <label htmlFor="" className="label-control"  id='fontcolor'>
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
              <label htmlFor="" className="label-control"  id='fontcolor'>
                Dept_No
              </label>
              <input
                onChange={(e) => {
                  setDept_id(e.target.value)
                }}
                type="number"
                className="form-control"
              />
            </div>

            <div className="mb-3">
              <label htmlFor="" className="label-control"  id='fontcolor'>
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

            <div className="mb-3">
              <div  id='fontcolor'>
                <Link to="/adminsistratorsignin"><span id='link'>Signin here</span></Link>
              </div>
              <button onClick={AddAdmin} className="btn btn-success"  id='button'>
              Add_Admin
              </button>
                
              <button onClick={AddWorker} className="btn btn-warning"  id='button'>
              Add_Worker
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdministratorSignup
