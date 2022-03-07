import React from 'react'
import { Link } from 'react-router-dom'
import { useState } from 'react'
import { toast } from 'react-toastify'
import axios from 'axios'
import { useNavigate } from 'react-router'
import { URL } from './../../../config';
import CustomizedTimeline from './../../../component/timeline/timelineMap';
import 'bootstrap/dist/css/bootstrap.min.css';
import './address.css'

const Address = () => {
  const [country, setCountry] = useState('')
  const [state, setState] = useState('')
  const [district, setDistrict] = useState('')
  const [city, setCity] = useState('')
  const [area, setArea] = useState('')
  const [houseNo, setHouseNo] = useState('')
  const [postalCode, setPostalCode] = useState('')

  // used to navigate from one component to another
  const navigate = useNavigate()

  const AddressReg = () => {
    if (country.length === 0) {
      toast.warning('Please enter first name')
    } else if (state.length === 0) {
      toast.warning('Please enter last name')
    } else if (district.length === 0) {
      toast.warning('Please enter district')
    } else if (city.length === 0) {
      toast.warning('Please enter city')
    } else if (area.length === 0) {
      toast.warning('Please enter area')
    } else if (houseNo.length === 0) {
      toast.warning('Please enter house no.')
    } else if (postalCode.length === 0) {
      toast.warning('Please enter postalCode')
    } else {
      const body = {
        country,
        state,
        district,
        city,
        area,
        houseNo,
        postalCode,
      }

      // url to call the api
      const url = `${URL}/customer/add_customer`

      // http method: post
      // body: contains the data to be sent to the API
      axios.post(url, body).then((response) => {
        // get the data from the response
        const result = response.data
        console.log(result)
        if (result['status'] === 'success') {
          toast.success('Successfully signed up new user')

          // navigate to the signin page
          navigate('/V_registartion')
        } else {
          toast.error(result['error'])
        }
      })
    }
  }

  return (
    <div id='wholepage'>
      <div className="row">
        <div className="col" id='timeline'>
          <CustomizedTimeline Address = {{ fontSize : '1000' }}/>
        </div>
        <div className="col">
          <div className="form" id='form'>
          <h1 id='fontcolorH1'>Add Address</h1>
            <div className="mb-3">
              <label htmlFor="" className="label-control"  id='fontcolor'>
                Country
              </label>
              <input
                onChange={(e) => {
                  setCountry(e.target.value)
                }}
                type="text"
                className="form-control"
              />
            </div>

            <div className="mb-3">
              <label htmlFor="" className="label-control"  id='fontcolor'>
                State
              </label>
              <input
                onChange={(e) => {
                  setState(e.target.value)
                }}
                type="text"
                className="form-control"
              />
            </div>

            <div className="mb-3">
              <label htmlFor="" className="label-control"  id='fontcolor'>
                District
              </label>
              <input
                onChange={(e) => {
                  setDistrict(e.target.value)
                }}
                type="text"
                className="form-control"
              />
            </div>

            <div className="mb-3">
              <label htmlFor="" className="label-control"  id='fontcolor'>
                City
              </label>
              <input
                onChange={(e) => {
                  setCity(e.target.value)
                }}
                type="text"
                className="form-control"
              />
            </div>

            <div className="mb-3">
              <label htmlFor="" className="label-control"  id='fontcolor'>
                Area
              </label>
              <input
                onChange={(e) => {
                  setArea(e.target.value)
                }}
                type="text"
                className="form-control"
              />
            </div>

            <div className="mb-3">
              <label htmlFor="" className="label-control"  id='fontcolor'>
                House No.
              </label>
              <input
                onChange={(e) => {
                  setHouseNo(e.target.value)
                }}
                type="number"
                className="form-control"
              />
            </div>

            <div className="mb-3">
              <label htmlFor="" className="label-control"  id='fontcolor'>
                Postal Code
              </label>
              <input
                onChange={(e) => {
                  setPostalCode(e.target.value)
                }}
                type="number"
                className="form-control"
              />
            </div>

            <div className="mb-3">
              <div  id='fontcolor'>
                Already have an account? <Link to="/signin"><span id='link'>Signin here</span></Link>
              </div>
              <button onClick={AddressReg} className="btn btn-warning"  id='fontcolor'>
                Signup
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Address