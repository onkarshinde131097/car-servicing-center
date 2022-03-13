import * as React from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import { Button, CardActionArea, CardActions } from '@mui/material';

function ServiceCard() {
  return (
    <Card sx={{ display: 'flex' }}>
      <CardActionArea>
      <Box sx={{ display: 'flex', flexDirection: 'column' }}>
        <CardContent sx={{ width: 700 }}>
          <Typography component="div" variant="h5">
            OIL CHANGE
          </Typography>
          <Typography variant="subtitle1" color="text.secondary" component="div">
            The oil and the oil filter need to be periodically replaced; the process is called an oil change. While there is an entire industry surrounding regular oil changes and maintenance, an oil change is a relatively simple car maintenance operation that many car owners can do themselves. It involves draining the oil from the engine into a drip pan, replacing the filter, and adding fresh oil.
            <br />
            
            
          </Typography>
        </CardContent>
        <CardActions>
            <a href='https://youtu.be/iE5RN9tu1rU'>YouTube : https://youtu.be/iE5RN9tu1rU</a>
        </CardActions>
        <CardActions>
            <a href='https://www.bajajauto.com/images/maintainance/pmchart_pulsardtsi220.pdf'>Periodic Maintainence Chart</a>
        </CardActions>
        <CardActions>
           <Button size="small" color="primary">
             Take a Service
           </Button>
        </CardActions>
      </Box>
      </CardActionArea>
      <a href='https://youtu.be/iE5RN9tu1rU'>
      <CardMedia
        component="img"
        sx={{ width: '100%', height: '100%' }}
        image="https://images.pexels.com/photos/7568433/pexels-photo-7568433.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
        alt="oil change"
      />
      </a>
    </Card>
  );
}

export default ServiceCard
