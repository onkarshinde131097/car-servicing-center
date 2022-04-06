import React from 'react'
import axios from 'axios'
import ServiceCard from './../../../../component/cards/ServiceCard';
import { URL } from '../../../../config';
import { toast } from 'react-toastify';
import { useState,useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useNavigate } from 'react-router'
import AdminNavbar from './../../../../component/Navbar/AdminNavbar/AdminNavbar';
import Sessioncustomerbox from '../../../../component/Sessions/Sessioncustomerbox';
import Sessioncworkdatabox from './../../../../component/Sessions/Sessioncworkbox';
import Sessionpworkdatabox from './../../../../component/Sessions/Sessionpworkbox';
import Sessionvehiclebox from './../../../../component/Sessions/Sessionvehiclebox';
import { Row, Col } from 'react-bootstrap';

function AdminHome() {
  const [thumbnail, setThumbnail] = useState(undefined)
  const staff_id = sessionStorage.staff_id
  const navigate = useNavigate()

  const AddImageToDB = () => {
    if (!thumbnail) {
      toast.warning('please select Image to upload..')
    } else {
      const data = new FormData()
      data.append('image', thumbnail)
      data.append('staff_id',staff_id)

      // url to make signin api call
      const url = `${URL}/A_updateprofileimage`

      // make api call using axios
      let token = localStorage.getItem('token')
        console.log(token);
        const options = {
            method: 'POST',
            headers: { 'token': token },
            data,
            url,
        };
        axios(options).then((response) => {
        // get the server result
        const result = response.data
        console.log(result)
        if (result['status'] == 'success') {
          toast.success('Picture Added...')
          navigate('/profileshowadmin')
        } else {
          toast.error('Invalid selection of image...')
        }
      })
    }
  }

  useEffect((e) => {
    if(sessionStorage.getItem('loginStatus') != 1)
    {
        navigate('/administratorsignin')
    }
  },[])

  return (
    <div>
        <AdminNavbar />
        <br />
        <Row>
          <Col xs={3}><Sessioncustomerbox /></Col>
          <Col xs={3}><Sessioncworkdatabox /></Col>
          <Col xs={3}><Sessionpworkdatabox /></Col>
          <Col xs={3}><Sessionvehiclebox /></Col>
        </Row>
        <br />
        <div className="mb-3">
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

        <Link to="/profileshowadmin">
          <a className="btn btn-warning">Back</a>
        </Link>
      </div>
      </div>
      <div>
        <ServiceCard />
      </div><br />
    </div>
  )
}

export default AdminHome

