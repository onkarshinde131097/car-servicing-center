import React from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'
import { useState } from 'react'
import { useNavigate } from 'react-router'
import { toast } from 'react-toastify'
import 'bootstrap/dist/css/bootstrap.min.css';
import CustomerNavbar from '../../../component/Navbar/CustomerNavbar/CustomerNavbar';
import CustomizedTimeline from '../../../component/timeline/timelineMap';
import { URL } from './../../../config';

const Signup = () => {
  const [first_name, setFirst_name] = useState('')
  const [last_name, setLast_name] = useState('')
  const [mobile_no, setMobile_no] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  // used to navigate from one component to another
  const navigate = useNavigate()

  const signupUser = () => {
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
    } else {
      const body = {
        first_name,
        last_name,
        mobile_no,
        email,
        password,
      }

      // url to call the api
      const url = `${URL}/customer/C_signup`

      // http method: post
      // body: contains the data to be sent to the API
      axios.post(url, body).then((response) => {
        // get the data from the response
        const result = response.data
        console.log(result)
        if (result['status'] === 'success') {
          toast.success('Successfully signed up new user')

          // navigate to the signin page
          navigate('/signin')
        } else {
          toast.error(result['error'])
        }
      })
    }
  }

  return (
    <div id='wholepage' style={{backgroundImage:`url('https://www.capco.com/-/media/CapcoMedia/Capco-2/V2-Hero-Banners/Personal-Finance-Management-PFM-A-Race-For-Primary-Customer-Relation-Ownership.ashx')`,backgroundRepeat:'no-repeat',backgroundAttachment:'fixed',backgroundSize:'100% 100%'}}>
      <CustomerNavbar />
      <div className="row">
        <div className="col" id='timeline'  style={{padding:'10% 1% 10% 1%',margin:'1%'}}>
          <CustomizedTimeline Signup = {{ fontSize : '1000' }}/>
        </div>
        <div className="col" style={{padding:'10% 1% 10% 1%',margin:'1%'}}>
          <div className="form" id='form' style={{border:'1px solid white'}}>
          <h1 id='fontcolorH1'>Signup</h1>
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
              <label htmlFor="" className="label-control"  id='fontcolor'>
                Confirm Password
              </label>
              <input
                onChange={(e) => {
                  setConfirmPassword(e.target.value)
                }}
                type="password"
                className="form-control"
              />
            </div>

            <div className="mb-3">
              <div  id='fontcolor'>
                Already have an account? <Link to="/signin"><span id='link'>Signin here</span></Link>
              </div>
              <button onClick={signupUser} className="btn btn-warning"  id='fontcolor'>
                Signup
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Signup
