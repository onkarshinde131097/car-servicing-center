import React from 'react';
import { useState, useEffect } from 'react'
import InspectionDept from './inspectdept'
import axios from 'axios';
import { URL } from '../../../../config';
import { Table, Form, FormControl, Button} from 'react-bootstrap';
import WorkerNavbar from './../../../../component/Navbar/WorkerNavbar/WorkerNavbar';

function Inspectdeptinfo() {
    const [data, setData] = useState([])
    let token = localStorage.getItem('token')
    console.log(token);

    const loadinspectDeptDetails = () => {
        
        let deptid = sessionStorage.getItem('dept_id');
        const body = {
         dept_id : deptid,
        }
      
        console.log({body});
        const url = `${URL}/worker/W_viewalldeptwork/${deptid}`
        const options = {
            method: 'GET',
            headers: { 'token': token },
            data : body,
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

    useEffect(() => {
       loadinspectDeptDetails()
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
            <br />
            <Table responsive striped bordered hover size="xl">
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
                    </tr>
                </thead>
                <tbody>
                {data.map((data) => {
                    return <InspectionDept data={data} />
                })} 
                </tbody>        
            </Table>
        </div>
    )
}

export default Inspectdeptinfo;