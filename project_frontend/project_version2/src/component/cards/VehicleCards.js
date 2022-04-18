import React from 'react'
import { Card,Col } from 'react-bootstrap'
import { CardActionArea } from '@mui/material';
import { useNavigate } from 'react-router';
import { URL } from './../../config';

function VehicleCard({data}) {
  const navigate = useNavigate()

  function loadProfileData(data){
      navigate('/wokerpickupdropstatus',{state : {vehicle_id : data}})
  }

  return (
      <Col style={{padding:'20px'}}>
        <Card style={{background:'white'}}>
        <CardActionArea onClick={()=>{loadProfileData(data.vehicle_id)}}>
        <Card.Body>
            <Card.Title>{data.vehicle_id} : {data.cust_fname}{' '}{data.cust_lname}</Card.Title>
        </Card.Body>
          <Card.Img variant="top" src={`${URL}/` + data.vehicle_pic}/>
          <Card.Body>
            <hr />
            <Card.Text>customer_id : <b>{data.customer_id}</b></Card.Text>
            <Card.Text>rto_reg_no : <b>{data.rto_reg_no}</b></Card.Text>
            <Card.Text>company_name : <b>{data.company_name}</b></Card.Text>
            <Card.Text>model : <b>{data.model}</b></Card.Text>
            <Card.Text>pick_up_status : <b>{data.pick_up_status}</b></Card.Text>
            <Card.Text>drop_status : <b>{data.drop_status}</b></Card.Text>
          </Card.Body>
          </CardActionArea>
        </Card>
      </Col>
    )
}

export default VehicleCard