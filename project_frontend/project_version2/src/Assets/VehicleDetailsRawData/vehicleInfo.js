import React from 'react';
import { useState, useEffect } from 'react'
import Vehicledetails from './vehicleDetails';
import axios from 'axios';
import { Table, Form, FormControl, Button} from 'react-bootstrap';
import { URL } from '../../config';
import { toast } from 'react-toastify';

function VehicleInfo() {
    const [data, setData] = useState([])

    useEffect(() => {
      console.log(`loadVehicleDetails component got loaded`)
      loadVehicleDetails()
    }, []);

    const loadVehicleDetails = () => {
        const url = `${URL}/admin/master`
        let token = localStorage.getItem('token')
      console.log(token);
      const options = {
        method: 'GET',
        headers: { 'token': token },
        url,
      };
        axios(options).then((response) => {
            const result = response.data
            if (result['status'] == 'success') {
              toast.success('VehicleDetails are loaded')
              console.log(result)
              setData(result['data'])
            }
            else
            {
              toast.warning('error occured')
              console.log(result)
            }
        })
    }

    return (
    <div>
        <br />
        <Form className="d-flex">
          <FormControl
            type="search"
            placeholder="Search"
            className="me-2"
            aria-label="Search"
          />
          <Button variant="outline-success">Search</Button>
        </Form>
        <br />
        <Table responsive striped bordered hover size="xl">
            <thead>
                <tr>
                    <th>Staff Id</th>
                    <th>Staff First Name</th>
                    <th>Staff Last Name</th>
                    <th>Dept Name</th>
                    <th>Customer Id</th>
                    <th>Customer First Name</th>
                    <th>Customer Last Name</th>
                    <th>Company Name</th>
                    <th>Model</th>
                    <th>Chasis No.</th>
                    <th>RTO Reg No.</th>
                    <th>Inspection Date</th>
                    <th>Dept Work-Status</th>
                    <th>Service Id</th>
                    <th>Service Name</th>
                    <th>Service Cost</th>
                </tr>
            </thead>
            <tbody id="myTable">
            {data.map((data) => {
                return <Vehicledetails data={data} />
            })} 
            </tbody>        
        </Table>
        <br />
    </div>
  )
}

export default VehicleInfo;