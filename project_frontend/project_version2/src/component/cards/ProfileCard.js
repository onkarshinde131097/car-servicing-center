import React from 'react'
import { Card,Col } from 'react-bootstrap'
import { CardActionArea } from '@mui/material';
import { useNavigate } from 'react-router';
import { URL } from './../../config';

function WorkerProfileCard({data}) {
  const navigate = useNavigate() 
  
  return (
      <Col style={{padding:'20px' }}>
        <Card>
          <CardActionArea onClick={() => {navigate('/workerprofiledetails', { state: { data: data } })}}>
            <Card.Body>
              <Card.Title>{data.first_name}{' '}{data.last_name}</Card.Title>
            </Card.Body>
            <Card.Img variant="top" src={`${URL}/` + data.profile_photo} style={{width:'100%',height:'400px', padding:'20px' }}/>
            <Card.Body>
              <hr />
              <Card.Text>Staff_Id : <b>{data.staff_id}</b></Card.Text>
              <Card.Text>Dept_Id : <b>{data.dept_id}</b></Card.Text>
              <Card.Text>Email : <b>{data.email}</b></Card.Text>
              <Card.Text>Mobile_No : <b>{data.mobile_no}</b></Card.Text>
              <Card.Text>Role : <b>{data.role}</b></Card.Text>
            </Card.Body>
          </CardActionArea>
        </Card>
      </Col>
    )
}

export default WorkerProfileCard