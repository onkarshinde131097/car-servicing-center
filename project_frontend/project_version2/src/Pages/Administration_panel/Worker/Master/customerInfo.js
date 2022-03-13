import React from 'react';
import { useState, useEffect } from 'react'
import CustomerDetails from './customerDetails'
import axios from 'axios';
import { URL } from './../../../../config';
import { Table, Form, FormControl, Button} from 'react-bootstrap';
import WorkerNavbar from './../../../../component/Navbar/WorkerNavbar/WorkerNavbar';


function customerInfo() {
    const [data, setData] = useState([])

    const loadCustomerDetails = () => {
        const url = `${URL}/worker/W_allcustomerdetailslist`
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
        loadCustomerDetails()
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
                id="myInput"
                onKeyUp={myFunction}
              />
              <Button variant="outline-success" >Search</Button>
            </Form>
            <br />
            <Table responsive striped bordered hover size="xl">
                <thead>
                    <tr>
                        <th>customer_id</th>
                        <th>customer first_name</th>
                        <th>customer Last Name</th>
                        <th>mobile_no</th>
                        <th>company_name </th>
                        <th>model</th>
                        <th>chasis_no</th>
                        <th>vehicle_pic</th>
                        <th>house_no</th>
                        <th>status</th>
                        <th>area</th>
                        <th>city</th>
                        <th>district</th>
                        <th>postal_code</th>
                        <th>state</th>
                        <th>pick_up_status</th>
                        <th>drop_status</th>
                        
                        
                    </tr>
                </thead>
                <tbody id="myTable">
                {data.map((data) => {
                    return <CustomerDetails data={data} />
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


export default customerInfo;



