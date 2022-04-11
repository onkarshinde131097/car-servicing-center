import React, { useEffect } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify';
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { URL } from './../../../config';
import { useNavigate, useLocation } from 'react-router';
import { Row, Form, Col } from 'react-bootstrap';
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

function Updateservice() {
    const { state } = useLocation()
    const { data } = state
    console.log(data);
    const [thumbnail, setThumbnail] = useState('')
    const [service_id, setService_Id] = useState(0)
    const [service_name, setService_name] = useState('')
    const [service_description, setService_description] = useState('')
    const [service_cost, setService_cost] = useState(0)
    const [flag, setFlag] = useState(false)

    const navigate = useNavigate()

    let token = localStorage.getItem('token')
    console.log(token);
    
    const AddImageToDB = () => {
      if (!thumbnail) {
        toast.warning('please select Image to upload..')
      } else {
        const data = new FormData()
        data.append('image', thumbnail)
        data.append('service_id',service_id)
  
        // url to make signin api call
        const url = `${URL}/S_updateserviceimage`
  
        // make api call using axios
        const options = {
          method: 'PUT',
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
          } else {
            toast.error('Invalid selection of image...')
          }
        })
      }
    }

    const Addservicedetails = () => {
      if (!thumbnail) {
        toast.warning('please select Image to upload..')
      } else if (service_cost === 0) {
        toast.warning('please enter price to upload..')
      } else if (service_description.length === 0) {
        toast.warning('please enter service_description to upload..')
      } else if (service_name.length === 0) {
        toast.warning('please enter service name to upload..')
      } else if (service_name.length === 0) {
        toast.warning('please enter service name to upload..')
      } else {
        const data = new FormData()
        data.append('image', thumbnail)
        data.append('service_name',service_name)
        data.append('service_description',service_description)
        data.append('service_cost',service_cost)
  
        // url to make signin api call
        const url = `${URL}/S_addservice`
  
        // make api call using axios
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
          } else {
            toast.error('Invalid selection of image...')
          }
        })
      }
    }

    // const getServices = () => {
    //   const url = `${URL}/admin/S_getservices/${service_id}`
    //   const options = {
    //       method: 'GET',
    //       headers: { 'token': token },
    //       url,
    //   };
    //   axios(options).then((response) => {
    //       const result = response.data
    //       if (result.status == 'success') {
    //           console.log(result);
    //           toast.success('datafetched successfully...')
    //           setServices(result.data)
    //       } else {
    //           console.log(result);
    //           toast.warning('kuch to gadbad hain daya...')
    //       }
    //   })
    // }

    useEffect((e) => {
      if(sessionStorage.getItem('loginStatus') != 1)
      {
          navigate('/signin')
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
                      <h1 style={styles.heading2}>Service Buckets</h1>
                      </Typography>
                    </CardContent>
                  </Box>
                </CardActionArea>
            </Card>
        <br />
        <div style={{padding:'0 10% 2% 10%'}}>
        {/* <Row className="mb-3">
          <Form.Group as={Col} xs={2}> 
            <button onClick={() => setFlag(!flag)} className="btn btn-warning">
              Edit_Service_Details
            </button>
          </Form.Group>
        </Row> */}
        { data ?
          <Row className="mb-3">
            <Form.Group as={Col} xs={4}> 
                <Form.Label style={{fontSize:'150%'}}><b>Service_Id</b></Form.Label>
                <Form.Control type="text" onChange={(e) => setService_Id(e.target.value)} defaultValue={data.service_id} /><br />
            </Form.Group>
          </Row>
          :
          <></>
        }
          <div className="mb-3">
            <Form.Label style={{fontSize:'150%'}}><b>Thumbail :</b></Form.Label>
          <input
            onChange={(e) => {
              setThumbnail(e.target.files[0])
            }}
            accept="image/*"
            type="file"
            className="form-control"
          />
          </div>
          <img src={'http://localhost:4000/' + data.service_image} alt={data.service_image} height={600} width={1000} style={{padding:'2%',border:'1px solid black'}}/>
          <Row className="mb-3">
            <Form.Group as={Col} xs={6}> 
                <Form.Label style={{fontSize:'150%'}}><b>Service Name</b></Form.Label>
                <Form.Control type="text"
                onChange={(e) => setService_name(e.target.value)}
                defaultValue={data.service_name}
                />
            </Form.Group>

            <Form.Group as={Col} xs={6}> 
                <Form.Label style={{fontSize:'150%'}}><b>Service Cost</b></Form.Label>
                <Form.Control type="number" 
                onChange={(e) => setService_cost(e.target.value)}
                defaultValue={data.service_cost}
                />
            </Form.Group>
          </Row>

            <Row className="mb-3">
                <Form.Group as={Col}> 
                    <Form.Label style={{fontSize:'150%'}}><b>Service Description</b></Form.Label>
                    <Form.Control as="textarea" rows={5} onChange={(e) => setService_description(e.target.value)} style={{background:'white'}} defaultValue={data.service_description} />
                </Form.Group>
            </Row>
          <Row className="mb-3">
            { !data ?
            <>
              <Form.Group as={Col} xs={2}> 
                <button onClick={() => Addservicedetails()} className="btn btn-success">
                  Add_Service_Details
                </button>
              </Form.Group>
            </>
            :
            <>
              <Form.Group as={Col} xs={3}> 
                <button onClick={() => AddImageToDB()} className="btn btn-success">
                  Update_Service_Details
                </button>
              </Form.Group>
            </>
            }

              <Form.Group as={Col} xs={1} style={{marginLeft:'1%'}}> 
                <button onClick={() => navigate('/showservices')} className="btn btn-danger">
                  Back
                </button>
              </Form.Group>
          </Row>
        </div>
      </div>
    )
  }
  

export default Updateservice