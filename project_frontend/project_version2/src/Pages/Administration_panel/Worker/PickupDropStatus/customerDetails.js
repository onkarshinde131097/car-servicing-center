import React from 'react';
import axios from 'axios';
import { useState } from 'react';
import { URL } from './../../../../config';
import { Form, Col } from 'react-bootstrap';

function Customerdetails({data}) {
  const [pickupdata,setPickupdata] = useState('')
  const [dropdata,setDropdata] = useState('')

  let token = localStorage.getItem('token')
  console.log(token);

  function updatePickUpdropStatus(data){
    console.log(data);
    const url = `${URL}/worker/W_uvehicledroppickupstatus/${data}/${pickupdata}/${dropdata}`
    const options = {
      method: 'PUT',
      headers: { 'token': token },
      url,
    };
    axios(options).then((response) => {
      const result = response.data
      console.log(result)
      if (result['status'] == 'success') {
          console.log(result)
          window.location.reload();
      }else{
        console.log(result)
      }
    })
  }
  return (
      <tr>
        <td>{data.customer_id}</td>
        <td>{data.vehicle_id}</td>
        <td>{data.c_fname}</td>
        <td>{data.c_lname}</td>
        <td>{data.mobile_no}</td>
        <td>{data.company_name}</td>
        <td>{data.model}</td>
        <td>{data.chasis_no}</td>
        <td>
          <button className='btn btn-outline-success' onClick={() => {updatePickUpdropStatus(data.vehicle_id)}}>Save Changes</button>
        </td>
        <td>
          <Form.Group as={Col} xs={16}>
              <Form.Select onChange={(e) => setPickupdata(e.currentTarget.value)}>
              <option>...choose</option>
              <option>pending</option>
              <option>complete</option>
              </Form.Select>
          </Form.Group>
        </td>
        
        <td>
          <Form.Group as={Col} xs={16}>
              <Form.Select onChange={(e) => setDropdata(e.currentTarget.value)}>
              <option>...choose</option>
              <option>pending</option>
              <option>complete</option>
              </Form.Select>
          </Form.Group>
        </td>
        <td>
          <Form.Group as={Col}>
            <img src={'http://localhost:4000/' + data.vehicle_pic} alt="onkar shinde" style={{border:'2px solid black',bordeCollapse: 'collapse',alignItems:'center'}} height={350} width={600} />
          </Form.Group>
        </td>
      </tr> 
  )
}

export default Customerdetails;