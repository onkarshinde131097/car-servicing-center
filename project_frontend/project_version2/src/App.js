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
import WorkerProfilePage from './Pages/Administration_panel/Admin/ProfilePage/WorkerProfilePage';
import MasterTable from './Pages/Administration_panel/Admin/table/VehicleDetails';
import DeleteMasterTable from './Pages/Administration_panel/Admin/table/DeleteVehicleDetails';
import PickupAndDrop from './Pages/Administration_panel/Admin/VehicleDetailsMenu/PickupAndDrop'
import VehicleRegistration from './Pages/Customer/RegistrationForm/VehicleRegistration'
// CSS CDN imports 
import 'react-toastify/dist/ReactToastify.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css'
import CustomerProfile from './component/Profile/CustomerProfile';
import ControlledAccordions from './component/Accordion/customerProfile/CustomerProfilePage';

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
          <Route path="/VehicleWarning" element={<VehicleWarning />} />
          <Route path="/vehicleregistration" element={<VehicleRegistration />} />
          <Route path="/customerprofile" element={<CustomerProfile />} />
          <Route path="/controlledaccordions" element={<ControlledAccordions />} />
        </Routes>
        <Footer />
      </BrowserRouter>
      <ToastContainer theme="colored" />
    </div>
  )
}

export default App

