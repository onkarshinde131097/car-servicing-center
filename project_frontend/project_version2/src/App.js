// react imports
import React from 'react'
import { BrowserRouter, Route, Routes, Link } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
// component imports
import Footer from './component/footer/Footer';
import VehicleWarning from './Assets/ExtraPages/Vehic;leWarning';
import CustomerNavbar from './component/Navbar/CustomerNavbar/CustomerNavbar';
import AdminNavbar from './component/Navbar/AdminNavbar/AdminNavbar';
import WorkerNavbar from './component/Navbar/WorkerNavbar/WorkerNavbar';

// pages imports
import Signin from './Pages/Customer/Signin';
import Signup from './Pages/Customer/signup';
import Home from './Pages/Customer/Home/index';
import WorkerHome from './Pages/Administration_panel/Worker/Home/Home';
import Address from './Pages/Customer/Address/address';
import AdministratorAddress from './Pages/Administration_panel/Address/address';
import AdminHome from './Pages/Administration_panel/Admin/Home/adminHomePage';
import AdminSignin from './Pages/Administration_panel/Signin/index';
import AdministratorSignup from './Pages/Administration_panel/signup/index';
import ProfileShow from './Pages/Administration_panel/Admin/ImageReflect/Profilemap';
import ShowServices from './Pages/Administration_panel/services/ReflectService';
import WorkerProfilePage from './Pages/Administration_panel/Admin/ProfilePage/WorkerProfilelistPage';
import MasterTable from './Pages/Administration_panel/Admin/MasterTableDetails/VehicleDetails';
import PickupAndDrop from './Pages/Administration_panel/Admin/VehicleDetailsMenu/PickupAndDrop'
import VehicleRegistration from './Pages/Customer/RegistrationForm/VehicleRegistration'
import CustomerProfile from './component/Profile/CustomerProfile';
import CustomerProfileDetails from './component/Accordion/customerProfile/CustomerProfilePage';
import WorkerProfileDetails from './component/Accordion/WorkerProfile/WorkerProfilePage';
// import WorkerRating from './Assets/Rating/WorkerRatings';
import Addnewinquiry from './Pages/Customer/Inquiry_details/Addnewinquiry';
import Editinquiry from './Pages/Customer/Inquiry_details/Editinquiry';
import MasterComplaint from './Pages/Customer/Complaint_details/MasterComplaint';
import EditComplaintData from './Pages/Customer/Complaint_details/EditComplaintData';
import AddNewComplaint from './Pages/Customer/Complaint_details/AddNewComplaint';
import EditFeedbackPage from './Pages/Administration_panel/Worker/feedback/EditFeedbackPage';
import AddFeedback from './Pages/Administration_panel/Worker/feedback/AddFeedback';
import VehicleImageList from './component/ImageList/ImageListOfVehicle';
import PaymentDetails from './Pages/Administration_panel/Admin/PaymentHouse/PaymentDetails';
import PaymentProcess from './Pages/Administration_panel/Admin/PaymentHouse/PaymentPeocess';
import TakeAService from './Pages/Customer/VehicleInspectionService/TakeAService';
import VehicleServiceMapping from './Pages/Administration_panel/Worker/VehicleServiceMapping/VehicleServiceMapping';
import FinalInspectionList from './Pages/Administration_panel/Worker/FinalInspectionList/FinalInspectionList';
import DeleteMasterTable from './Pages/Administration_panel/Admin/MasterTableDetails/DeleteVehicleDetails';
// import ServiceDetails from './component/Accordion/ServiceDetails/ServiceDetails';
import ProfileImageUpdate from './Pages/ProfileSettings/ProfileImageUpdate';

// worker imports
import WorkerMaster from './Pages/Administration_panel/Worker/PickupDropStatus/customerInfo'
import WorkerFeedback from './Pages/Administration_panel/Worker/feedback/customerFeedbackInfo'
import WorkerComplete from './Pages/Administration_panel/Worker/CompletedWork/completedworkinfo'
import Workerpending from './Pages/Administration_panel/Worker/PendingWork/pendingworkinfo'
import InquiryDetails from './Pages/Administration_panel/Worker/inquiry/inquiryinfo'
import VehicleDetailsStatus from './Pages/Administration_panel/Worker/VehicleDetailsMenu/VehicleDetailsStatus';
import Inspectinfo from './Pages/Administration_panel/Worker/inspect/inspectinfo';
import WorkerVehicleMapping from './Pages/Administration_panel/Admin/WorkerVehicleMapping/WorkerVehicleMapping';
// CSS CDN imports 
import 'react-toastify/dist/ReactToastify.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import "video-react/dist/video-react.css";
import './App.css'
// import Poster from '../public/images/car.jpg'
// import Clip from '../public/videos/video-1.mp4'
import ProfiledetailsAdministrtor from './Pages/ProfileSettings/ProfiledetailsAdministrtor';
import MasterPaymentStatus from './Pages/Administration_panel/Admin/PaymentHouse/MasterPaymentStatus/MasterPaymentStatus';
import AboutUs from './Pages/AboutUs';
import AddService from './Pages/Administration_panel/services/AddService';
import Updateservice from './Pages/Administration_panel/services/Updateservice';
import UpdatestaffProfileDetails from './component/Profile/AdminUpdateProfile';
import UpdateCustomerProfileDetails from './component/Profile/UpdateCustomerProfileDetails';

