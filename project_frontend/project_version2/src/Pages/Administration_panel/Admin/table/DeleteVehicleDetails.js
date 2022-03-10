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
import { toast } from 'react-toastify';
import AdminNavbar from './../../../../component/Navbar/AdminNavbar/AdminNavbar';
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

function DeleteMasterTable() {
    const [data, setData] = useState([])
    const [chasis_no, setChasis_No] = useState('')

    const loadVehicleDetails = () => {
        const url = `${URL}/admin/master`
        axios.get(url).then((response) => {
            const result = response.data
            if (result['status'] == 'success') {
                setData(result['data'])
                console.log(result)
            }
        })
    }
  
    useEffect(() => {
      loadVehicleDetails()
    }, []);

    const DeletePerticularDetails=()=>{
      const url = `${URL}/admin/delete`
      axios.get(url).then((response) => {
          const result = response.data
          if (result['status'] == 'success') {
            toast.success('Vehicle data deleted successfully..')
          }
          else
          {
            toast.warning('Error occured, vehicle details are not deleted..')
          }
      })
    }

    return (
        <div>
          <AdminNavbar />
            <br />
            ( <b>Note</b> : If you want to delete whole vehicle details Use below <b>Method by entering correct chasis_no</b> OR you can <b>delete details by service with delete service button</b>... )
            <table>
              <tr>
                <td xs={1}>
                  <Form className="d-flex" style={{width:'200%'}}>
                    <FormControl
                      type="text"
                      placeholder="Search by chasis_no"
                      className="me-2"
                      aria-label="Search"
                      title='Search by Company_Name'
                      onChange={(e) => {
                        setChasis_No(e.target.value)
                      }}
                    />
                    <Button variant="outline-success" style={{marginRight:'10%'}} onClick={DeletePerticularDetails()}>Search</Button>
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

export default DeleteMasterTable

function Row({data}) {
    const [open, setOpen] = useState(false);
    
    function DeleteVehicleService(data){
      console.log(data);
      const inspection_details_id = data.inspection_details_id
      const service_id = data.service_id
      console.log(inspection_details_id);
      console.log(service_id);

      const url = `${URL}/admin/A_deleteservicehistoryofvehicle/${inspection_details_id}/${service_id}`
      axios.delete(url).then((response) => {
          const result = response.data
          if (result['status'] == 'success') {
            toast.success(`${data.service_id} is deleted for vehicle_id : ${data.vehicle_id} successfully...`)
            console.log(result)
          }
          else
          {
            console.log(result)
            toast.warning('Error occured, vehicle details are not deleted...')
          }
      })
    }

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
        <TableCell align="center"><Button onClick={()=>DeleteVehicleService(data)} style={{backgroundColor:'red',fontSize:'13px',textOrientation:'mixed'}}>Delete_Service</Button></TableCell>
        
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
