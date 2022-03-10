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

  const loadcustomerCountes =() =>{
    const url4 = `${URL}/admin/O_customercounts`
      axios.get(url4).then((response) => {
      const result = response.data
      if (result['status'] == 'success') {
        setCustomerData(result['data'])
        console.log(result)
      }
    })
  }

  useEffect(() => {
    loadcustomerCountes()
  });

  return (
    <ThemeProvider theme={theme}>
      {customerdata.map((customer) => (    
        <Body1 customer={customer} />
      ))}
    </ThemeProvider>
  );
}

export default Sessioncustomerbox

function Body1({customerdata}) {
  var today = new Date();
  var date = today.getFullYear()+'-'+(today.getMonth()+1)+'-'+today.getDate();

  return(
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
        <Box sx={{ color: 'text.secondary' }}>Sessions</Box>
        <Box sx={{ color: 'text.primary', fontSize: 34, fontWeight: 'medium' }}>
          {customerdata}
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
          vs. last week
        </Box>
      </Box>
    </Col>
  )
}
