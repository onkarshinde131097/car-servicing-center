import * as React from 'react';
import Box from '@mui/material/Box';
import Collapse from '@mui/material/Collapse';
import IconButton from '@mui/material/IconButton';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import axios from 'axios';
import { useState, useEffect } from 'react'
import moment from 'moment'
import { Form, FormControl, Button } from 'react-bootstrap';
import AdminNavbar from './../../../../component/Navbar/AdminNavbar/AdminNavbar';
import { toast } from 'react-toastify';
import { URL } from './../../../../config';

const styles = {
  
    heading1 : {
        fontFamily: 'Dancing Script',
      fontSize : '2em',
    },
  
    heading2 : {
      fontFamily: 'Tourney',
    },
}

function MasterTable() {
    const [data, setData] = useState([])
    const [chasis_no, setChasis_No] = useState('')
    const [service_name,setService_Name] = useState('')
    const [customer_id, setCustomer_Id] = useState(0)
    const [staff_id, setStaff_Id] = useState(0)
    const [model, setModel] = useState('')
    const [company_name, setCompany_Name] = useState('')
    const [check, setCheck] = useState(false)

    const loadVehicleDetails = () => {
      if(sessionStorage.getItem('customer_id'))
      {
        const url = `${URL}/admin/masterbyid/${sessionStorage.getItem('customer_id')}`
        axios.get(url).then((response) => {
            const result = response.data
            if (result['status'] == 'success') {
                setData(result['data'])
                console.log(result)
            }
            else
            {
              console.log(result)
            }
        })
      }
      else
      {
        const url = `${URL}/admin/master`
        axios.get(url).then((response) => {
            const result = response.data
            if (result['status'] == 'success') {
                setData(result['data'])
                console.log(result)
            }
        })
      }
    }



    const loadMasterDetails = () => {
      const data = new FormData()
      if(chasis_no.length !== 0)
      {
        data.append('chasis_no',chasis_no)
      }
      if(service_name.length !== 0)
      {
        data.append('service_name',service_name)
      }
      if(customer_id !== 0)
      {
        data.append('customer_id',customer_id)
      }
      if(staff_id !== 0)
      {
        data.append('staff_id',staff_id)
      }
      if(model.length !== 0)
      {
        data.append('model',model)
      }
      if(company_name.length !== 0)
      {
        data.append('company_name',company_name)
      }

      if(( chasis_no.length != 0 || service_name.length != 0 || customer_id != 0 || staff_id != 0 || model.length != 0 || company_name.length != 0 ) && check === true)
      {
        console.log(check);
        console.log(...data);
        const url = `${URL}/admin/conditionalmaster`
        axios.get(url,null,{
          
        }).then((response) => {
            const result = response.data
            if (result['status'] == 'success') {
                setData(result['data'])
                console.log(result)
                toast.success('data fetched')
            }
            else
            {
              console.log(result)
              toast.warning('error')
            }
        })
      }
      else
      {
        console.log(check);
        toast.warning('For using Master Search Please Unable Checkbox Also put any value for as input...')
        // window.location.reload()
      }
    }
  
    useEffect(() => {
      if(!check)
      {
        loadVehicleDetails()
      }
      else
      {
        loadMasterDetails()
      }
    }, []);

    return (
        <div>
          <AdminNavbar />
            <br />
            ( Note : Click on checkbox to Unable Master Search )
            <table>
              <tr>
              <td xs={4}>
                  <label>
                    <input type="checkbox" value="" placeholder='Master Search' onChange={(e) => {
                        setCheck(!check)
                      }}/>
                    Check
                  </label>
              </td>
                <td xs={4}>
                  <Form className="d-flex">
                    <FormControl
                      type="text"
                      placeholder="Search by chasis_no"
                      className="me-2"
                      aria-label="Search"
                      onChange={(e) => {
                        setChasis_No(e.target.value)
                      }}
                    />
                  </Form>
                </td>
                <td xs={4}>
                  <Form className="d-flex">
                    <FormControl
                      type="text"
                      placeholder="Search by service_name"
                      className="me-2"
                      aria-label="Search"
                      onChange={(e) => {
                        setService_Name(e.target.value)
                      }}
                    />
                  </Form>
                </td>
                <td xs={4}>
                  <Form className="d-flex">
                    <FormControl
                      type="number"
                      placeholder="Search by Customer_id"
                      className="me-2"
                      aria-label="Search"
                      title='Search by Customer_id'
                      onChange={(e) => {
                        setCustomer_Id(e.target.value)
                      }}
                    />
                  </Form>
                </td>
                <td xs={4}>
                  <Form className="d-flex">
                    <FormControl
                      type="number"
                      placeholder="Search by Staff_id"
                      className="me-2"
                      aria-label="Search"
                      onChange={(e) => {
                        setStaff_Id(e.target.value)
                      }}
                    />
                  </Form>
                </td>
                <td xs={4}>
                  <Form className="d-flex">
                    <FormControl
                      type="text"
                      placeholder="Search by Model"
                      className="me-2"
                      aria-label="Search"
                      onChange={(e) => {
                        setModel(e.target.value)
                      }}
                    />
                  </Form>
                </td>
                <td xs={4}>
                  <Form className="d-flex">
                    <FormControl
                      type="text"
                      placeholder="Search by Company_Name"
                      className="me-2"
                      aria-label="Search"
                      title='Search by Company_Name'
                      onChange={(e) => {
                        setCompany_Name(e.target.value)
                      }}
                    />
                    <Button variant="outline-success" style={{marginRight:'10%'}} onClick={loadMasterDetails}>Search</Button>
                  </Form>
                </td>
              </tr>
            </table>
          <br />
    <TableContainer component={Paper}>
      <Table aria-label="collapsible table">
        <TableHead>
          <TableRow>
            <TableCell />
            <TableCell align="center">Customer_Id</TableCell>
            <TableCell align="center">Customer_F.Name</TableCell>
            <TableCell align="center">Customer_L.Name</TableCell>
            <TableCell align="center">Company_Name</TableCell>
            <TableCell align="center">Model</TableCell>
            <TableCell align="center">Chasis_No.</TableCell>
            <TableCell align="center">RTO_Reg_No.</TableCell>
            <TableCell align="center">Dept_Name</TableCell>
            <TableCell />
          </TableRow>
        </TableHead>
        <TableBody>
          {data.map((data) => (
            <Row data={data} />
          ))}
        </TableBody>
      </Table>
    </TableContainer>
    </div>
  );
}

