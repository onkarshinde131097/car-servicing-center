import React from 'react';
import { useState, useEffect } from 'react'
import InspectionWork from './inspectdetails'
import axios from 'axios';
import { URL } from '../../../../config';
import { Table, Form, FormControl, Button} from 'react-bootstrap';
import WorkerNavbar from './../../../../component/Navbar/WorkerNavbar/WorkerNavbar';
import { useNavigate } from 'react-router';

function Inspectinfo() {
    const [data, setData] = useState([])
    const navigate = useNavigate()

    let token = localStorage.getItem('token')
    console.log(token);

    const loadinspectWorkDetails = () => {
    if(sessionStorage.getItem('customer_id'))
    {
        const url = `${URL}/worker/W_viewalldeptworklistbyid/${sessionStorage.getItem('customer_id')}`
        const options = {
            method: 'GET',
            headers: { 'token': token },
            url,
        };
        axios(options).then((response) => {
            const result = response.data
            console.log(result)
            if (result['status'] == 'success') {
                setData(result['data'])
                console.log(result)
            }
        })
    }
    else
    {
        const url = `${URL}/worker/W_viewalldeptworklist`
        const options = {
            method: 'GET',
            headers: { 'token': token },
            url,
        };
        axios(options).then((response) => {
            const result = response.data
            console.log(result)
            if (result['status'] == 'success') {
                setData(result['data'])
                console.log(result)
            }
        })
    }
    }

    useEffect(() => {
        if(sessionStorage.getItem('loginStatus') != 1)
        {
            navigate('/signin')
        }
       loadinspectWorkDetails()
    }, []);

    return (
        <div>
          <WorkerNavbar />
            <br />
            <Form className="d-flex">
              <FormControl
                type="search"
                placeholder="Search"
                className="me-2"
                aria-label="Search"
              />
              <Button variant="outline-success" >Search</Button>
            </Form>
            { sessionStorage.getItem('role') == 'worker' ?
            <>
                <Button>Edit Comment</Button>
            </>
            :
            <></>
            }
            <br />
            <Table responsive striped bordered hover size="xl" style={{background:'white'}}>
                <thead>
                    <tr>
                      <th>dept_id</th>
                      <th>dept_name</th>
                      <th>inspection_comment</th>
                      <th>vehicle_id</th>
                      <th>chasis_no</th>
                      <th>model</th>
                      <th>cust_fname</th>
                      <th>cust_lname</th>
                      <th>dept_work_status</th>
                      { sessionStorage.getItem('role') == 'worker' ?
                        <>
                            <th>Operations</th>
                        </>
                        :
                        <></>
                      } 
                    </tr>
                </thead>
                <tbody>
                {data.map((data) => {
                    return <InspectionWork data={data} />
                })} 
                </tbody>        
            </Table>
        </div>
    )

}

export default Inspectinfo;