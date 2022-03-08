import React from 'react';
import SideNav, { NavItem, NavIcon, NavText } from '@trendmicro/react-sidenav';
import { Link } from 'react-router-dom'
// Be sure to include styles at some point, probably during your bootstraping
import '@trendmicro/react-sidenav/dist/react-sidenav.css';
// import Box from '@mui/material/Box';
import SvgIcon from '@mui/material/SvgIcon';
import BarChartIcon from '@mui/icons-material/BarChart';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import './index.css'

function demoNav() {

    function HomeIcon(props) {
        return (
          <SvgIcon {...props}>
            <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
          </SvgIcon>
        );
      }

  return (
<div className='sidebar'>
  <SideNav
    collapseOnSelect Collapse expand='lg' bg="dark" variant="dark"
    onSelect={(selected) => {
    }}
>
    
</SideNav>
</div>
  )
};

export default demoNav;


// SideNavbar Element : 

{/* <NavItem eventKey="charts">
    <NavIcon>
    <BarChartIcon fontSize="small" />
    </NavIcon>
    <NavText>
        Charts
    </NavText>
    <NavItem eventKey="charts/linechart">
        <NavText>
            Line Chart
        </NavText>
    </NavItem>
    <NavItem eventKey="charts/barchart">
        <NavText>
            Bar Chart
        </NavText>
    </NavItem>
</NavItem> */}