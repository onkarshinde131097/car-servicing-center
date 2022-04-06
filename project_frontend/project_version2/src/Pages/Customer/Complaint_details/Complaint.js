import React from 'react';
import { formatDate,formatDateAgo } from '../../../Utils'
import { Button } from 'react-bootstrap';
import { URL } from './../../../config';
import axios from 'axios';
import { toast } from 'react-toastify';

function Complaint({data}) {
    let token = localStorage.getItem('token')
    console.log(token);

    const deletecomplaint = (data) => {
        const url = `${URL}/work/C_deletecomplaint/${data}`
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
    <td>{data.complaint_id}</td>
    <td>{data.customer_id}</td>
    <td>{data.first_name}{' '}{data.last_name}</td>
    <td>{data.email}</td>
    <td>{data.mobile_no}</td>
    <td>{data.complaint_data}</td>
    <td>{data.organizational_comment}</td>
    <td>{data.dept_name}</td>
    <td>{`${formatDate(data.createdTimestamp)}${' '}${formatDateAgo(data.createdTimestamp)}`}</td>
    { sessionStorage.getItem('customer_id')   ?
        <>
            <td>
                <Button variant="outline-danger" onClick={() => deletecomplaint(data.complaint_id)}>Delete_Complaint</Button>
            </td>
        </>
        :
        <></>
    }
    </tr>
  )
}

export default Complaint;