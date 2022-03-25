import React from 'react';
import { useState, useEffect } from 'react'
import Inquiry from './inquiry'
import axios from 'axios';
import { URL } from '../../../../config';
import { Table, Form, Button, Col, Row } from 'react-bootstrap';
import WorkerNavbar from './../../../../component/Navbar/WorkerNavbar/WorkerNavbar';
function Inquiryinfo() {
    const [data, setData] = useState([])
    const [customerlist,setCustomerList] = useState([])
    const [customer_id,setCustomer_id] = useState(0)
    const [flag,setFlag] = useState(false)

    const loadinquiryDetails = () => {
      if(sessionStorage.getItem('customer_id'))
      {
        const url = `${URL}/inquiry/C_getallinquiries/${sessionStorage.getItem('customer_id')}`
        axios.get(url).then((response) => {
          const result = response.data
          console.log(result)
          if (result['status'] == 'success') {
            setData(result['data'])
            console.log(result)
          }
        })
      }
    }

    const loadcustominquirydetails = () => {
      const url = `${URL}/inquiry/C_getallinquiries/${customer_id}`
      axios.get(url).then((response) => {
        const result = response.data
        console.log(result)
        if (result['status'] == 'success') {
          setData(result['data'])
          console.log(result)
        }
      })
    }

    const loadallinquirydetails = () => {
      const url = `${URL}/inquiry/A_allinquiries`
      axios.get(url).then((response) => {
        const result = response.data
        console.log(result)
        if (result['status'] == 'success') {
          setData(result['data'])
          console.log(result)
        }
      })
    }

    const loadcustomeridlist = () => {
      const url = `${URL}/admin/A_customeridlist`
      axios.get(url).then((response) => {
        const result = response.data
        console.log(result)
        if (result['status'] == 'success') {
          setCustomerList(result['data'])
          console.log(result)
        }
      })
    }

    const handlechange = () => {
      setFlag(true)
      if(customer_id != 0)
      {
        loadcustominquirydetails()
      }
    }

    useEffect(() => {
       loadcustomeridlist()
    }, []);

    return (
        <div>
          <WorkerNavbar />
            <br />
            <h2 style={{fontFamily:'serif',textAlign:'center',fontSize:'400%',border:'2px solid black',borderRadius:'5px',margin:'0 30% 3% 30%',background:'orange',color:'white'}}>Inquiry Details</h2>
            <br />

             {/* customer list */}

             { !sessionStorage.getItem('customer_id') ?
              <Row className="mb-3">
                <Form.Group as={Col} xs={2}>
                  <Form.Label style={{fontSize:'120%',fontFamily:'serif',marginLeft:'30%'}}>Customer_Id</Form.Label>
                </Form.Group>
                <Form.Group as={Col} xs={2}>
                    <Form.Select onChange={(e) => setCustomer_id(e.currentTarget.value)}>
                    <option>...other</option>
                    {customerlist.map((e) => {
                        return(
                          <option>{e.customer_id}</option>
                        )
                    })}
                    </Form.Select>
                </Form.Group>
                
                <Form.Group as={Col} xs={3}>
                  <Button variant="outline-success" onClick={() => handlechange()} style={{margin:'0 5% 0 0'}}>Custom Search</Button>
                  <Button variant="outline-success" onClick={() => loadallinquirydetails()}>All inquiry</Button>
                </Form.Group>

                <Form.Group as={Col} xs={3}>
                </Form.Group>
              </Row>
              :
              <>
                <Row className="mb-3">
                  <Form.Group as={Col} xs={2}>
                    <Form.Label><b>Customer_ID</b></Form.Label>
                  </Form.Group>

                  <Form.Group as={Col} xs={3}>
                    <Form.Control type="text" value={sessionStorage.getItem('customer_id')} style={{fontFamily:'sans-serif'}}/>
                  </Form.Group>

                  <Form.Group as={Col} xs={3}>
                    <Button variant="outline-success" onClick={() => loadinquiryDetails()}>Get_data</Button>
                  </Form.Group>

                  <Form.Group as={Col} xs={4}>
                  </Form.Group>
                </Row>
              </>
            }
            <br />
            <Table responsive striped bordered hover size="xl" style={{background:'white'}}>
                <thead>
                    <tr>
                    <th>customer_id</th>
                    <th>customer_name</th>
                    <th>email</th>
                    <th>mobile_no</th>
                    <th>inquiry_data</th>
                    <th>Staff_Commented</th>
                    <th>Inquiry On</th>
                    </tr>
                </thead>
                <tbody id="myTable">
                {data.map((data) => {
                    return <Inquiry data={data} />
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

export default Inquiryinfo;