import React from 'react';
import { useState, useEffect } from 'react'
import CustomerFeedbackDetails from './customerFeedback'
import axios from 'axios';
import { URL } from '../../../../config';
import { Table, Form, FormControl, Button} from 'react-bootstrap';
import WorkerNavbar from './../../../../component/Navbar/WorkerNavbar/WorkerNavbar';
function customerFeedbackInfo() {
    const [data, setData] = useState([])

    const loadCustomerFeedbackDetails = () => {
        const url = `${URL}/worker/W_viewallfeedbacks`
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
        console.log(loadCustomerFeedbackDetails)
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
              <Button variant="outline-success" onClick={loadCustomerFeedbackDetails}>Search</Button>
            </Form>
            <br />
            <Table responsive striped bordered hover size="xl">
                <thead>
                    <tr>
                      <th>dept_id</th>
                      <th>dept_name</th>
                    <th>feedback_data</th>
                      <th>cust_fname</th>
                      <th>cust_lname</th>
                        
                    </tr>
                </thead>
                <tbody id="myTable">
                {data.map((data) => {
                    return <CustomerFeedbackDetails data={data} />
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

export default customerFeedbackInfo;