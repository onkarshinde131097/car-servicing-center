import React from 'react';
import { formatDate,formatDateAgo } from './../../../../Utils';


function inquiry({data}) {
  return (
      <tr>
      <td>{data.customer_id}</td>
      <td>{data.first_name}{' '}{data.last_name}</td>
      <td>{data.email}</td>
      <td>{data.mobile_no}</td>
      <td>{data.inquiry_data}</td>
      <td>{data.organisational_comment}</td>
      <td>{`${formatDate(data.createdTimestamp)}${' '}${formatDateAgo(data.createdTimestamp)}`}</td>
      </tr> 
  )
}

export default inquiry;