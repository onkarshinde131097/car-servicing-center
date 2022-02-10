import React from 'react';
import SideNav, { NavItem, NavIcon, NavText } from '@trendmicro/react-sidenav';
import { Link, Route, Router } from 'react-router-dom'
// Be sure to include styles at some point, probably during your bootstraping
import '@trendmicro/react-sidenav/dist/react-sidenav.css';
// import Fab from '@mui/material/Fab';
// import AddIcon from '@mui/icons-material/Add';
import Box from '@mui/material/Box';
//import { AccessAlarm, ThreeDRotation } from '@mui/icons-material';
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
  <SideNav
    onSelect={(HomeIcon) => {
        
    }}
    id='sidenav'
>
    <SideNav.Toggle />
    <SideNav.Nav defaultSelected="home" >
        <NavItem eventKey="home">
            <NavIcon>
                <Link to="/home"><HomeIcon fontSize="small" /></Link>
            </NavIcon>
            <NavText>
                Home
            </NavText>
        </NavItem>
        <NavItem eventKey="charts">
            <NavIcon>
            <BarChartIcon fontSize="small" />
            </NavIcon>
            <NavText>
                Charts
            </NavText>
            <NavItem eventKey="charts/linechart">
                <NavText>
                <Link to="/admin/mastertable"><BarChartIcon fontSize="small" /></Link>
                </NavText>
            </NavItem>
            <NavItem eventKey="charts/barchart">
                <NavText>
                    Bar Chart
                </NavText>
            </NavItem>
        </NavItem>
        <NavItem eventKey="customer">
            <NavIcon>
            <BarChartIcon fontSize="small" />
            </NavIcon>
            <NavText>
            customer
            </NavText>
            <NavItem eventKey="customer/customer details">
                <NavText>
                customer details
                </NavText>
            </NavItem>
            <NavItem eventKey="customer/vehicle details">
                <NavText>
                vehicle details
                </NavText>
            </NavItem>
        </NavItem>
        <NavItem eventKey="person">
            <NavIcon>
            <PersonAddIcon fontSize="small" />
            </NavIcon>
            <NavText>
                People
            </NavText>
            <NavItem eventKey="person/signup">
                <NavText>
                <Link to="/signup"><PersonAddIcon fontSize="small" />Sign up</Link>
                </NavText>
            </NavItem>
            <NavItem eventKey="person/signin">
                <NavText>
                    Sign In
                </NavText>
            </NavItem>
        </NavItem>
        <NavItem eventKey="charts">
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
        </NavItem>
        <NavItem eventKey="charts">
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
        </NavItem>
    </SideNav.Nav>
</SideNav>
  )
};


export default demoNav;
