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
        <NavItem eventKey="schedule">
            <NavIcon>
            <BarChartIcon fontSize="small" />
            </NavIcon>
            <NavText>
                Daily Schedules
            </NavText>
            <NavItem eventKey="schedule/linechart">
                <NavText>
                <Link to="/admin/mastertable"><BarChartIcon fontSize="small" />{' '}All schedule</Link>
                </NavText>
            </NavItem>
            <NavItem eventKey="charts/barchart">
            <NavText>
                task 1
            </NavText>
            </NavItem>
        </NavItem>
        <NavItem eventKey="worker">
            <NavIcon>
            <BarChartIcon fontSize="small" />
            </NavIcon>
            <NavText>
                Worker Details
            </NavText>
            <NavItem eventKey="worker/customer details">
                <NavText>
                    Worker and Vehicle Mapping
                </NavText>
            </NavItem>
            <NavItem eventKey="worker/vehicle details">
                <NavText>
                    Worker Details
                </NavText>
            </NavItem>
        </NavItem>
        <NavItem eventKey="customer">
            <NavIcon>
            <PersonAddIcon fontSize="small" />
            </NavIcon>
            <NavText>
                Customer Details
            </NavText>
            <NavItem eventKey="customer/signup">
                <NavText>
                    <Link to="/signup"><PersonAddIcon fontSize="small" />{' '}Customer List</Link>
                </NavText>
            </NavItem>
            <NavItem eventKey="customer/signin">
                <NavText>
                    Find Customer
                </NavText>
            </NavItem>
        </NavItem>
        <NavItem eventKey="work">
            <NavIcon>
            <BarChartIcon fontSize="small" />
            </NavIcon>
            <NavText>
                Work Details
            </NavText>
            <NavItem eventKey="work/details">
                <NavText>
                    Completed Work
                </NavText>
            </NavItem>
            <NavItem eventKey="charts/barchart">
                <NavText>
                    Pending Work
                </NavText>
            </NavItem>
        </NavItem>
    </SideNav.Nav>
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