import React from 'react'
import axios from 'axios'

import { useState } from 'react'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router'
import { URL } from './../../../config';

import 'bootstrap/dist/css/bootstrap.min.css';
import './address.css'

const AdministratorAddress = () => {
  const [country, setCountry] = useState('India')
  const [state, setState] = useState('Maharashtra')
  const [district, setDistrict] = useState('')
  const [city, setCity] = useState('')
  const [area, setArea] = useState('')
  const [house_no, setHouseNo] = useState(0)
  const [postal_code, setPostalCode] = useState(0)

  // used to navigate from one component to another
  const navigate = useNavigate()

  const AddressRegistration = () => {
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
    } else if (house_no === 0) {
      toast.warning('Please enter house no.')
    } else if (postal_code === 0) {
      toast.warning('Please enter postalCode')
    } else {
      const body = {
        staff_id : sessionStorage.staff_id,
        country,
        state,
        district,
        city,
        area,
        house_no,
        postal_code,
      }

      // url to call the api
      const url = `${URL}/admin/S_uaddress`

      // http method: post
      // body: contains the data to be sent to the API
      axios.put(url, body).then((response) => {
        // get the data from the response
        const result = response.data
        console.log(result)
        if (result['status'] === 'success') {
          toast.success('Successfully signed up new user')

          // get the data sent by server
          const { country, state, district, city, area, house_no, postal_code } = body

          // persist the logged in user's information for future use
          sessionStorage['country'] = country
          sessionStorage['state'] = state
          sessionStorage['district'] = district
          sessionStorage['city'] = city
          sessionStorage['area'] = area
          sessionStorage['house_no'] = house_no
          sessionStorage['postal_code'] = postal_code

          // navigate to the signin page
          navigate('/home')
        } else {
          toast.error(result['error'])
        }
      })
    }
  }

  return (
    <div id='wholepage'>
      <div className="row">
        <div className="col">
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
              <button onClick={AddressRegistration} className="btn btn-warning"  id='fontcolor'>
                Save Address
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdministratorAddress