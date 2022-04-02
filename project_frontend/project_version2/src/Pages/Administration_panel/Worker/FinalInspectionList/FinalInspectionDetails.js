import { Button } from 'bootstrap';
import React from 'react';

function FinalInspectionDetails({data}) {
  
  return (
      <tr style={{textAlign:'center'}}>
      <td>{data.customer_id}</td>
      <td>{`${data.first_name}${' '}${data.last_name}`}</td>
      <td>{data.mobile_no}</td>
      <td>{data.vehicle_inspection_id}</td>
      <td>{data.vehicle_id}</td>
      <td>{data.company_name}</td>
      <td>{data.model}</td>
      <td>{data.rto_reg_no}</td>
      <td>
      { data.final_work_status == 'pending' ?
        <span class="badge rounded-pill bg-danger" style={{padding:'5%'}}>
          {data.final_work_status}
        </span>
        :
        <span class="badge rounded-pill bg-success" style={{padding:'5%'}}>
          {data.final_work_status}
        </span>
      }
      </td>
      { sessionStorage.getItem('role') == 'worker' ?
        <>
            <td>
              <Button>delete Comment</Button>
            </td>
        </>
        :
        <></>
      }
      </tr> 
  )
}

export default FinalInspectionDetails