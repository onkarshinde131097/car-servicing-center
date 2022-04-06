import React from 'react';
import axios from 'axios';
import { useState, useEffect } from 'react';
import { Box, ThemeProvider, createTheme } from '@mui/system';
import { Col } from 'react-bootstrap';
import { URL } from '../../config';

const theme = createTheme({
  palette: {
    background: {
      paper: '#fff',
    },
    text: {
      primary: '#173A5E',
      secondary: '#46505A',
    },
    action: {
      active: '#001E3C',
    },
    success: {
      dark: '#009688',
    },
  },
});

function Sessioncustomerbox() {
  const [customerdata,setCustomerData] = useState([])
  var today = new Date();
  var date = today.getFullYear()+'-'+(today.getMonth()+1)+'-'+today.getDate();

  const loadcustomerCountes =() =>{
    const url = `${URL}/admin/O_customercounts`
    
    let token = localStorage.getItem('token')
    console.log(token);
    const options = {
      method: 'GET',
      headers: { 'token': token },
      url,
    };
      axios(options).then((response) => {
      const result = response.data
      if (result['status'] == 'success') {
        setCustomerData(result['data'])
        console.log(result)
      }
    })
  }

  useEffect(() => {
    loadcustomerCountes()
  },[]);

  return (
    <ThemeProvider theme={theme}>
    <Col>
      <Box
        sx={{
          bgcolor: 'background.paper',
          boxShadow: 1,
          borderRadius: 2,
          p: 2,
          minWidth: 300,
          paddingRight:1
        }}
        style={{border:'1px solid black',marginRight:'20px'}}
      >
        <Box sx={{ color: 'text.secondary' }}>Customer_Counts</Box>
        <Box sx={{ color: 'text.primary', fontSize: 34, fontWeight: 'medium' }}>
          <h1>{customerdata.customer_count}</h1>
        </Box>
        <Box
          sx={{
            color: 'success.dark',
            display: 'inline',
            fontWeight: 'bold',
            mx: 0.5,
            fontSize: 14,
          }}
        >
          {date}
        </Box>
        <Box sx={{ color: 'text.secondary', display: 'inline', fontSize: 14 }}>
            from Organization Established
        </Box>
      </Box>
    </Col>
    </ThemeProvider>
  );
}

export default Sessioncustomerbox


  
