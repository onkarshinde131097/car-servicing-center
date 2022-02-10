import React from 'react';
import { useState, useEffect } from 'react'
import Vehicledetails from './vehicleDetails';
import axios from 'axios';
import { URL } from './../../config';
import { Table, Form, FormControl, Button} from 'react-bootstrap';

function VehicleInfo() {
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
            <br />
            <Form className="d-flex">
              <FormControl
                type="search"
                placeholder="Search"
                className="me-2"
                aria-label="Search"
                id="myInput"
                onKeyUp={myFunction}
              />
              <Button variant="outline-success" onClick={loadVehicleDetails}>Search</Button>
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
                        <th>Inspection Status</th>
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
        </div>
    )

}

function myFunction() {
  var input, filter, table, tr, td, i, txtValue;
  input = document.getElementById("myInput");
  filter = input.value.toUpperCase();
  table = document.getElementById("myTable");
  tr = table.getElementsByTagName("tr");
  for (i = 0; i < tr.length; i++) {
    td = tr[i].getElementsByTagName("td")[0];
    if (td) {
      txtValue = td.textContent || td.innerText;
      if (txtValue.toUpperCase().indexOf(filter) > -1) {
        tr[i].style.display = "";
      } else {
        tr[i].style.display = "none";
      }
    }       
  }
}

export default VehicleInfo;