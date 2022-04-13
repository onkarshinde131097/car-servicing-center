import React from 'react'
import axios from 'axios'
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import { Button, CardActionArea, CardActions } from '@mui/material';
import { URL } from './../../../config';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router';

function MappingService({ service }) {
  const navigate = useNavigate()

  let token = localStorage.getItem('token')
  console.log(token);

    function DeleteService(service){
      console.log(service)

      const url = `${URL}/admin/S_deleteservice/${service}`
      const options = {
        method: 'DELETE',
        headers: { 'token': token },
        url,
      };
      axios(options).then((response)=>{
        const result = response.data
        if(result.status === 'success')
        {
            console.log(result);
            toast.success(`Service deleted successfully by + ${sessionStorage.first_name}`)
        }
        else if(result.status === 'error')
        {
          console.log(result);
          toast.warning('Something is wrong...')
        }
      })
  }
  return (
      <tr>
    <Card sx={{ display: 'flex' }}>
      <Box sx={{ display: 'flex', flexDirection: 'column' }}>
      <CardActionArea>
        <CardContent sx={{ width: 700 }}>
          <Typography component="div" variant="h5">
            {service.service_id}
          </Typography>
          <Typography variant="subtitle1" color="text.secondary" component="div">
            <h3>{service.service_name}</h3>
            <br />
            {service.service_description}       
          </Typography>
        </CardContent>
      </CardActionArea>
        <CardActions>
           <Button size="large" color="primary" >
             Service_Cost : {service.service_cost}
           </Button>
           {sessionStorage.getItem('role') == 'admin' ?
           <>
           <Button variant="outlined" color="success" onClick={()=> navigate('/updateservice',{ state : { data : service }})}>
            EDIT
          </Button>
          <Button variant="outlined" color="error" onClick={()=> DeleteService(service.service_id)}>
            DELETE
          </Button>
          </>
          :
          <>
            { sessionStorage.getItem('customer_id') ?
            <>
              <Button variant="outlined" color="error" onClick={()=> navigate('/takeaservice')}>
                TAKE A SERVICE
              </Button>
            </>
            :
            <>
            </>
            }
          </>
          }
        </CardActions>
      </Box>
      <CardMedia
        component="img"
        sx={{ width: 580, height: 350 }}
        image={'http://localhost:4000/' + service.service_image}
        alt={service.service_image}
        />
    </Card>
    <br />
    </tr>
  )
}


export default MappingService
