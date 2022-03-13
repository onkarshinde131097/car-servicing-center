import React from 'react'
import { Card,Col } from 'react-bootstrap'
import { CardActionArea } from '@mui/material';
import axios from 'axios';

function VehicleCard({data}) {
    function loadProfileData(data){
        console.log(data.vehicle_id)
    }
   
      
        let pickUp = '';
        if(data.pick_up_status === 'complete')
          {
            pickUp = 'pending';
          }
          else{
            pickUp = 'complete';
          }
          const body = {
            pick_up_status : pickUp ,
            
          }
          console.log({body})
          const url = `${URL}/worker/W_uvehiclepickupstatus/${data.vehicle_id}`
          axios.put(url,body).then((response) => {
              const result = response.data
              console.log(result)
              if (result['status'] == 'success') {
                  console.log(result)
              }else{
                console.log(result)
              }
          })
        

  return (
      <Col style={{padding:'20px'}}>
        <Card>
        <CardActionArea onClick={()=>{loadProfileData(data)}}>
        <Card.Body>
            <Card.Title>{data.vehicle_id} : {data.cust_fname}{' '}{data.cust_lname}</Card.Title>
        </Card.Body>
          <Card.Img variant="top" src={'http://localhost:4000/' + data.vehicle_pic}/>
          <Card.Body>
            <hr />
            <Card.Text>customer_id : <b>{data.customer_id}</b></Card.Text>
            <Card.Text>rto_reg_no : <b>{data.rto_reg_no}</b></Card.Text>
            <Card.Text>company_name : <b>{data.company_name}</b></Card.Text>
            <Card.Text>model : <b>{data.model}</b></Card.Text>
            <Card.Text>pick_up_status : <b><span class="badge bg-primary">{data.pick_up_status}</span></b></Card.Text>
            <Card.Text>drop_status : <b><span class="badge bg-danger">{data.drop_status}</span></b></Card.Text>
          </Card.Body>
          </CardActionArea>
        </Card>
      </Col>
    )
}

export default VehicleCard