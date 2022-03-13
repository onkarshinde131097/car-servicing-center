import React from 'react';
import axios from 'axios';
import { URL } from './../../../../config';

function customerdetails({data}) {
  function updatePickUpdropStatus(data){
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
          window.location.reload();
          console.log(result)
          if (result['status'] == 'success') {
              console.log(result)
          }else{
            console.log(result)
          }
      })
    }
  return (
      <tr>
      <td>{data.customer_id}</td>
      <td>{data.c_fname}</td>
      <td>{data.c_lname}</td>
      <td>{data.mobile_no}</td>
      <td>{data.company_name}</td>
      <td>{data.model}</td>
      <td>{data.chasis_no}</td>
      <td>{data.vehicle_pic}</td>
      <td>{data.house_no}</td>
      <td>{data.status}</td>
      <td>{data.area}</td>
      <td>{data.city}</td>
      <td>{data.district}</td>
      <td>{data.postal_code}</td>
      <td>{data.state}</td>
      <td><button className='btn btn-primary' onClick = {()=> {
        updatePickUpdropStatus(data)
      }}>{data.pick_up_status}</button></td>
      <td><button className='btn btn-primary' onClick = {()=> {
        updatePickUpdropStatus(data)
      }}>{data.drop_status}</button></td>
      {/* <td><button onClick = {()=> {
        updatePickUpdropStatus(data)
      }}>
        Update Pickup
        </button></td> */}
      
      </tr> 
  )
}

export default customerdetails;