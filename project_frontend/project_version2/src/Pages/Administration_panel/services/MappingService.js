import React from 'react'
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import { Button, CardActionArea, CardActions } from '@mui/material';

export default function MappingService({ service }) {
  return (
      <tr>
    <Card sx={{ display: 'flex' }}>
      <CardActionArea>
      <Box sx={{ display: 'flex', flexDirection: 'column' }}>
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
        <CardActions>
           <Button size="small" color="primary" defaultValue={service.service_id}>
             Take a Service
           </Button>
        </CardActions>
      </Box>
      </CardActionArea>
      <CardMedia
        component="img"
        sx={{ width: 580, height: 350 }}
        image={'http://localhost:4000/' + service.service_image}
        alt="oil change"
      />
    </Card>
    <br />
    </tr>
  )
}
