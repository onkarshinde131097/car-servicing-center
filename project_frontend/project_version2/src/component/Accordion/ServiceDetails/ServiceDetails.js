import * as React from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { Table, Button } from 'react-bootstrap';

function ServiceDetails() {
    return (
    <> 
      <Accordion>
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls="panel1bh-content"
          id="panel1bh-header"
        >
          <Typography sx={{ width: '15%', flexShrink: 0 }}>General settings</Typography>
          <Typography sx={{ width: '15%',color: 'text.secondary' }}>I am an accordion</Typography>
          <Typography sx={{ width: '15%', flexShrink: 0 }}>General settings</Typography>
          <Typography sx={{ color: 'text.secondary' }}>I am an accordion</Typography>
          <Typography sx={{ width: '15%', flexShrink: 0 }}>General settings</Typography>
          <Typography sx={{ width: '15%',color: 'text.secondary' }}>I am an accordion</Typography>
          <Typography sx={{ width: '15%', flexShrink: 0 }}>General settings</Typography>
          <Typography sx={{ color: 'text.secondary' }}>I am an accordion</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
          <Table responsive striped bordered hover size="xl" style={{background:'white'}}>
                <thead>
                    <tr>
                      <th>Customer_Id</th>
                      <th>Customer_Name</th>
                      <th>Mobile_No</th>
                      <th>Vehicle_Inspection_Id</th>
                      <th>Vehicle_Id</th>
                      <th>Company_Name</th>
                      <th>Model</th>
                      <th>RTO_Reg_No</th>
                    </tr>
                </thead>
                <tbody>
                    {data.map((data) => {
                        return (
                            <tr style={{textAlign:'center'}}>
                                <td>{data.customer_id}</td>
                                <td>{`${data.first_name}${' '}${data.last_name}`}</td>
                                <td>{data.mobile_no}</td>
                                <td>{data.vehicle_inspection_id}</td>
                                <td>{data.vehicle_id}</td>
                                <td>{data.company_name}</td>
                                <td>{data.model}</td>
                                <td>{data.rto_reg_no}</td>
                            </tr> 
                        )
                    })}
                </tbody>        
            </Table>
          </Typography>
        </AccordionDetails>
      </Accordion>
    </>
    )
}


export default ServiceDetails