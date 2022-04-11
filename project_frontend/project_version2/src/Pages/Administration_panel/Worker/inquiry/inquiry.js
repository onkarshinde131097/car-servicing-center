import React from 'react';
import { formatDate,formatDateAgo } from './../../../../Utils';
import { Button } from 'react-bootstrap';
import axios from 'axios';
import { toast } from 'react-toastify';
import { URL } from '../../../../config';

function inquiry({data}) {
  let token = localStorage.getItem('token')
  console.log(token);

  const deleteinquiry = (data) => {
    const url = `${URL}/inquiry/C_deleteinquiry/${data}`
    const options = {
      method: 'DELETE',
      headers: { 'token': token },
      url,
    };
    axios(options).then((Response) => {
      const result = Response.data
      if(result.status === 'success')
      {
          toast.warning('deleted successfully')
          console.log(result)
          window.location.reload()
      }
    })
  }

  return (
      <tr>
      <td>{data.customer_id}</td>
      <td>{data.first_name}{' '}{data.last_name}</td>
      <td>{data.email}</td>
      <td>{data.mobile_no}</td>
      <td>{data.inquiry_data}</td>
      <td>{data.organisational_comment}</td>
      <td>{`${formatDate(data.createdTimestamp)}${' '}${formatDateAgo(data.createdTimestamp)}`}</td>
      { sessionStorage.getItem('customer_id')   ?
        <>
            <td>
                <Button variant="outline-danger" onClick={() => deleteinquiry(data.inquiry_id)}>Delete_Inquiry</Button>
            </td>
        </>
        :
        <>
        </>
      }
      </tr> 
  )
}

export default inquiry;