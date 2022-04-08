import React, { useEffect } from 'react'
import { useState } from 'react';
import { useNavigate } from 'react-router'
import axios from 'axios'
import { URL } from '../../config';
import { toast } from 'react-toastify';
import { Link } from 'react-router-dom';
import MappingImage from './../Administration_panel/Admin/ImageReflect/MappingImage';
import { Form, Col, Row } from 'react-bootstrap';

function ProfileImageUpdate() {
    const [thumbnail1, setThumbnail1] = useState(undefined)
    const [thumbnail2, setThumbnail2] = useState(undefined)
    const staff_id = sessionStorage.getItem('staff_id')
    const customer_id = sessionStorage.getItem('customer_id')
    const [profile, setProfile] = useState([])
    const navigate = useNavigate()
  
    const updateprofileimage = () => {
      if (!thumbnail1) {
        toast.warning('please select Image to upload..')
      } 
      else if(sessionStorage.getItem('staff_id')) {
        const data = new FormData()
        data.append('image', thumbnail1)
        data.append('staff_id',staff_id)
  
        // url to make signin api call
        const url = `${URL}/S_updateprofileimage/${staff_id}`
  
        // make api call using axios
        axios.put(url,data).then((response) => {
          // get the server result
          const result = response.data
          console.log(result)
          if (result['status'] == 'success') {
            toast.success('Picture Added...')
            navigate('/profiledetailsadministrator')
          } else {
            toast.error('Invalid selection of image...')
          }
        })
      } else {
        const data = new FormData()
        data.append('image', thumbnail1)
        data.append('customer_id',customer_id)
  
        // url to make signin api call
        const url = `${URL}/C_updateprofileimage/${customer_id}`
  
        // make api call using axios
        axios.put(url,data).then((response) => {
          // get the server result
          const result = response.data
          console.log(result)
          if (result['status'] == 'success') {
            toast.success('Picture Added...')
            navigate('/customerprofiledetails')
          } else {
            toast.error('Invalid selection of image...')
          }
        })
      }
    }
    
    const updateprofiledocument = () => {
      if (!thumbnail2) {
        toast.warning('please select Image to upload..')
      } 
      else if(sessionStorage.getItem('staff_id')) {
        const data = new FormData()
        data.append('image', thumbnail2)
        data.append('staff_id',staff_id)
  
        // url to make signin api call
        const url = `${URL}/S_updateprofileimage/${staff_id}`
  
        // make api call using axios
        axios.put(url,data).then((response) => {
          // get the server result
          const result = response.data
          console.log(result)
          if (result['status'] == 'success') {
            toast.success('Picture Added...')
            navigate('/profiledetailsadministrator')
          } else {
            toast.error('Invalid selection of image...')
          }
        })
      }
    }

    useEffect(() => {
      if(sessionStorage.getItem('loginStatus') != 1)
      {
          navigate('/signin')
      }
      console.log(`Profile component got loaded`)
      getProfile()
    }, [])

    const getProfile = () => {
      if(sessionStorage.getItem('staff_id'))
      {
        axios.get(`${URL}/S_profilephoto/${sessionStorage.getItem('staff_id')}`).then((response) => {
            const result = response.data
            if (result.status == 'success') {
                console.log(result);
                toast.success('datafetched successfully...')
                setProfile(result.data)
            } else {
                console.log(result);
                toast.warning('kuch to gadbad hain daya...')
            }
        })
      }
      else
      {
        axios.get(`${URL}/C_profilephoto/${sessionStorage.getItem('customer_id')}`).then((response) => {
          const result = response.data
          if (result.status == 'success') {
              console.log(result);
              toast.success('datafetched successfully...')
              setProfile(result.data)
          } else {
              console.log(result);
              toast.warning('kuch to gadbad hain daya...')
          }
        })
      }
    }

    
  return (
    <div>
        {/* {sessionStorage.getItem('customer_id') ?
        <CustomerNavbar />
        :
        <>
          { sessionStorage.getItem('role') == 'admin' ?
          <AdminNavbar />
          :
          <WorkerNavbar />
          }
        </>
        } */}
        <Row style={{margin:'1%',padding:'2%'}}>
          <Col>
          {profile.map((profile) =>{
            return <MappingImage profile={profile} />
          })}
        <Form.Group as={Col} xs={10}>
        <div className="mb-3">
            <label htmlFor="">Thumbail</label>
            <input
                onChange={(e) => {
                    setThumbnail1(e.target.files[0])
                }}
                accept="image/*"
                type="file"
                className="form-control"
            />
        </div>
        </Form.Group>
        <div className="mb-3">
            <button onClick={() => updateprofileimage()} className="btn btn-success" style={{marginRight:'2%'}}>
                Save Profile
            </button>
            <Link to="/adminhome">
              <a className="btn btn-warning">Cancle Process</a>
            </Link>
        </div>
        </Col>
        <Col>
        {profile.map((profile) =>{
            return <MappingImage profile={profile} />
          })}
        <Form.Group as={Col} xs={10}>
        <div className="mb-3">
            <label htmlFor="">Thumbail</label>
            <input
                onChange={(e) => {
                    setThumbnail2(e.target.files[0])
                }}
                accept="image/*"
                type="file"
                className="form-control"
            />
        </div>
        </Form.Group>
        <div className="mb-3">
            <button onClick={() => updateprofiledocument()} className="btn btn-success" style={{marginRight:'2%'}}>
                Save Profile
            </button>
            <Link to="/adminhome">
              <a className="btn btn-warning">Cancle Process</a>
            </Link>
        </div>
        </Col>
        </Row>
    </div>
  )
}

export default ProfileImageUpdate