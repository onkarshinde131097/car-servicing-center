import React, { useEffect } from 'react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import axios from 'axios'
import { useNavigate } from 'react-router'
import { URL } from '../../../config'
import './index.css'
import { Form, Col } from 'react-bootstrap';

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

const AdminSignin = () => {
  const [data, setData] = useState([])
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [flag, setFlag] = useState(false)
  const [token, setToken] = useState('')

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
          toast.success(result.data.user.first_name+' '+result.data.user.last_name+', Welcome to the MIS ')
          toast.info('Please check your Signed mail and paste token here..')
          setFlag(true)
          setData(response.data)
        } else {
          toast.error('Invalid user name or password')
        }
      })
    }
      
  }

  const Authentication = () => {
    console.log('token : ');
    console.log(data.data.token);
    if(token.length === data.data.token.length)
    {
      toast.success('Welcome to the Vehicle Service Center')
      // get the data sent by server
      const { staff_id, email, mobile_no, first_name, last_name, role, dept_id, } = data.data['user']
      // persist the logged in user's information for future use
      sessionStorage['staff_id'] = staff_id
      sessionStorage['email'] = email
      sessionStorage['mobile_no'] = mobile_no
      sessionStorage['first_name'] = first_name
      sessionStorage['last_name'] = last_name
      sessionStorage['role'] = role
      sessionStorage['dept_id'] = dept_id
      sessionStorage['loginStatus'] = 1
      localStorage['token'] = data.data.token

      if(role == 'admin')
      {
        // navigate to home component
        window.location.reload()
        navigate('/adminhome')
      }
      else
      {
        // navigate to home component
        window.location.reload()
        navigate('/workerhome')
      }
    }
    else
    {
      console.log('....');
      toast.error('token is inavlid, Please try again')
      setFlag(false)
    }
  }

  useEffect((e) => {
    if(sessionStorage.getItem('loginStatus') == 1)
    {
      if(sessionStorage.getItem('role') == 'admin')
      {
        navigate('/adminhome')
      }
      else
      {
        navigate('/workerhome')
      }
    }
  },[])
  
  return (
    <div>
    { flag == false ?
  <div style={{color:'white'}}>
    <div id='wholepage' style={{backgroundImage:`url('https://wallpaperboat.com/wp-content/uploads/2019/10/gentleman-09.jpg')`,opacity:'0.8',backgroundRepeat:'no-repeat',backgroundAttachment:'fixed',backgroundSize:'100% 100%'}}>
      <div className="row">
        <div className="col"></div>
        <div className="col" style={{padding:'7% 1% 7% 1%',margin:'1%'}}>
          <div style={{border:'2px solid white',padding:'5%',margin:'2% 10% 2% 10%'}}>
          <h1 id='fontcolorH1'>Administrator Signin</h1>
            <div className="mb-3">
              <label htmlFor="" className="label-control">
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
              <label htmlFor="" className="label-control">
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
                <Link to="/administratorsignup">Add Employee</Link>
              </div><br />
              <button onClick={Staff_Signin} className="btn btn-primary">
              Staff_Signin
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  :
  <div style={{color:'white'}}>
  <div id='wholepage' style={{backgroundImage:`url('https://wallpaperboat.com/wp-content/uploads/2019/10/gentleman-09.jpg')`,opacity:'0.8',backgroundRepeat:'no-repeat',backgroundAttachment:'fixed',backgroundSize:'100% 100%'}}>
    <div className="row">
      <div className="col"></div>
      <div className="col" style={{padding:'7% 1% 7% 1%',margin:'1%'}}>
        <div style={{border:'2px solid white',padding:'5%',margin:'2% 10% 2% 10%'}}>
        <h1 id='fontcolorH1'>Administrator Signin</h1>

            <div className="mb-3">
              <label htmlFor="" className="label-control" style={styles.heading2}>
                Token
              </label>
            </div>
            <Form.Group as={Col}> 
              <Form.Label><b>Enter New Reply</b></Form.Label>
              <Form.Control as="textarea" rows={5} onChange={(e) => setToken(e.target.value)}/>
            </Form.Group>
          <br />
          <div className="mb-3">
            <button onClick={() => Authentication()} className="btn btn-primary">
            Staff_Validate
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
}
  </div>
  )
}

export default AdminSignin