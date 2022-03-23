// react imports
import React from 'react'
import { BrowserRouter, Route, Routes, Link } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
// component imports
import Footer from './component/footer/Footer';
import VehicleWarning from './Assets/ExtraPages/Vehic;leWarning';
// pages imports
import Signin from './Pages/Customer/Signin'
import Signup from './Pages/Customer/signup'
import Home from './Pages/Home/index';
import WorkerHome from './Pages/Administration_panel/Worker/Home/Home';
import Address from './Pages/Customer/Address/address';
import AdministratorAddress from './Pages/Administration_panel/Address/address';
import AdminHome from './Pages/Administration_panel/Admin/Home/adminHomePage';
import AdminSignin from './Pages/Administration_panel/Signin/index';
import AdministratorSignup from './Pages/Administration_panel/signup/index';
import ProfileShow from './Pages/Administration_panel/Admin/ImageReflect/Profilemap';
import Updateservice from './Pages/Administration_panel/services/Updateservice';
import ShowServices from './Pages/Administration_panel/services/ReflectService';
import WorkerProfilePage from './Pages/Administration_panel/Admin/ProfilePage/WorkerProfilelistPage';
import MasterTable from './Pages/Administration_panel/Admin/table/VehicleDetails';
import DeleteMasterTable from './Pages/Administration_panel/Admin/table/DeleteVehicleDetails';
import PickupAndDrop from './Pages/Administration_panel/Admin/VehicleDetailsMenu/PickupAndDrop'
import VehicleRegistration from './Pages/Customer/RegistrationForm/VehicleRegistration'
import CustomerProfile from './component/Profile/CustomerProfile';
import CustomerProfileDetails from './component/Accordion/customerProfile/CustomerProfilePage';
import WorkerProfileDetails from './component/Accordion/WorkerProfile/WorkerProfilePage';
import WorkerRating from './Assets/Rating/WorkerRatings';
import VehicleImageList from './component/ImageList/ImageListOfVehicle';
import PaymentDetails from './Pages/Administration_panel/Admin/PaymentHouse/PaymentDetails';
// worker imports
import WorkerMaster from './Pages/Administration_panel/Worker/Master/customerInfo'
import WorkerFeedback from './Pages/Administration_panel/Worker/feedback/customerFeedbackInfo'
import WorkerComplete from './Pages/Administration_panel/Worker/CompletedWork/completedworkinfo'
import Workerpending from './Pages/Administration_panel/Worker/PendingWork/pendingworkinfo'
import InquiryDetails from './Pages/Administration_panel/Worker/inquiry/inquiryinfo'
import VehicleDetailsStatus from './Pages/Administration_panel/Worker/VehicleDetailsMenu/VehicleDetailsStatus';
import DeptWorkerListInfo from './Pages/Administration_panel/Worker/DeptworkerList/DeptWorkerListInfo';
import Inspectinfo from './Pages/Administration_panel/Worker/inspect/inspectinfo';
import Inspectdeptinfo from './Pages/Administration_panel/Worker/inspectdept/inspectdeptinfo';
import WorkerVehicleMapping from './Pages/Administration_panel/Admin/WorkerVehicleMapping/WorkerVehicleMapping';
// CSS CDN imports 
import 'react-toastify/dist/ReactToastify.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css'

const Authorization = () => {
  const loginStatus = sessionStorage['loginStatus']
  return loginStatus == '1' ? <Home /> : <Signin />
}

// Function
function App() {
  return (
    <div className="container">
      <BrowserRouter>
        <Routes>
          {/* Onkar Shinde */}
          <Route path="/" element={<Authorization />} />
          <Route path="/signin" element={<Signin />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/adminsistratorsignin" element={<AdminSignin />} />
          <Route path="/adminsistratorsignup" element={<AdministratorSignup />} />
          <Route path="/home" element={<Home />} />
          <Route path="/adminhome" element={<AdminHome />} />
          <Route path="/mastertable" element={<MasterTable />} />
          <Route path="/deletemastertable" element={<DeleteMasterTable />} />
          <Route path="/address" element={<Address />} />
          <Route path="/administratoraddress" element={<AdministratorAddress />} />
          <Route path="/workerhome" element={<WorkerHome />} />
          <Route path="/profileshowadmin" element={<ProfileShow />} />
          <Route path="/updateservice" element={<Updateservice />} />
          <Route path="/showservices" element={<ShowServices />} />
          <Route path="/workerprofilepage" element={<WorkerProfilePage />} />
          <Route path="/vpickupdropstatus" element={<PickupAndDrop />} />
          <Route path="/vehiclewarning" element={<VehicleWarning />} />
          <Route path="/vehicleregistration" element={<VehicleRegistration />} />
          <Route path="/customerprofile" element={<CustomerProfile />} />
          <Route path="/customerprofiledetails" element={<CustomerProfileDetails />} />
          <Route path="/workervehiclemapping" element={<WorkerVehicleMapping />} />
          <Route path="/workerprofiledetails" element={<WorkerProfileDetails />} />
          <Route path="/vehicleimagelist" element={<VehicleImageList />} />
          <Route path="/paymentdetails" element={<PaymentDetails />} />
          
          {/* Karan => Worker */}
          <Route path="/workerhome" element={<WorkerHome />} />
          <Route path="/wokerpickupdropstatus" element={<WorkerMaster />} />
          <Route path="/departmentalfeedback" element={<WorkerFeedback />} />
          <Route path="/wokercomplete" element={<WorkerComplete />} />
          <Route path="/workerpending" element={<Workerpending />} />
          <Route path="/inquirydetails" element={<InquiryDetails />} />
          <Route path="/vehicledetailsstatus" element={<VehicleDetailsStatus />} />
          <Route path="/deptworkerlistinfo" element={<DeptWorkerListInfo />} />
          <Route path="/inspectinfo" element={<Inspectinfo />} />
          <Route path="/inspectdeptinfo" element={<Inspectdeptinfo />} />
          <Route path="/workerrating" element={<WorkerRating />} />
        </Routes>
        <Footer />
      </BrowserRouter>
      <ToastContainer theme="colored"/>
    </div>
  )
}

export default App

