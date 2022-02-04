import React from 'react';
import { useState, useEffect } from 'react'
import Vehicledetails from '../../Assets/vehicledetails/vehicledetails';
import axios from 'axios';
import { URL } from './../../config';
import { Table } from 'react-bootstrap';

function VehicleDetails() {
    const [data, setData] = useState([])

    const loadVehicleDetails = () => {
        const url = `${URL}/admin/master`
        axios.get(url).then((response) => {
            const result = response.data
            console.log(result)
            if (result['status'] == 'success') {
                setData(result['data'])
                console.log(result)
            }
        })
    }

    useEffect(() => {
        console.log(loadVehicleDetails)
    }, []);

    return (
        <div>
            <button onClick={loadVehicleDetails}>Master Sercah</button>
            <h1>onkar shinde</h1>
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
                        <th>Inspection Status</th>
                        <th>Service Id</th>
                        <th>Service Name</th>
                        <th>Service Cost</th>
                    </tr>
                </thead>
                <tbody>
                {data.map((data) => {
                    return <Vehicledetails data={data} />
                })} 
                </tbody>        
            </Table>
        </div>
    )

}

export default VehicleDetails;
