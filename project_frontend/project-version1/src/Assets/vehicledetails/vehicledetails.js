import React from 'react';
import moment from 'moment'

function Vehicledetails({data}) {
  return (
      <tr>
      <td>{data.Staff_id}</td>
      <td>{data.First_name}</td>
      <td>{data.Last_name}</td>
      <td>{data.dept_name}</td>
      <td>{data.customer_id}</td>
      <td>{data.first_name}</td>
      <td>{data.last_name}</td>
      <td>{data.company_name}</td>
      <td>{data.model}</td>
      <td>{data.chasis_no}</td>
      <td>{data.rto_reg_no}</td>
      <td>{moment(data.inspection_date).format('MMM DD, YYYY')}({moment(data.inspection_date).fromNow()})</td>
      <td>{data.inspection_status}</td>
      <td>{data.service_id}</td>
      <td>{data.service_name}</td>
      <td>{data.service_cost}</td>
      </tr> 
  )
}

export default Vehicledetails;
