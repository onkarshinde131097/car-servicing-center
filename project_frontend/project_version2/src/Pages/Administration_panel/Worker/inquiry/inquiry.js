import React from 'react';


function inquiry({data}) {
  return (
      <tr>
      <td>{data.first_name}</td>
      <td>{data.last_name}</td>
      <td>{data.email}</td>
      <td>{data.mobile_no}</td>
      <td>{data.inquiry_data}</td>
      <td>{data.Staff_Commented}</td>
       
      </tr> 
  )
}
/*cd.first_name,
  cd.last_name,
  cd.email,
  cd.mobile_no,
  id.inquiry_data,
  id.organisational_comment as Staff_Commented */
export default inquiry;