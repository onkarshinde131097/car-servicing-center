import React from 'react';

function inspectdept({data}) {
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
        <span class="badge rounded-pill bg-danger">
          {data.dept_work_status}
        </span>
      </td>  
      </tr> 
  )
}

export default inspectdept;