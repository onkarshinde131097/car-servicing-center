import React from 'react';
import { useState, useEffect } from 'react'
import CompletedWork from './completedwork'
import axios from 'axios';
import { Table, Form, FormControl, Button} from 'react-bootstrap';
import WorkerNavbar from './../../../../component/Navbar/WorkerNavbar/WorkerNavbar';
import { URL } from './../../../../config';



function Completedworkinfo() {
    const [data, setData] = useState([])
    const vehicle_id = 2
    const loadCompletedWorkDetails = () => {
        const url = `${URL}/worker/W_vinspectionstatuscompperticular/${vehicle_id}`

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
       loadCompletedWorkDetails()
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
              <Button variant="outline-success" onClick={() => loadCompletedWorkDetails()}>Search</Button>
            </Form>
            <br />
            <Table responsive striped bordered hover size="xl">
                <thead>
                    <tr>
                    <th>vehicle_id</th>
                    <th>model</th>
                    <th>first_name</th>
                    <th>last_name</th>
                    <th>dept_id</th>
                    <th>dept_name</th>
                    <th>inspection_comment</th>
                    <th>dept_work_status</th>  
                    </tr>
                </thead>
                <tbody id="myTable">
                {data.map((data) => {
                    return <CompletedWork data={data} />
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

export default Completedworkinfo