import React from 'react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import axios from 'axios'
import { useNavigate } from 'react-router'
import './index.css'
import { URL } from './../../../config';
import CustomerNavbar from '../../../component/Navbar/CustomerNavbar/CustomerNavbar'




const Signin = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const navigate = useNavigate()

  const signinUser = () => {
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
      const url = `${URL}/customer/C_signin`

      // make api call using axios
      axios.post(url,body).then((response) => {
        // get the server result
        const result = response.data
        console.log(result)
        if (result['status'] === 'success') {
          toast.success('Welcome to the application')

          // get the data sent by server
          const { customer_id,email,mobile_no,first_name,last_name } = result['data']

          // persist the logged in user's information for future use
          sessionStorage['customer_id'] = customer_id
          sessionStorage['email'] = email
          sessionStorage['mobile_no'] = mobile_no
          sessionStorage['first_name'] = first_name
          sessionStorage['last_name'] = last_name
          sessionStorage['loginStatus'] = 1

          // navigate to home component
          navigate('/home')
        } else {
          toast.error('Invalid user name or password')
        }
      })
    }
  }

  return (
    <div id='wholepage'>
      <CustomerNavbar />
      <h1 id='fontcolorH1'>Signin</h1>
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
              <div id='fontcolor'>
                No account yet? <Link to="/signup" id='link'>Signup here</Link>
              </div>
              <button onClick={signinUser} className="btn btn-primary"  id='fontcolor'>
                Signin
              </button>
            </div>
          </div>
        </div>
        <div className="col" id='end'></div>
      </div>
    </div>
  )
}

export default Signin