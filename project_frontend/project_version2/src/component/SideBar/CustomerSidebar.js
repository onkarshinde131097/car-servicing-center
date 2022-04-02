import React from 'react';
import SideNav, { NavItem, NavIcon, NavText } from '@trendmicro/react-sidenav';
import { Link } from 'react-router-dom';
// Be sure to include styles at some point, probably during your bootstraping
import '@trendmicro/react-sidenav/dist/react-sidenav.css';
// import Box from '@mui/material/Box';
import SvgIcon from '@mui/material/SvgIcon';
import ForumIcon from '@mui/icons-material/Forum';
import CarRepairIcon from '@mui/icons-material/CarRepair';
import PeopleAltIcon from '@mui/icons-material/PeopleAlt';
import EngineeringIcon from '@mui/icons-material/Engineering';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import FeedbackIcon from '@mui/icons-material/Feedback';
import ReportIcon from '@mui/icons-material/Report';
import ConstructionIcon from '@mui/icons-material/Construction';
import { bubble as Menu } from 'react-burger-menu';
import './Sidebar.css'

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
                        <Link to="/home"><HomeIcon style={{color:'white'}} /></Link>
                    </NavIcon>
                    <NavText>
                        <Link to="/home" style={{color:'white',border:'1px solid white',padding:'2px',paddingLeft:'20px',paddingRight:'50px',paddingBottom:'3px',textDecoration:'none'}}>Home</Link>
                    </NavText>
                </NavItem>

                {/* item 2 : Profile_Settings */}        
                <NavItem eventKey="Profile_Settings">
                    <NavIcon>
                        <PeopleAltIcon style={{color:'white'}} />
                    </NavIcon>
                    <NavText>
                        <b>Profile_Settings</b>
                    </NavText>
                    <NavItem eventKey="Profile_Settings/View_Complaint_List" id='Navitem2'>
                        <NavText>
                        <Link to="/updateprofiledetails" style={{color:'black',padding:'4px',paddingLeft:'10px',paddingBottom:'3px',textDecoration:'none'}}>
                            {' '}Update_Profile_Details
                        </Link>
                        </NavText>
                    </NavItem>
                    <NavItem eventKey="Profile_Settings/Update_Complaint_Details" id='Navitem2'>
                        <NavText>
                        <Link to="/customerprofiledetails" style={{color:'black',padding:'4px',paddingLeft:'10px',paddingBottom:'3px',textDecoration:'none'}}>
                            {' '}View_Profile
                        </Link>
                        </NavText>
                    </NavItem>
                    <NavItem eventKey="Profile_Settings/Delete_Complaint" id='Navitem2'>
                        <NavText>
                        <Link to="/updateprofiledetails" style={{color:'black',padding:'4px',paddingLeft:'10px',paddingBottom:'3px',textDecoration:'none'}}>
                            {' '}Change_Profile_Picture
                        </Link>
                        </NavText>
                    </NavItem>
                    <NavItem eventKey="Profile_Settings/Delete_Complaint" id='Navitem2'>
                        <NavText>
                        <Link to="/updateprofiledetails" style={{color:'black',padding:'4px',paddingLeft:'10px',paddingBottom:'3px',textDecoration:'none'}}>
                            {' '}Remove_Profile_Picture
                        </Link>
                        </NavText>
                    </NavItem>
                </NavItem>

                {/* item 3 : Inquiry_Details */}        
                <NavItem eventKey="Profile_Settings">
                    <NavIcon>
                        <ForumIcon style={{color:'white'}} />
                    </NavIcon>
                    <NavText>
                        <b>Inquiry_Details</b>
                    </NavText>
                    <NavItem eventKey="Profile_Settings/View_Complaint_List" id='Navitem2'>
                        <NavText>
                        <Link to="/addnewinquiry" style={{color:'black',padding:'4px',paddingLeft:'10px',paddingBottom:'3px',textDecoration:'none'}}>
                            {' '}Add_Inquiry
                        </Link>
                        </NavText>
                    </NavItem>
                    <NavItem eventKey="Profile_Settings/Reply_to_Complaint" id='Navitem2'>
                        <NavText>
                        <Link to="/inquirydetails" style={{color:'black',padding:'4px',paddingLeft:'10px',paddingBottom:'3px',textDecoration:'none'}}>
                            {' '}View_Inquiry_Details
                        </Link>
                        </NavText>
                    </NavItem>
                    <NavItem eventKey="Profile_Settings/Update_Complaint_Details" id='Navitem2'>
                        <NavText>
                        <Link to="/editinquiry" style={{color:'black',padding:'4px',paddingLeft:'10px',paddingBottom:'3px',textDecoration:'none'}}>
                            {' '}Update_Inquiry
                        </Link>
                        </NavText>
                    </NavItem>
                    <NavItem eventKey="Profile_Settings/Delete_Complaint" id='Navitem2'>
                        <NavText>
                        <Link to="/inquirydetails" style={{color:'black',padding:'4px',paddingLeft:'10px',paddingBottom:'3px',textDecoration:'none'}}>
                            {' '}Delete_Inquiry
                        </Link>
                        </NavText>
                    </NavItem>
                </NavItem>

                {/* item 4 : Service_Details */}        
                <NavItem eventKey="Service_Details">
                    <NavIcon>
                        <ConstructionIcon style={{color:'white'}} />
                    </NavIcon>
                    <NavText>
                        <b>Service_Details</b>
                    </NavText>
                    <NavItem eventKey="Profile_Settings/View_Complaint_List" id='Navitem2'>
                        <NavText>
                        <Link to="/showservices" style={{color:'black',padding:'4px',paddingLeft:'10px',paddingBottom:'3px',textDecoration:'none'}}>
                            {' '}Service_Details_list
                        </Link>
                        </NavText>
                    </NavItem>
                    <NavItem eventKey="Profile_Settings/Reply_to_Complaint" id='Navitem2'>
                        <NavText>
                        <Link to="/takeaservice" style={{color:'black',padding:'4px',paddingLeft:'10px',paddingBottom:'3px',textDecoration:'none'}}>
                            {' '}Take_A_Service
                        </Link>
                        </NavText>
                    </NavItem>
                </NavItem>

                {/* item 5 : Vehicle_Details */}        
                <NavItem eventKey="Vehicle_Details">
                    <NavIcon>
                        <CarRepairIcon style={{color:'white'}} />
                    </NavIcon>
                    <NavText>
                        <b>Vehicle_Details</b>
                    </NavText>
                    <NavItem eventKey="Profile_Settings/View_Complaint_List" id='Navitem2'>
                        <NavText>
                        <Link to="/vehicleregistration" style={{color:'black',padding:'4px',paddingLeft:'10px',paddingBottom:'3px',textDecoration:'none'}}>
                            {' '}Add_Vehicle_Details
                        </Link>
                        </NavText>
                    </NavItem>
                    <NavItem eventKey="Profile_Settings/Reply_to_Complaint" id='Navitem2'>
                        <NavText>
                        <Link to="/mastertable" style={{color:'black',padding:'4px',paddingLeft:'10px',paddingBottom:'3px',textDecoration:'none'}}>
                            {' '}View_Vehicle_Details_List
                        </Link>
                        </NavText>
                    </NavItem>
                    <NavItem eventKey="Profile_Settings/Update_Complaint_Details" id='Navitem2'>
                        <NavText>
                        <Link to="/mastertable" style={{color:'black',padding:'4px',paddingLeft:'10px',paddingBottom:'3px',textDecoration:'none'}}>
                            {' '}Update_Vehicle_Details
                        </Link>
                        </NavText>
                    </NavItem>
                </NavItem>

                {/* item 6 : Work_Details */}        
                <NavItem eventKey="Profile_Settings">
                    <NavIcon>
                        <EngineeringIcon style={{color:'white'}} />
                    </NavIcon>
                    <NavText>
                        <b>Work_Details</b>
                    </NavText>
                    <NavItem eventKey="Profile_Settings/Reply_to_Complaint" id='Navitem2'>
                        <NavText>
                        <Link to="/completedworkstatus" style={{color:'black',padding:'4px',paddingLeft:'10px',paddingBottom:'3px',textDecoration:'none'}}>
                            {' '}View_Completed_Work_Status
                        </Link>
                        </NavText>
                    </NavItem>
                    <NavItem eventKey="Profile_Settings/Reply_to_Complaint" id='Navitem2'>
                        <NavText>
                        <Link to="/pendingworkstatus" style={{color:'black',padding:'4px',paddingLeft:'10px',paddingBottom:'3px',textDecoration:'none'}}>
                            {' '}View_Pending_Work_Status
                        </Link>
                        </NavText>
                    </NavItem>
                    <NavItem eventKey="Profile_Settings/Update_Complaint_Details" id='Navitem2'>
                        <NavText>
                        <Link to="/vpickupdropstatus" style={{color:'black',padding:'4px',paddingLeft:'10px',paddingBottom:'3px',textDecoration:'none'}}>
                            {' '}View_Pickup_&_Drop_Status
                        </Link>
                        </NavText>
                    </NavItem>
                    <NavItem eventKey="Profile_Settings/Delete_Complaint" id='Navitem2'>
                        <NavText>
                        <Link to="/finalinspectionlist" style={{color:'black',padding:'4px',paddingLeft:'10px',paddingBottom:'3px',textDecoration:'none'}}>
                            {' '}Master_work_Status
                        </Link>
                        </NavText>
                    </NavItem>
                </NavItem>

                {/* item 7 : Payment_Details */}
                <NavItem eventKey="Payment_Details" id='Navitem1'>
                    <NavIcon>
                        <AccountBalanceIcon style={{color:'white'}} />
                    </NavIcon>
                    <NavText>
                        <b>Payment_Details</b>
                    </NavText>
                    <NavItem eventKey="Payment_Details/Vehicle_Information">
                        <NavText>
                        <b>View_Payment_Details</b>
                        </NavText>
                    </NavItem>
                    <NavItem eventKey="Vehicle_Information/Vehcile_Details_List" id='Navitem2'>
                        <NavText>
                        <Link to="/paymentdetails" style={{color:'black',padding:'4px',paddingLeft:'10px',paddingBottom:'3px',textDecoration:'none'}}>
                            {' '}Payment_Details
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
                        <Link to="/addnewcomplaint" style={{color:'black',padding:'4px',paddingLeft:'10px',paddingBottom:'3px',textDecoration:'none'}}>
                            {' '}Add_Complaint_Details
                        </Link>
                        </NavText>
                    </NavItem>
                    <NavItem eventKey="Profile_Settings/Reply_to_Complaint" id='Navitem2'>
                        <NavText>
                        <Link to="/mastercomplaint" style={{color:'black',padding:'4px',paddingLeft:'10px',paddingBottom:'3px',textDecoration:'none'}}>
                            {' '}View_Complaint_Details
                        </Link>
                        </NavText>
                    </NavItem>
                    <NavItem eventKey="Profile_Settings/Update_Complaint_Details" id='Navitem2'>
                        <NavText>
                        <Link to="/editcomplaintdata" style={{color:'black',padding:'4px',paddingLeft:'10px',paddingBottom:'3px',textDecoration:'none'}}>
                            {' '}Update_Complaint_Details
                        </Link>
                        </NavText>
                    </NavItem>
                    <NavItem eventKey="Profile_Settings/Delete_Complaint" id='Navitem2'>
                        <NavText>
                        <Link to="/mastercomplaint" style={{color:'black',padding:'4px',paddingLeft:'10px',paddingBottom:'3px',textDecoration:'none'}}>
                            {' '}Delete_Complaint_Details
                        </Link>
                        </NavText>
                    </NavItem>
                </NavItem>

                {/* item 9 : Feedback_Details */}
                <NavItem eventKey="Feedback_Details">
                    <NavIcon>
                        <FeedbackIcon style={{color:'white'}} />
                    </NavIcon>
                    <NavText>
                        <b>Feedback_Details</b>
                    </NavText>
                    <NavItem eventKey="Feedback_Details/View_Customer_List" id='Navitem2'>
                        <NavText>
                        <Link to="/departmentalfeedback" style={{color:'black',padding:'4px',paddingLeft:'10px',paddingBottom:'3px',textDecoration:'none'}}>
                            {' '}View_Feedback_&_Rating's
                        </Link>
                        </NavText>
                    </NavItem>
                    <NavItem eventKey="Customer_Details/Find_A_Customer" id='Navitem2'>
                        <NavText>
                        <Link to="/departmentalfeedback" style={{color:'black',padding:'4px',paddingLeft:'10px',paddingBottom:'3px',textDecoration:'none'}}>
                            {' '}Update_Feedback_&_Rating's
                        </Link>
                        </NavText>
                    </NavItem>
                    <NavItem eventKey="Customer_Details/Delete_Customer" id='Navitem2'>
                        <NavText>
                        <Link to="/addfeedback" style={{color:'black',padding:'4px',paddingLeft:'10px',paddingBottom:'3px',textDecoration:'none'}}>
                            {' '}Give_Feedback_&_Rating's
                        </Link>
                        </NavText>
                    </NavItem>
                    <NavItem eventKey="Customer_Details/Block_Customer" id='Navitem2'>
                        <NavText>
                        <Link to="/departmentalfeedback" style={{color:'black',padding:'4px',paddingLeft:'10px',paddingBottom:'3px',textDecoration:'none'}}>
                            {' '}Delete_Feedback_&_Rating's
                        </Link>
                        </NavText>
                    </NavItem>
                </NavItem>
            </SideNav.Nav>
        </SideNav>
    </Menu>
  );
};
