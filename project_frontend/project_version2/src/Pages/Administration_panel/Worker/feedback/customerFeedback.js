import React from 'react';
import moment from 'moment'

function customerfeedback({data}) {
  return (
      <tr>
      <td>{data.dept_id}</td>
      <td>{data.dept_name}</td>
      <td>{data.feedback_data}</td>
      <td>{data.cust_fname}</td>
      <td>{data.cust_lname}</td>
      </tr> 
  )
}

export default customerfeedback;