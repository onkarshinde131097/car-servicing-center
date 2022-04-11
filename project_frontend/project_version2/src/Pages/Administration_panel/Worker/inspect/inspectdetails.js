import { Button } from 'react-bootstrap';
import React from 'react';

function inspectdetails({data}) {
  
  return (
      <tr>
      <td>{data.dept_id}</td>
      <td>{data.dept_name}</td>
      <td>{data.inspection_comment}</td>
      <td>{data.vehicle_id}</td>
      <td>{data.chasis_no}</td>
      <td>{data.model}</td>
      <td>{data.cust_fname}</td>
      <td>{data.cust_lname}</td>
      <td>
      { data.dept_work_status == 'pending' ?
        <span class="badge rounded-pill bg-danger" style={{padding:'10%'}}>
          {data.dept_work_status}
        </span>
        :
        <span class="badge rounded-pill bg-success" style={{padding:'10%'}}>
          {data.dept_work_status}
        </span>
      }
      </td>
      { sessionStorage.getItem('role') == 'worker' ?
        <>
            <td>
              <Button variant="outline-danger">delete_Comment</Button>
            </td>
        </>
        :
        <></>
      }
      </tr> 
  )
}

export default inspectdetails;