import React from 'react';
import SideNav, { NavItem, NavIcon, NavText } from '@trendmicro/react-sidenav';
import { Link } from 'react-router-dom'
// Be sure to include styles at some point, probably during your bootstraping
import '@trendmicro/react-sidenav/dist/react-sidenav.css';
// import Box from '@mui/material/Box';

import SvgIcon from '@mui/material/SvgIcon';
import ScheduleIcon from '@mui/icons-material/Schedule';
import CarRepairIcon from '@mui/icons-material/CarRepair';
import PeopleAltIcon from '@mui/icons-material/PeopleAlt';
import EngineeringIcon from '@mui/icons-material/Engineering';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import FeedbackIcon from '@mui/icons-material/Feedback';
import ReportIcon from '@mui/icons-material/Report';

import { bubble as Menu } from 'react-burger-menu';
import './Sidebar.css';

export default props => {
  function HomeIcon(props) {
    return (
      <SvgIcon {...props}>
        <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
      </SvgIcon>
    );
  }
  return (
<Menu style={{width:'50%'}}>
    <SideNav style={{marginLeft:'10px',background:'#0000005a'}} collapseOnSelect Collapse>
        <SideNav.Toggle defaultSelected={{Selection:'true'}}/>
        <SideNav.Nav defaultSelected="home">

            {/* item 1 : HOME */}
            <NavItem eventKey="home">
                <NavIcon>
                    <Link to="/workerhome"><HomeIcon style={{color:'white'}} /></Link>
                </NavIcon>
                <NavText>
                    <Link to="/workerhome" style={{color:'white',border:'1px solid white',padding:'2px',paddingLeft:'20px',paddingRight:'50px',paddingBottom:'3px',textDecoration:'none'}}>Home</Link>
                </NavText>
            </NavItem>

            {/* item 2 : Vehicle_Details */}
            <NavItem eventKey="Vehicle_Details" id='Navitem1'>
                    <NavIcon>
                      <CarRepairIcon style={{color:'white'}} />
                    </NavIcon>
                    <NavText>
                        <b>Vehicle_Details</b>
                    </NavText>
                    <NavItem eventKey="Vehicle_Details/Vehicle_Information">
                        <NavText>
                        <b>Vehicle_Information</b>
                        </NavText>
                    </NavItem>
                    <NavItem eventKey="Vehicle_Information/Vehcile_Details_List" id='Navitem2'>
                        <NavText>
                        <Link to="/vehicledetailsstatus" style={{color:'black',padding:'4px',paddingLeft:'10px',paddingBottom:'3px',textDecoration:'none'}}>
                            {' '}Vehcile_Details_List
                        </Link>
                        </NavText>
                    </NavItem>
                    <NavItem eventKey="Vehicle_Information/Pick-up_&_drop_Status" id='Navitem2'>
                        <NavText>
                        <Link to="/vehicledetailsstatus" style={{color:'black',padding:'4px',paddingLeft:'10px',paddingBottom:'3px',textDecoration:'none'}}>
                            {' '}Pick-up_&_drop_Status
                        </Link>
                        </NavText>
                    </NavItem>
                    <NavItem eventKey="Vehicle_Information/Worker_&_Vehicle_Mapping" id='Navitem2'>
                        <NavText>
                        <Link to="/admin/mastertable" style={{color:'black',padding:'4px',paddingLeft:'10px',paddingBottom:'3px',textDecoration:'none'}}>
                            {' '}Worker_&_Vehicle_Mapping
                        </Link>
                        </NavText>
                    </NavItem>
                    <NavItem eventKey="Vehicle_Details/Vehicle_Inspection">
                        <NavText>
                        <b>Vehicle_Inspection</b>
                        </NavText>
                    </NavItem>
                    <NavItem eventKey="Vehicle_Inspection/Inspection_WorkStatus_List" id='Navitem2'>
                        <NavText>
                        <Link to="/inspectinfo" style={{color:'black',padding:'4px',paddingLeft:'10px',paddingBottom:'3px',textDecoration:'none'}}>
                            {' '}Inspection_WorkStatus_List
                        </Link>
                        </NavText>
                    </NavItem>
                    <NavItem eventKey="Vehicle_Inspection/Inspection_Dept'L_WorkStatus" id='Navitem2'>
                        <NavText>
                        <Link to="/inspectdeptinfo" style={{color:'black',padding:'4px',paddingLeft:'10px',paddingBottom:'3px',textDecoration:'none'}}>
                            {' '}Inspection_Dept'L_WorkStatus
                        </Link>
                        </NavText>
                    </NavItem>
                   
                    <NavItem eventKey="Vehicle_Details/Service_Details">
                        <NavText>
                        <b>Service_Details</b>
                        </NavText>
                    </NavItem>
                    <NavItem eventKey="Service_Details/Service_Details_List" id='Navitem2'>
                        <NavText>
                        <Link to="/servicedetailsListinfo" style={{color:'black',padding:'4px',paddingLeft:'10px',paddingBottom:'3px',textDecoration:'none'}}>
                            {' '}Service_Details_List
                        </Link>
                        </NavText>
                    </NavItem>
                    <NavItem eventKey="Service_Details/Service_Details_History" id='Navitem2'>
                        <NavText>
                        <Link to="/admin/mastertable" style={{color:'black',padding:'4px',paddingLeft:'10px',paddingBottom:'3px',textDecoration:'none'}}>
                            {' '}Service_Details_History
                        </Link>
                        </NavText>
                    </NavItem>
                </NavItem>

                {/* item 3 : Customer_Details */}
                <NavItem eventKey="Customer_Details">
                    <NavIcon>
                        <PeopleAltIcon style={{color:'white'}} />
                    </NavIcon>
                    <NavText>
                        <b>Customer_Details</b>
                    </NavText>
                    <NavItem eventKey="Customer_Details/View_Customer_List" id='Navitem2'>
                        <NavText>
                        <Link to="/wokermaster" style={{color:'black',padding:'4px',paddingLeft:'10px',paddingBottom:'3px',textDecoration:'none'}}>
                            {' '}View_Customer_List
                        </Link>
                        </NavText>
                    </NavItem>
                    <NavItem eventKey="Customer_Details/Find_A_Customer" id='Navitem2'>
                        <NavText>
                        <Link to="/admin/mastertable" style={{color:'black',padding:'4px',paddingLeft:'10px',paddingBottom:'3px',textDecoration:'none'}}>
                            {' '}Find_A_Customer
                        </Link>
                        </NavText>
                    </NavItem>
                </NavItem>

                {/* item 4 : Daily_Schedules */}
                <NavItem eventKey="Daily_schedule" >
                    <NavIcon>
                        <ScheduleIcon style={{color:'white'}}  /> 
                    </NavIcon>
                    <NavText>
                        <b>Daily_Schedules</b>
                    </NavText>
                    <NavItem eventKey="Daily_schedule/workdetails">
                    <NavText>
                        <b>Work_details</b>
                    </NavText>
                    </NavItem>
                    <NavItem eventKey="workdetails/View_Work_Details" id='Navitem2'>
                        <NavText>
                        <Link to="/admin/mastertable" style={{color:'black',padding:'4px',paddingLeft:'10px',paddingBottom:'3px',textDecoration:'none'}}>
                            {' '}View_Work_Details
                        </Link>
                        </NavText>
                    </NavItem>
                    <NavItem eventKey="Daily_schedule/Inquiry_Details">
                    <NavText>
                        <b>Inquiry_Details</b>
                    </NavText>
                    </NavItem>
                    <NavItem eventKey="Inquiry_Details/View_All_Inquiries" id='Navitem2'>
                        <NavText>
                        <Link to="/inquirydetails" style={{color:'black',padding:'4px',paddingLeft:'10px',paddingBottom:'3px',textDecoration:'none'}}>
                            {' '}View_All_Inquiries
                        </Link>
                        </NavText>
                    </NavItem>
                    <NavItem eventKey="Daily_schedule/Registration_Details" id='Navitem2'>
                    <NavText>
                        <b>Registration_Details</b>
                    </NavText>
                    </NavItem>
                    <NavItem eventKey="Registration_Details/New_Registrations" id='Navitem2'>
                        <NavText>
                        <Link to="/admin/mastertable" style={{color:'black',padding:'4px',paddingLeft:'10px',paddingBottom:'3px',textDecoration:'none'}}>
                            {' '}New_Registrations
                        </Link>
                        </NavText>
                    </NavItem>
                    
                </NavItem>

                {/* item 5 : Worker_Details */}
                <NavItem eventKey="Worker_Details">
                    <NavIcon>
                        <EngineeringIcon style={{color:'white'}} />
                    </NavIcon>
                    <NavText>
                        <b>Worker_Details</b>
                    </NavText>
                    <NavItem eventKey="Worker_Details/View_Worker_List" id='Navitem2'>
                        <NavText>
                        <Link to="/deptWorkerListInfo" style={{color:'black',padding:'4px',paddingLeft:'10px',paddingBottom:'3px',textDecoration:'none'}}>
                            View Members
                        </Link>
                        </NavText>
                    </NavItem>
                </NavItem>

                {/* item 6 : Payment_Details */}
                <NavItem eventKey="Payment_Details">
                    <NavIcon>
                        <AccountBalanceIcon style={{color:'white'}} />
                    </NavIcon>
                    <NavText>
                        <b>Payment_Details</b>
                    </NavText>
                    <NavItem eventKey="Payment_Details/Completed_payment_status" id='Navitem2'>
                        <NavText>
                        <Link to="/admin/mastertable" style={{color:'black',padding:'4px',paddingLeft:'10px',paddingBottom:'3px',textDecoration:'none'}}>
                            {' '}Completed_payment_status
                        </Link>
                        </NavText>
                    </NavItem>
                    <NavItem eventKey="Payment_Details/Due_Payment_status" id='Navitem2'>
                        <NavText>
                        <Link to="/admin/mastertable" style={{color:'black',padding:'4px',paddingLeft:'10px',paddingBottom:'3px',textDecoration:'none'}}>
                            {' '}Due_Payment_status
                        </Link>
                        </NavText>
                    </NavItem>        
                </NavItem>

                {/* item 7 : Feedback_Details */}
                <NavItem eventKey="Feedback_Details">
                    <NavIcon>
                        <FeedbackIcon style={{color:'white'}} />
                    </NavIcon>
                    <NavText>
                        <b>Feedback_Details</b>
                    </NavText>
                    <NavItem eventKey="Feedback_Details/View_Feedback_List" id='Navitem2'>
                        <NavText>
                        <Link to="/admin/mastertable" style={{color:'black',padding:'4px',paddingLeft:'10px',paddingBottom:'3px',textDecoration:'none'}}>
                            {' '}View_Feedback_List
                        </Link>
                        </NavText>
                    </NavItem>
                    <NavItem eventKey="Feedback_Details/Reply_to_Feedback" id='Navitem2'>
                        <NavText>
                        <Link to="/admin/mastertable" style={{color:'black',padding:'4px',paddingLeft:'10px',paddingBottom:'3px',textDecoration:'none'}}>
                            {' '}Reply_to_Feedback
                        </Link>
                        </NavText>
                    </NavItem>
                </NavItem>

                {/* item 8 : Complaint_Details */}        
                <NavItem eventKey="Complaint_Details">
                    <NavIcon>
                        <ReportIcon style={{color:'white'}} />
                    </NavIcon>
                    <NavText>
                        <b>Complaint_Details</b>
                    </NavText>
                    <NavItem eventKey="Complaint_Details/View_Complaint_List" id='Navitem2'>
                        <NavText>
                        <Link to="/admin/mastertable" style={{color:'black',padding:'4px',paddingLeft:'10px',paddingBottom:'3px',textDecoration:'none'}}>
                            {' '}View_Complaint_List
                        </Link>
                        </NavText>
                    </NavItem>
                    <NavItem eventKey="Complaint_Details/Reply_to_Complaint" id='Navitem2'>
                        <NavText>
                        <Link to="/admin/mastertable" style={{color:'black',padding:'4px',paddingLeft:'10px',paddingBottom:'3px',textDecoration:'none'}}>
                            {' '}Reply_to_Complaint
                        </Link>
                        </NavText>
                    </NavItem>
                </NavItem>
        </SideNav.Nav>
    </SideNav>
    </Menu>
  );
};
