import React from 'react'
import axios from 'axios';
import { useEffect,useState } from 'react';
import { URL } from '../../../config';
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import Typography from '@mui/material/Typography';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { useNavigate } from 'react-router';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import { CardActionArea } from '@mui/material';
import { Button } from 'react-bootstrap';

const styles = {
  heading1 : {
      fontFamily: 'Dancing Script',
      fontSize: '3em',
      Display: 'flex',
      fontWidth: '100%',
      fontWeight:'bolder',
      textShadow: '5px 10px 10px black',
      color:'white',
    },
    heading2 : {
      fontFamily: 'Dancing Script',
      fontSize: '3em',
      Display: 'flex',
      fontWidth: '100%',
      fontWeight:'bolder',
      textShadow: '5px 5px 10px gray',
      color:'black',
    },
    heading3 : {
      fontFamily: 'Dancing Script',
      textAlign: 'center',
      fontSize: '3em',
      Display: 'flex',
      fontWidth: '100%',
      fontWeight:'bolder',
      textShadow: '5px 5px 10px gray',
      color:'black',
    },
  }

function CustomerProfileDetails() {
    const [data,setData] = useState([])
    const [add,setAdd] = useState([])
    const [profileadd,setProfileAdd] = useState([])
    const [vehicles,setVehicles] = useState([])
    const [expanded, setExpanded] = useState(false)
    var today = new Date();
    var date = today.getFullYear()+'-'+(today.getMonth()+1)+'-'+today.getDate()
    const customer_id = sessionStorage.getItem('customer_id')
    const navigate = useNavigate()
    let token = localStorage.getItem('token')

    const loadProfiles =() =>{
        const url = `${URL}/customer/C_getalldetailsperticular/${customer_id}`
        
        console.log(token);
        const options = {
          method: 'GET',
          headers: { 'token': token },
          url,
        };
          axios(options).then((response) => {
          const result = response.data
          if(result['status'] == 'success') {
                setData(result['data'])
                console.log(result)
            }
        })
    }

    const loadcustomersallAddress =() =>{
        const url = `${URL}/customer/C_viewcustomeralladresses/${customer_id}`

        console.log(token);
        const options = {
          method: 'GET',
          headers: { 'token': token },
          url,
        };
          axios(options).then((response) => {
          const result = response.data
          if(result['status'] == 'success') {
            setAdd(result['data'])
                console.log(result)
            }
        })
    }

    const loadProfileAddress =() =>{
      const url = `${URL}/customer/C_viewcustomerprofileadresse/${customer_id}`

      console.log(token);
      const options = {
        method: 'GET',
        headers: { 'token': token },
        url,
      };
        axios(options).then((response) => {
        const result = response.data
        if(result['status'] == 'success') {
          setProfileAdd(result['data'])
              console.log(result)
          }
      })
  }

    const loadvehicledetails =() =>{
        const url = `${URL}/vehicle/V_cuvehicledetails/${customer_id}`
        let token = localStorage.getItem('token')
        console.log(token);
        const options = {
          method: 'GET',
          headers: { 'token': token },
          url,
        };
          axios(options).then((response) => {
          const result = response.data
          if(result['status'] == 'success') {
            setVehicles(result['data'])
                console.log(result)
            }
        })
    }
    
    useEffect(() => {
      if(sessionStorage.getItem('loginStatus') != 1)
      {
        navigate('/signin')
      }
      loadProfiles()
      loadcustomersallAddress()
      loadProfileAddress()
      loadvehicledetails()
    }, []);


    const handleChange = (panel) => (event, isExpanded) => {
    setExpanded(isExpanded ? panel : false);
    };

  return (
    <div>
      <br />
        <Card sx={{ display: 'flex' }}>
            <CardActionArea>
              <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                <CardContent>
                  <Typography component="div" variant="h5">
                  <h1 style={styles.heading2}>Customer Profile Details</h1>
                  </Typography>
                </CardContent>
              </Box>
            </CardActionArea>
        </Card>
      <br />
      <Button style={{margin:'2%'}} className='btn btn-success' onClick={() => navigate('/updatecustomerprofiledetails',{ state : { data : data , address : profileadd }})}>Edit_Profile_Details</Button>
      <Accordion expanded={expanded === 'panel1'} onChange={handleChange('panel1')}>
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls="panel1bh-content"
          id="panel1bh-header"
        >
          <Typography sx={{ width: '33%', flexShrink: 0 }}>
          Personnal Details
          </Typography>
          <Typography sx={{ color: 'text.secondary' }}>I am an accordion</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
          <table style={{width:'100%',border:'2px solid black'}}>
            <tr>
                <h3 style={{width:'100%',padding:'10px 0 0 10%'}}><i>Personal Details : </i></h3>
            </tr>
            <tr>
                <td style={{width:'66%',border:'2px solid black',bordeCollapse: 'collapse'}}>
                    <table style={{width:'100%',border:'2px solid black',bordeCollapse: 'collapse'}}>
                        <tr style={{width:'100%',border:'1px solid black',bordeCollapse: 'collapse'}}></tr>
                        <tr style={{width:'100%',border:'1px solid black',bordeCollapse: 'collapse'}}>
                            <td style={{width:'50%',border:'1px solid black',bordeCollapse: 'collapse',paddingLeft:'15%',padding:'20px'}}><b>Customer_Id : </b></td>
                            <td style={{width:'50%',border:'1px solid black',bordeCollapse: 'collapse',paddingLeft:'10%'}}>{customer_id}</td>
                        </tr>
                        <tr style={{width:'100%',border:'1px solid black',bordeCollapse: 'collapse'}}>
                            <td style={{width:'50%',border:'1px solid black',bordeCollapse: 'collapse',paddingLeft:'15%',padding:'20px'}}><b>Full_Name : </b></td>
                            <td style={{width:'50%',border:'1px solid black',bordeCollapse: 'collapse',paddingLeft:'10%'}}>Mr/mrs. {data.first_name}{' '}{data.last_name}</td>
                        </tr>
                        <tr style={{width:'100%',border:'1px solid black',bordeCollapse: 'collapse'}}>
                            <td style={{width:'50%',border:'1px solid black',bordeCollapse: 'collapse',paddingLeft:'15%',padding:'20px'}}><b>E-mail : </b></td>
                            <td style={{width:'50%',border:'1px solid black',bordeCollapse: 'collapse',paddingLeft:'9%'}}><a class="btn btn-link" href="#">{data.email}</a></td>
                        </tr>
                        <tr style={{width:'100%',border:'1px solid black',bordeCollapse: 'collapse'}}>
                            <td style={{width:'50%',border:'1px solid black',bordeCollapse: 'collapse',paddingLeft:'15%',padding:'20px'}}><b>Mobile_No : </b></td>
                            <td style={{width:'50%',border:'1px solid black',bordeCollapse: 'collapse',paddingLeft:'10%'}}>{data.mobile_no}</td>
                        </tr>
                        <tr style={{width:'100%',border:'1px solid black',bordeCollapse: 'collapse'}}>
                            <td style={{width:'50%',border:'1px solid black',bordeCollapse: 'collapse',paddingLeft:'15%',padding:'20px'}}><b>Undertaken_Status : </b></td>
                            <td style={{width:'50%',border:'1px solid black',bordeCollapse: 'collapse',paddingLeft:'10%'}}>{data.undertaken_status == 0 ? 'Insurence Rejected' : 'Insurence Accepted'}</td>
                        </tr>
                    </table>
                </td>
                <td style={{width:'25%',border:'2px solid black',bordeCollapse: 'collapse',padding:'2%'}}>
                    <img src={'http://localhost:4000/' + data.profile_photo} alt="onkar shinde" style={{border:'2px solid black',bordeCollapse: 'collapse'}} height={350} width={300} />
                </td>
            </tr>
            </table>
          </Typography>
        </AccordionDetails>
      </Accordion>
      <Accordion expanded={expanded === 'panel2'} onChange={handleChange('panel2')}>
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls="panel2bh-content"
          id="panel2bh-header"
        >
            <Typography sx={{ width: '33%', flexShrink: 0 }}>
              Address Details
            </Typography>
          <Typography sx={{ color: 'text.secondary' }}>
            You are currently not an owner
          </Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
          <table style={{width:'100%',border:'2px solid black'}}>
            <tr>
                <h3 style={{width:'100%',padding:'10px 0 0 10%'}}>Address Details</h3>
            </tr>
            <tr style={{border:'1px solid black'}}>
                <td style={{width:'50%',border:'2px solid black',bordeCollapse: 'collapse'}}>
                    {add.map((address) => {
                        return(
                        <address style={{padding:'10%'}}>
                        <h4>{address.status} Address of {data.first_name}{' '}{data.last_name}</h4><br />
                            <i><b>Written by {data.first_name}{' '}{data.last_name}.</b></i><br />
                            <i>Visit us at : <a class="btn btn-link" href="#">{data.email}</a></i><br />
                            <i>A/P.{address.city},</i><br />
                            <i>{address.area},</i><br />
                            <i>house_no. {address.house_no},</i><br />
                            <i>Dist. {address.district}, {address.postal_code},</i><br />
                            <i>{address.state}, {address.country}</i>
                            <hr />
                        </address>)
                    })}
                </td>
                <td style={{width:'50%',border:'2px solid black',bordeCollapse: 'collapse',padding:'2.3%'}}>
                    <b>Date_of_Joining<br /><h2>{data.createdTimestamp}</h2></b>
                </td>
            </tr>
        </table>
          </Typography>
        </AccordionDetails>
      </Accordion>
      <Accordion expanded={expanded === 'panel3'} onChange={handleChange('panel3')}>
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls="panel3bh-content"
          id="panel3bh-header"
        >
          <Typography sx={{ width: '33%', flexShrink: 0 }}>
          Vehicle History
          </Typography>
          <Typography sx={{ color: 'text.secondary' }}>
            
          </Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
          <table style={{width:'100%',border:'2px solid black'}}>
            <tr>
                <h3 style={{width:'100%',padding:'10px 0 0 10%'}}>Vehicle History<h6>( The Filtered History is recorded till date : {date}. )</h6></h3>
            </tr>
            
                {vehicles.map((vehicle) => {
                    return(
                <tr>
                    <td style={{width:'66%',border:'2px solid black',bordeCollapse: 'collapse'}}>
                    <table style={{width:'100%',border:'2px solid black',bordeCollapse: 'collapse'}}>
                        <tr style={{width:'100%',border:'1px solid black',bordeCollapse: 'collapse'}}></tr>
                        <tr style={{width:'100%',border:'1px solid black',bordeCollapse: 'collapse'}}>
                            <td style={{width:'50%',border:'1px solid black',bordeCollapse: 'collapse',paddingLeft:'15%',padding:'5px'}}><b>Vehicle_Id : </b></td>
                            <td style={{width:'50%',border:'1px solid black',bordeCollapse: 'collapse',paddingLeft:'10%'}}>{vehicle.vehicle_id}</td>
                        </tr>
                        <tr style={{width:'100%',border:'1px solid black',bordeCollapse: 'collapse'}}>
                            <td style={{width:'50%',border:'1px solid black',bordeCollapse: 'collapse',paddingLeft:'15%',padding:'5px'}}><b>Company_Name : </b></td>
                            <td style={{width:'50%',border:'1px solid black',bordeCollapse: 'collapse',paddingLeft:'10%'}}>{vehicle.company_name}</td>
                        </tr>
                        <tr style={{width:'100%',border:'1px solid black',bordeCollapse: 'collapse'}}>
                            <td style={{width:'50%',border:'1px solid black',bordeCollapse: 'collapse',paddingLeft:'15%',padding:'5px'}}><b>Model: </b></td>
                            <td style={{width:'50%',border:'1px solid black',bordeCollapse: 'collapse',paddingLeft:'9%'}}>{vehicle.model}</td>
                        </tr>
                        <tr style={{width:'100%',border:'1px solid black',bordeCollapse: 'collapse'}}>
                            <td style={{width:'50%',border:'1px solid black',bordeCollapse: 'collapse',paddingLeft:'15%',padding:'5px'}}><b>Chasis_No : </b></td>
                            <td style={{width:'50%',border:'1px solid black',bordeCollapse: 'collapse',paddingLeft:'10%'}}>{vehicle.chasis_no}</td>
                        </tr>
                        <tr style={{width:'100%',border:'1px solid black',bordeCollapse: 'collapse'}}>
                            <td style={{width:'50%',border:'1px solid black',bordeCollapse: 'collapse',paddingLeft:'15%',padding:'5px'}}><b>Engine_No : </b></td>
                            <td style={{width:'50%',border:'1px solid black',bordeCollapse: 'collapse',paddingLeft:'10%'}}>{vehicle.engine_no}</td>
                        </tr>
                        <tr style={{width:'100%',border:'1px solid black',bordeCollapse: 'collapse'}}>
                            <td style={{width:'50%',border:'1px solid black',bordeCollapse: 'collapse',paddingLeft:'15%',padding:'5px'}}><b>Battery_No : </b></td>
                            <td style={{width:'50%',border:'1px solid black',bordeCollapse: 'collapse',paddingLeft:'10%'}}>{vehicle.battery_no}</td>
                        </tr>
                        <tr style={{width:'100%',border:'1px solid black',bordeCollapse: 'collapse'}}>
                            <td style={{width:'50%',border:'1px solid black',bordeCollapse: 'collapse',paddingLeft:'15%',padding:'5px'}}><b>Rto_Reg_No : </b></td>
                            <td style={{width:'50%',border:'1px solid black',bordeCollapse: 'collapse',paddingLeft:'10%'}}>{vehicle.rto_reg_no}</td>
                        </tr>
                        <tr style={{width:'100%',border:'1px solid black',bordeCollapse: 'collapse'}}>
                            <td style={{width:'50%',border:'1px solid black',bordeCollapse: 'collapse',paddingLeft:'15%',padding:'5px'}}><b>Created-Timestamp : </b></td>
                            <td style={{width:'50%',border:'1px solid black',bordeCollapse: 'collapse',paddingLeft:'10%'}}>{vehicle.createdTimestamp}</td>
                        </tr>
                    </table>
                </td>
                <td style={{width:'25%',border:'2px solid black',bordeCollapse: 'collapse'}}>
                    <img src={'http://localhost:4000/' + vehicle.vehicle_pic} alt="onkar shinde" style={{border:'2px solid black',bordeCollapse: 'collapse'}} height={350} width={500} />
                </td>
                </tr>
                    )
                })}
        </table>
          </Typography>
        </AccordionDetails>
      </Accordion>
      <br />
    </div>
  );
}

export default CustomerProfileDetails