const Authorization = () => {
  const loginStatus = sessionStorage['loginStatus']
  return loginStatus == '1' ? <Home /> : <Signin />
}

// Function
function App() {
  return (
    <div className="container" style={{ 
      backgroundImage: `url("https://images.pexels.com/photos/7794433/pexels-photo-7794433.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1")`
    }}>
      <BrowserRouter>
      { sessionStorage.getItem('role') == 'admin' ?
          <AdminNavbar />
        :
        <>
          { sessionStorage.getItem('role') == 'worker' ?
              <WorkerNavbar />
            :
            <>
              <CustomerNavbar />
            </>
          }
        </>
      }
        <Routes>
          {/* ****************** OnkarShinde => admin ********************* */}
          <Route path="/" element={<Authorization />} />
          <Route path="/aboutus" element={<AboutUs />} />
          
          {/* Signin Signup home */}
          <Route path="/signin" element={<Signin />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/home" element={<Home />} />

          {/* administrator routes */}
          <Route path="/administratorsignin" element={<AdminSignin />} />
          <Route path="/administratorsignup" element={<AdministratorSignup />} />
          <Route path="/adminhome" element={<AdminHome />} />

          {/* worker-Home */}
          <Route path="/workerhome" element={<WorkerHome />} />

          {/* profile details */}
          <Route path="/profileshowadmin" element={<ProfileShow />} />
          <Route path="/workerprofilepage" element={<WorkerProfilePage />} />
          <Route path="/customerprofile" element={<CustomerProfile />} />
          <Route path="/customerprofiledetails" element={<CustomerProfileDetails />} />
          <Route path="/workerprofiledetails" element={<WorkerProfileDetails />} />
          <Route path="/updatecustomerprofiledetails" element={<UpdateCustomerProfileDetails />} />
          <Route path="/profileimageupdate" element={<ProfileImageUpdate />} />
          <Route path="/profiledetailsadministrator" element={<ProfiledetailsAdministrtor />} />
          <Route path="/updatestaffprofiledetails" element={<UpdatestaffProfileDetails />} />
          
          {/* address details */}
          <Route path="/address" element={<Address />} />
          <Route path="/administratoraddress" element={<AdministratorAddress />} />
          
          {/* Inquiry details */}
          <Route path="/inquirydetails" element={<InquiryDetails />} />
          <Route path="/addnewinquiry" element={<Addnewinquiry />} />          
          <Route path="/editinquiry" element={<Editinquiry />} />
          
          {/* complaint details */}
          <Route path="/mastercomplaint" element={<MasterComplaint />} />
          <Route path="/editcomplaintdata" element={<EditComplaintData />} />
          <Route path="/addnewcomplaint" element={<AddNewComplaint />} />

          {/* departmental feedback */}
          <Route path="/departmentalfeedback" element={<WorkerFeedback />} />
          <Route path="/editfeedback" element={<EditFeedbackPage />} />
          <Route path="/addfeedback" element={<AddFeedback />} />
          
          {/* vehicle details */}
          <Route path="/mastertable" element={<MasterTable />} />
          <Route path="/deletemastertable" element={<DeleteMasterTable />} />
          <Route path="/vpickupdropstatus" element={<PickupAndDrop />} />
          <Route path="/vehiclewarning" element={<VehicleWarning />} />
          <Route path="/vehicleregistration" element={<VehicleRegistration />} />
          <Route path="/workervehiclemapping" element={<WorkerVehicleMapping />} />
          <Route path="/takeaservice" element={<TakeAService />} />
          <Route path="/vehicleservicemapping" element={<VehicleServiceMapping />} />
          <Route path="/finalinspectionlist" element={<FinalInspectionList />} />
          
          {/* service details */}
          <Route path="/updateservice" element={<Updateservice />} />
          <Route path="/showservices" element={<ShowServices />} />
          <Route path="/addservice" element={<AddService />} />

          {/* payment details */}
          <Route path="/paymentdetails" element={<PaymentDetails />} />
          <Route path="/paymentprocess" element={<PaymentProcess />} />
          <Route path="/masterpaymentstatus" element={<MasterPaymentStatus />} />
          
          {/* ImageList for vehicles */}
          <Route path="/vehicleimagelist" element={<VehicleImageList />} />
          
          {/* work records */}
          <Route path="/wokerpickupdropstatus" element={<WorkerMaster />} />
          <Route path="/vehicledetailsstatus" element={<VehicleDetailsStatus />} />
          <Route path="/completedworkstatus" element={<WorkerComplete />} />
          <Route path="/pendingworkstatus" element={<Workerpending />} />
          <Route path="/masterinspectinfo" element={<Inspectinfo />} />
          

        </Routes>
        <Footer />
      </BrowserRouter>
      <ToastContainer theme="colored"/>
    </div>
  )
}

export default App

          {/* not done */}
          {/* <Route path="/inspectdeptinfo" element={<Inspectdeptinfo />} /> */}
          {/* <Route path="/workerrating" element={<WorkerRating />} /> */}
          {/* <Route path="/servicedetails" element={<ServiceDetails />} /> */}
          {/* <Route path="/workerhome" element={<WorkerHome />} /> */}
          {/* worker update pick up drop status */}