export default MasterTable

function Row({data}) {
    const [open, setOpen] = useState(false);

    return (
    <React.Fragment>
      <TableRow sx={{ '& > *': { borderBottom: 'unset' }}}>
        <TableCell>
          <IconButton
            aria-label="expand row"
            size="small"
            onClick={() => setOpen(!open)}
          >
            {open ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
          </IconButton>
        </TableCell>
        <TableCell align="center">{data.customer_id}</TableCell>
        <TableCell align="center">{data.first_name}</TableCell>
        <TableCell align="center">{data.last_name}</TableCell>
        <TableCell align="center">{data.company_name}</TableCell>
        <TableCell align="center">{data.model}</TableCell>
        <TableCell align="center">{data.chasis_no}</TableCell>
        <TableCell align="center">{data.rto_reg_no}</TableCell>
        <TableCell align="center">{data.dept_name}</TableCell>
      </TableRow>
      <TableRow>
        <TableCell style={{ paddingBottom: 0, paddingTop: 0 }} colSpan={9}>
          <Collapse in={open} timeout="auto" unmountOnExit>
            <Box sx={{ margin: 1 }}>
              <Typography variant="h6" gutterBottom component="div" style={styles.heading1}>
               Service History
              </Typography>
              <Table>
                <TableHead>
                  <TableRow>
                  <TableCell />
                    <TableCell align="center">Staff_Id</TableCell>
                    <TableCell align="center">Staff_F.Name</TableCell>
                    <TableCell align="center">Staff_L.Name</TableCell>
                    <TableCell align="center">Inspection_Date</TableCell>
                    <TableCell align="center">Dept Work_Status</TableCell>
                    <TableCell align="center">Service_Id</TableCell>
                    <TableCell align="center">Service_Name</TableCell>
                    <TableCell align="center">Service_Cost</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                <TableRow>
                    <TableCell />
                      <TableCell component="th" scope="row" align="center">{data.Staff_id}</TableCell>
                      <TableCell align="center">{data.First_name}</TableCell>
                      <TableCell align="center">{data.Last_name}</TableCell>
                      <TableCell align="center">{moment(data.inspection_date).format('MMM DD, YYYY')}({moment(data.inspection_date).fromNow()}</TableCell>
                      <TableCell align="center">{data.dept_work_status}</TableCell>
                      <TableCell align="center">{data.service_id}</TableCell>
                      <TableCell align="center">{data.service_name}</TableCell>
                      <TableCell align="center">{data.service_cost}</TableCell>
                    </TableRow>
                </TableBody>
              </Table>
            </Box>
          </Collapse>
        </TableCell>
      </TableRow>
    </React.Fragment>
  );
}



{/* <th>Staff Id</th>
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
<th>Service Cost</th> */}

//labour charges in final bill of customer

{/*<TableCell align="center">
    {Math.round(historyRow.amount * row.price * 100) / 100}
</TableCell> */}

// const rows = [
//   createData('Frozen yoghurt', 159, 6.0, 24, 4.0, 3.99),
//   createData('Ice cream sandwich', 237, 9.0, 37, 4.3, 4.99),
//   createData('Eclair', 262, 16.0, 24, 6.0, 3.79),
//   createData('Cupcake', 305, 3.7, 67, 4.3, 2.5),
//   createData('Gingerbread', 356, 16.0, 49, 3.9, 1.5),
// ];

// function createData(name, calories, fat, carbs, protein, price) {
//   return {
//     name,
//     calories,
//     fat,
//     carbs,
//     protein,
//     price,
//     history: [
//       {
//         date: '2020-01-05',
//         customerId: '11091700',
//         amount: 12000,
//       },
//       {
//         date: '2020-01-02',
//         customerId: 'Anonymous',
//         amount: 1,
//       },
//     ],
//   };
// }
