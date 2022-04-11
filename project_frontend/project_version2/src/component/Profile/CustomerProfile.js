import React from 'react'
import axios from 'axios';
import { useEffect,useState } from 'react';
import { URL } from './../../config';
import { useNavigate } from 'react-router';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import { CardActionArea } from '@mui/material';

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

function CustomerProfile() {
    const [data,setData] = useState([])
    const [add,setAdd] = useState([])
    const [vehicles,setVehicles] = useState([])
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

    const loadProfilesAddress =() =>{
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

    const loadvehicledetails =() =>{
        const url = `${URL}/vehicle/V_cuvehicledetails/${customer_id}`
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
        loadProfilesAddress()
        loadvehicledetails()
    }, []);


  return (
    <div>
        <hr />
        <br />
            <Card sx={{ display: 'flex' }}>
                <CardActionArea>
                <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                    <CardContent>
                    <Typography component="div" variant="h5">
                        <h1 style={styles.heading2}>Profile Details Page</h1><br />
                        <h6>Customer_id : {data.customer_id}</h6>
                    </Typography>
                    </CardContent>
                </Box>
                </CardActionArea>
            </Card>
        <br />
        <hr />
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
                <td style={{width:'25%',border:'2px solid black',bordeCollapse: 'collapse',padding:'0 5% 0 5%'}}>
                    <img src={'http://localhost:4000/' + data.profile_photo} alt="onkar shinde" style={{border:'2px solid black',bordeCollapse: 'collapse'}} height={350} width={280} />
                </td>
            </tr>
            </table>
            <table style={{width:'100%',border:'2px solid black'}}>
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
        <table style={{width:'100%',border:'2px solid black'}}>
            <tr>
                <h3 style={{width:'100%',padding:'10px 0 0 10%'}}>Vehicle History</h3>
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
        <br />
        <a href="#top" className='btn btn-primary'>GO TO TOP</a>
        <br />
    </div>
  )
}

export default CustomerProfile