import React, { useEffect } from 'react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import axios from 'axios'
import { useNavigate } from 'react-router'
import { URL } from './../../../config';

const styles = {
  heading1 : {
      fontFamily: 'Dancing Script',
      fontSize: '3em',
      Display: 'flex',
      fontWidth: '100%',
      fontWeight:'bolder',
      textShadow: '5px 10px 10px black',
      color:'white',
  },
  heading2 : {
    fontSize: '1.5em',
    Display: 'flex',
    fontWidth: '100%',
    fontWeight:'bolder',
    textShadow: '5px 10px 10px black',
    color:'white',
},
  heading3 : {
    fontFamily: 'Dancing Script',
    textAlign: 'center',
    fontSize: '3em',
    Display: 'flex',
    fontWidth: '100%',
    fontWeight:'bolder',
    textShadow: '5px 5px 10px gray',
    color:'black',
  },
}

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
          toast.success(result.data.user.first_name+' '+result.data.user.last_name+', Welcome to the Vehicle Service Center')
          console.log(result);
          // get the data sent by server
          const { customer_id,email,mobile_no,first_name,last_name } = result.data['user']

          // persist the logged in user's information for future use
          sessionStorage['customer_id'] = customer_id
          sessionStorage['email'] = email
          sessionStorage['mobile_no'] = mobile_no
          sessionStorage['first_name'] = first_name
          sessionStorage['last_name'] = last_name
          sessionStorage['loginStatus'] = 1
          localStorage['token'] = result.data['token']
          // navigate to home component

          if(result.data.user.add_id)
          {
            navigate('/home')
          }
          else
          {
            navigate('/address')
          }
        } else {
          toast.error('Invalid user name or password')
        }
      })
    }
  }

  useEffect((e) => {
    if(sessionStorage.getItem('loginStatus') == 1)
    {
      navigate('/home')
    }
  },[])

  return (
    <div id='wholepage'>
      <div style={{backgroundImage:`url('https://helpx.adobe.com/content/dam/help/en/dimension/using/cgi-3d-lighting-tips-techniques/jcr_content/main-pars/image/image11.gif')`,backgroundRepeat:'no-repeat',backgroundAttachment:'scroll',backgroundSize:'100% 100%',backgroundOrigin:'content-box'}}>
      <div className="row">
        <div className="col"></div>
        {/* <div className="col"></div> */}
        <div className="col" style={{border:'3px solid white',borderLeft:'none',borderRight:'none',borderRadius:'20px',color:'ThreeDDarkShadow',opacity:'5',padding:'1% 5% 1% 5%',margin:'15% 5% 15% 20%'}}>
          <div className="form">
          <h1 style={styles.heading1}>Signin</h1>
            <div className="mb-3">
              <label htmlFor="" className="label-control" style={styles.heading2}>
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
              <label htmlFor="" className="label-control" style={styles.heading2}>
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
                No account yet? <Link to="/signup" className='btn btn-link'>Signup here</Link>
              </div>
              <button onClick={signinUser} className="btn btn-primary">
                Signin
              </button>
            </div>
          </div>
        </div>
      </div>
      </div>
    </div>
  )
}

export default Signin