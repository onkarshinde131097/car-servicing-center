import * as React from 'react';
import PropTypes from 'prop-types';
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
import { URL } from './../../config';
import { useState, useEffect } from 'react'
import moment from 'moment'
import { Form, FormControl, Button} from 'react-bootstrap';

const styles = {
  
    heading1 : {
        fontFamily: 'Dancing Script',
      fontSize : '2em',
    },
  
    heading2 : {
      fontFamily: 'Tourney',
    },
}

function Row({data}) {
    const [open, setOpen] = React.useState(false);

    return (
    <React.Fragment>
      <TableRow sx={{ '& > *': { borderBottom: 'unset' } }}>
        <TableCell>
          <IconButton
            aria-label="expand row"
            size="small"
            onClick={() => setOpen(!open)}
          >
            {open ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
          </IconButton>
        </TableCell>
        <TableCell component="th" scope="row" align="right">{data.customer_id}</TableCell>
        <TableCell align="right">{data.first_name}</TableCell>
        <TableCell align="right">{data.last_name}</TableCell>
        <TableCell align="right">{data.company_name}</TableCell>
        <TableCell align="right">{data.model}</TableCell>
        <TableCell align="right">{data.chasis_no}</TableCell>
        <TableCell align="right">{data.rto_reg_no}</TableCell>
        <TableCell align="right">{data.dept_name}</TableCell>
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
                    <TableCell align="right">Staff_Id</TableCell>
                    <TableCell align="right">Staff_F.Name</TableCell>
                    <TableCell align="right">Staff_L.Name</TableCell>
                    <TableCell align="right">Inspection_Date</TableCell>
                    <TableCell align="right">Inspection_Status</TableCell>
                    <TableCell align="right">Service_Id</TableCell>
                    <TableCell align="right">Service_Name</TableCell>
                    <TableCell align="right">Service_Cost</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                    <TableRow>
                    <TableCell />
                      <TableCell component="th" scope="row" align="right">{data.Staff_id}</TableCell>
                      <TableCell align="right">{data.First_name}</TableCell>
                      <TableCell align="right">{data.Last_name}</TableCell>
                      <TableCell align="right">{moment(data.inspection_date).format('MMM DD, YYYY')}({moment(data.inspection_date).fromNow()}</TableCell>
                      <TableCell align="right">{data.inspection_status}</TableCell>
                      <TableCell align="right">{data.service_id}</TableCell>
                      <TableCell align="right">{data.service_name}</TableCell>
                      <TableCell align="right">{data.service_cost}</TableCell>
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

Row.propTypes = {
  row: PropTypes.shape({
    calories: PropTypes.number.isRequired,
    carbs: PropTypes.number.isRequired,
    fat: PropTypes.number.isRequired,
    history: PropTypes.arrayOf(
      PropTypes.shape({
        amount: PropTypes.number.isRequired,
        customerId: PropTypes.string.isRequired,
        date: PropTypes.string.isRequired,
      }),
    ).isRequired,
    name: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    protein: PropTypes.number.isRequired,
  }).isRequired,
};

function MasterTable() {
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
              />
              <Button variant="outline-success" onClick={loadVehicleDetails}>Search</Button>
            </Form>
            <br />
    <TableContainer component={Paper}>
      <Table aria-label="collapsible table">
        <TableHead>
          <TableRow>
            <TableCell />
            <TableCell align="right">Customer_Id</TableCell>
            <TableCell align="right">Customer_F.Name</TableCell>
            <TableCell align="right">Customer_L.Name</TableCell>
            <TableCell align="right">Company_Name</TableCell>
            <TableCell align="right">Model</TableCell>
            <TableCell align="right">Chasis_No.</TableCell>
            <TableCell align="right">RTO_Reg_No.</TableCell>
            <TableCell align="right">Dept_Name</TableCell>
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

{/*<TableCell align="right">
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
