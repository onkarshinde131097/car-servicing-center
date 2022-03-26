import React from 'react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import axios from 'axios'
import { useNavigate } from 'react-router'
import { URL } from '../../../config'
import './index.css'

const AdminSignin = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const navigate = useNavigate()

  const Staff_Signin = () => {
    if(email.length === 0) {
      toast.warning('please enter email')
    } else if (password.length === 0) {
      toast.warning('please enter password')
    } else {
      const body = {
        email,
        password,
      }
// url to make signin api call
      const url = `${URL}/admin/S_signin`

      // make api call using axios
      axios.post(url,body).then((response) => {
        // get the server result
        const result = response.data
        console.log(result)
        if (result['status'] == 'success') {
          toast.success('Welcome to the application')

          // get the data sent by server
          const { staff_id,email,mobile_no,first_name,last_name,role,dept_id } = result['data']

          // persist the logged in user's information for future use
          sessionStorage['staff_id'] = staff_id
          sessionStorage['email'] = email
          sessionStorage['mobile_no'] = mobile_no
          sessionStorage['first_name'] = first_name
          sessionStorage['last_name'] = last_name
          sessionStorage['role'] = role
          sessionStorage['dept_id'] = dept_id
          sessionStorage['loginStatus'] = 1

          if(role == 'Admin')
          {
            // navigate to home component
            navigate('/adminhome')
          }
          else
          {
            // navigate to home component
            navigate('/workerhome')
          }
        } else {
          toast.error('Invalid user name or password')
        }
      })
    }
      
  }

  return (
    <div id='wholepage'>
      <h1 id='fontcolorH1'>Administrator Signin</h1>
      <div className="row">
        <div className="col"></div>
        <div className="col">
          <div className="form">
            <div className="mb-3">
              <label htmlFor="" className="label-control" id='fontcolor'>
                Email address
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
                Password
              </label>
              <input
                onChange={(e) => {
                  setPassword(e.target.value)
                }}
                type="password"
                className="form-control"
              />
            </div>

            <div className="mb-3">
              <div>
                <Link to="/adminsistratorsignup">Add Admin/Worker</Link>
              </div>
              <button onClick={Staff_Signin} className="btn btn-primary">
              Staff_Signin
              </button>
            </div>
          </div>
        </div>
        <div className="col" id='end'></div>
      </div>
    </div>
  )
}

export default AdminSignin