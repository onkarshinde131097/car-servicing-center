import React from 'react'
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import Typography from '@mui/material/Typography';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { formatDate, formatDateAgo } from '../../Utils'
import axios from 'axios';
import { URL } from './../../config';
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

function ProfiledetailsAdministrtor() {
    const [master, setMaster] = useState([])
    const [expanded, setExpanded] = useState(false)

    const navigate = useNavigate()
    let token = localStorage.getItem('token')
    console.log(token);

    const handleChange = (panel) => (event, isExpanded) => {
        setExpanded(isExpanded ? panel : false);
      };

    const loadCompletedprofileDetails = () => {
      const url = `${URL}/admin/A_profile/${sessionStorage.getItem('staff_id')}`
      const options = {
        method: 'GET',
        headers: { 'token': token },
        url,
      };
      axios(options).then((Response) => {
          const result = Response.data
          console.log(result['data'])
          if (result['status'] == 'success') {
            setMaster(result.data)
            console.log(result)
          }
          else
          {
            console.log(result);
          }
      })
    }

    useEffect((e) => {
        loadCompletedprofileDetails()
    }, [])

    return (
    <div>
      <br />
          <Card sx={{ display: 'flex' }}>
              <CardActionArea>
                <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                  <CardContent>
                    <Typography component="div" variant="h5">
                    <h1 style={styles.heading2}>Administration Profile Page</h1>
                    <h4>Staff_Id : {master.staff_id}</h4>
                    </Typography>
                  </CardContent>
                </Box>
              </CardActionArea>
          </Card>
      <Button style={{margin:'2%'}} className='btn btn-success' onClick={() => navigate('/updatestaffprofiledetails',{ state : { data : master }})}>Edit_Profile_Details</Button>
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
                            <td style={{width:'50%',border:'1px solid black',bordeCollapse: 'collapse',paddingLeft:'15%',padding:'20px'}}><b>Staff_Id : </b></td>
                            <td style={{width:'50%',border:'1px solid black',bordeCollapse: 'collapse',paddingLeft:'10%'}}>{master.staff_id}</td>
                        </tr>
                        <tr style={{width:'100%',border:'1px solid black',bordeCollapse: 'collapse'}}>
                            <td style={{width:'50%',border:'1px solid black',bordeCollapse: 'collapse',paddingLeft:'15%',padding:'20px'}}><b>Dept_Id : </b></td>
                            <td style={{width:'50%',border:'1px solid black',bordeCollapse: 'collapse',paddingLeft:'10%'}}>{master.dept_id}</td>
                        </tr>

                        <tr style={{width:'100%',border:'1px solid black',bordeCollapse: 'collapse'}}>
                            <td style={{width:'50%',border:'1px solid black',bordeCollapse: 'collapse',paddingLeft:'15%',padding:'20px'}}><b>Full_Name : </b></td>
                            <td style={{width:'50%',border:'1px solid black',bordeCollapse: 'collapse',paddingLeft:'10%'}}>Mr/mrs. {master.first_name}{' '}{master.last_name}</td>
                        </tr>
                        <tr style={{width:'100%',border:'1px solid black',bordeCollapse: 'collapse'}}>
                            <td style={{width:'50%',border:'1px solid black',bordeCollapse: 'collapse',paddingLeft:'15%',padding:'20px'}}><b>E-mail : </b></td>
                            <td style={{width:'50%',border:'1px solid black',bordeCollapse: 'collapse',paddingLeft:'9%'}}><a class="btn btn-link" href="#">{master.email}</a></td>
                        </tr>
                        <tr style={{width:'100%',border:'1px solid black',bordeCollapse: 'collapse'}}>
                            <td style={{width:'50%',border:'1px solid black',bordeCollapse: 'collapse',paddingLeft:'15%',padding:'20px'}}><b>Mobile_No : </b></td>
                            <td style={{width:'50%',border:'1px solid black',bordeCollapse: 'collapse',paddingLeft:'10%'}}>{master.mobile_no}</td>
                        </tr>
                        <tr style={{width:'100%',border:'1px solid black',bordeCollapse: 'collapse'}}>
                            <td style={{width:'50%',border:'1px solid black',bordeCollapse: 'collapse',paddingLeft:'15%',padding:'20px'}}><b>Date_of_Joining<br /></b></td>
                            <td style={{width:'50%',border:'1px solid black',bordeCollapse: 'collapse',paddingLeft:'10%'}}>on {formatDate(master.createdTimestamp)} ({formatDateAgo(master.createdTimestamp)})</td>
                        </tr>
                    </table>
                </td>
                <td style={{border:'2px solid black',bordeCollapse: 'collapse',padding:'0 5% 0 5%'}}>
                    <img src={'http://localhost:4000/' + master.profile_photo} alt="onkar shinde" style={{border:'2px solid black',bordeCollapse: 'collapse'}} height={350} width={300} />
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
                        <address style={{padding:'10%'}}>
                        <h4>Profile Address of {master.first_name}{' '}{master.last_name}</h4><br />
                            <i><b>Written by {master.first_name}{' '}{master.last_name}.</b></i><br />
                            <i>Visit us at : <a class="btn btn-link" href="#">{master.email}</a></i><br />
                            <i>A/P.{master.city},</i><br />
                            <i>{master.area},</i><br />
                            <i>house_no. {master.house_no},</i><br />
                            <i>Dist. {master.district}, {master.postal_code},</i><br />
                            <i><b>{master.country}</b></i>
                            <hr />
                        </address>
                </td>
                <td style={{width:'25%',border:'2px solid black',bordeCollapse: 'collapse',padding:'0 5% 0 5%'}}>
                    <img src={'http://localhost:4000/' + master.documents} alt="onkar shinde" style={{border:'2px solid black',bordeCollapse: 'collapse'}} height={350} width={280} />
                </td>
            </tr>
        </table>
          </Typography>
        </AccordionDetails>
      </Accordion>
      <br />
    </div>
  )
}

export default ProfiledetailsAdministrtor