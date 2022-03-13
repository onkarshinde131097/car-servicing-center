import React from 'react';


function completedwork({data}) {
  return (
      <tr>
      <td>{data.vehicle_id}</td>
      <td>{data.model}</td>
      <td>{data.first_name}</td>
      <td>{data.last_name}</td>
      <td>{data.dept_id}</td>
      <td>{data.dept_name}</td>
      <td>{data.inspection_comment}</td>
      <td>
        <span class="badge rounded-pill bg-success">
          {data.dept_work_status}
        </span>
      </td>  
      </tr> 
  )
}

export default completedwork;