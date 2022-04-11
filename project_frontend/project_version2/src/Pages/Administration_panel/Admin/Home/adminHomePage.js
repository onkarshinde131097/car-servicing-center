import React from 'react'
import ServiceCard from './../../../../component/cards/ServiceCard';
// import axios from 'axios'
// import { URL } from '../../../../config';
import { useNavigate } from 'react-router'
// import { toast } from 'react-toastify';
import { useState,useEffect } from 'react'
import { Link } from 'react-router-dom'
import Sessioncustomerbox from '../../../../component/Sessions/Sessioncustomerbox';
import Sessioncworkdatabox from './../../../../component/Sessions/Sessioncworkbox';
import Sessionpworkdatabox from './../../../../component/Sessions/Sessionpworkbox';
import Sessionvehiclebox from './../../../../component/Sessions/Sessionvehiclebox';
import { Row, Col } from 'react-bootstrap';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import { CardActionArea } from '@mui/material';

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
    fontFamily: 'Dancing Script',
    fontSize: '3em',
    Display: 'flex',
    fontWidth: '100%',
    fontWeight:'bolder',
    textShadow: '5px 5px 10px gray',
    color:'black',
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

function AdminHome() {
  // const [thumbnail, setThumbnail] = useState(undefined)
  // const staff_id = sessionStorage.staff_id
  const navigate = useNavigate()

  // const AddImageToDB = () => {
  //   if (!thumbnail) {
  //     toast.warning('please select Image to upload..')
  //   } else {
  //     const data = new FormData()
  //     data.append('image', thumbnail)
  //     data.append('staff_id',staff_id)

  //     // url to make signin api call
  //     const url = `${URL}/A_updateprofileimage`

  //     // make api call using axios
  //     let token = localStorage.getItem('token')
  //       console.log(token);
  //       const options = {
  //           method: 'POST',
  //           headers: { 'token': token },
  //           data,
  //           url,
  //       };
  //       axios(options).then((response) => {
  //       // get the server result
  //       const result = response.data
  //       console.log(result)
  //       if (result['status'] == 'success') {
  //         toast.success('Picture Added...')
  //         navigate('/profileshowadmin')
  //       } else {
  //         toast.error('Invalid selection of image...')
  //       }
  //     })
  //   }
  // }

  useEffect((e) => {
    if(sessionStorage.getItem('loginStatus') != 1)
    {
        navigate('/administratorsignin')
    }
  },[])

  return (
    <div>
        <br />
          <Card sx={{ display: 'flex' }}>
              <CardActionArea>
                <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                  <CardContent>
                    <Typography component="div" variant="h5">
                    <h1 style={styles.heading2}>Admin Home Page</h1>
                    <h4>{`wel-come ${sessionStorage.getItem('first_name')}${' '}${sessionStorage.getItem('last_name')}`}</h4>
                    </Typography>
                  </CardContent>
                </Box>
              </CardActionArea>
          </Card>
        <br />
        <Row>
          <Col xs={3}><Sessioncustomerbox /></Col>
          <Col xs={3}><Sessioncworkdatabox /></Col>
          <Col xs={3}><Sessionpworkdatabox /></Col>
          <Col xs={3}><Sessionvehiclebox /></Col>
        </Row>
        <br />
        {/* <div className="mb-3">
        <label htmlFor="">Thumbail</label>
        <input
          onChange={(e) => {
            setThumbnail(e.target.files[0])
          }}
          accept="image/*"
          type="file"
          className="form-control"
        />
        <div className="mb-3">
        <button onClick={AddImageToDB} className="btn btn-success">
          Add
        </button>

        <Link to="/profileshowadmin" className="btn btn-warning">
          Back
        </Link>
      </div>
      </div> */}
      <div>
        <ServiceCard />
      </div><br />
    </div>
  )
}

export default AdminHome

