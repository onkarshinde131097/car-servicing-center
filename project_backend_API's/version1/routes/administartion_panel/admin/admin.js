const express = require('express')
const db = require('../../../db')
const utils = require('../../../util')
const router = express.Router()
const cryptojs = require('crypto-js')
const jwt = require('jsonwebtoken')
const config = require('../../../config')

// OTP generator
function between(min, max) {  
  return Math.floor(
    Math.random() * (max - min) + min
  )
}

// use strict
const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service : 'gmail',
  auth : {
    user: 'vehicleservicecenter.dac2022@gmail.com',
    pass : 'vsc@dac2022'
  }
})

// P_done
// ADMIN SIGNUP
router.post('/S_signup',(request, response) => {
  const { first_name, last_name, email, password,mobile_no,dept_id,role,salary } = request.body
  const crypto_password = cryptojs.MD5(password)

  const statement = 
  `
  insert into
  administrator(first_name, last_name, email, password,mobile_no,role,dept_id,salary )
  values 
  ('${first_name}','${last_name}','${email}','${crypto_password}','${mobile_no}','${role}',${dept_id},${salary})
  `

  const connection = db.openConnection()
  connection.query(statement, (error, result) => {
    connection.end()
    response.send(utils.createResult(error, result))
  })
})

// P_done
// ADMIN SIGNIN
router.post('/S_signin', (request, response) => {
  const { email, password } = request.body
  const crypto_password = cryptojs.MD5(password)

  const statement = `
  select 
  staff_id,
  dept_id,
  first_name,
  last_name,
  email,
  mobile_no,
  role,
  salary 
  from 
  administrator
  where
  email = '${email}'
  AND
  password = '${crypto_password}'
  `

  const connection = db.openConnection()
  connection.query(statement, (error, users) => {
    if (error) {
      response.send(utils.createResult(error))
    } else if (users.length == 0) {
      response.send(utils.createError('user does not exist'))
    } else {
      const user = users[0]
      const token = jwt.sign(
        {
          id: user.staff_id,
          name: user.first_name + ' ' + user.last_name,
          email: user.email,
        },
        config.secret,
        {
          expiresIn: "1h",
        }
      )

      const number = between(1000,9999)
      
      const mailOptions = {
        from : 'vehicleservicecenter.dac2022@gmail.com',
        to : `${request.body.email} , vehicleservicecenter.dac2022@gmail.com`,
        subject : 'Successfully Signed up to vehicle service center...',
        text : `hello ${user.first_name} (${user.role}),
        You have successfully Signed in to our application.
        Here you have beautiful experienced user friendly UI to work with. 
        Just enjoy the servises which you want,
        have a nice day..!!
        
        (Note : Please use below credentials e.g. OTP at the time of sign in to get access to the application)
        OTP : ${number}`
      }
    
      transporter.sendMail(mailOptions,(error,info) => {
        if(error)
        {
          console.log(error);
        }
        else
        {
          console.log(`Email sent: ` + info.response);
        }
      })

      response.send(
        utils.createSuccess({
          token,
          user,
          number
        })
      )
    }
  })
})

// P_done
// SIMPLE MASTER SEARCH
router.get('/master/:customer_id/:vehicle_id', (request, response) => {
  // async function is needed to use await inside it
  const servicedetails = async () => {
  const connection = await db.openConnection2()
  const { customer_id, vehicle_id } = request.params

  const statement = 
  `
  SELECT
  cd.customer_id,
  cd.first_name,
  cd.last_name,
  vd.company_name,
  vd.model,
  vd.chasis_no,
  vd.rto_reg_no,
  vd.vehicle_id,
  vd.createdTimestamp,
  vi.vehicle_inspection_id,
  vi.final_work_status
  FROM vehicle_inspection vi 
  INNER JOIN vehicle_details vd
  on vd.vehicle_id = vi.vehicle_id
  INNER JOIN customer_details cd
  on cd.customer_id = vd.customer_id
  where
  cd.customer_id = ${customer_id}
  and
  vd.vehicle_id = ${vehicle_id}
  `

  const [vehicles] = await connection.query(statement)

  for (let vehicle of vehicles) {
    const [servicedetails] = await connection.query(
    `
    select
    ad.Staff_id,
    ad.First_name,
    ad.Last_name,
    ad.mobile_no,
    dd.dept_id,
    dd.dept_name,
    Id.createdTimestamp,
    Id.dept_work_status,
    id.inspection_details_id,
    sd.service_id,
    sd.service_name,
    sd.service_cost
    FROM vehicle_inspection vi 
    INNER JOIN vehicle_details vd
    on vd.vehicle_id = vi.vehicle_id
    INNER JOIN inspection_details Id 
    on vi.vehicle_inspection_id = Id.vehicle_inspection_id
    INNER JOIN servicing_job_details sjd
    on Id.inspection_details_id = sjd.inspection_details_id
    INNER JOIN administrator ad
    on ad.staff_id = Id.staff_id
    INNER JOIN dept_details dd 
    on ad.dept_id = dd.dept_id
    INNER JOIN service_details sd 
    on sd.service_id = sjd.service_id
    INNER JOIN customer_details cd
    on cd.customer_id = vd.customer_id
    where
    vd.vehicle_id = ${vehicle_id}
    and
    vi.vehicle_inspection_id = ${vehicle.vehicle_inspection_id}
    order by service_id
    `
    )
  
    vehicle['servicedetails'] = servicedetails
  }
    connection.end()
    response.send(utils.createResult(null,vehicles))
  }
  servicedetails()
})

// P_done
// SIMPLE MASTER SEARCH
router.get('/masterbyid/:customer_id', (request, response) => {
  const { customer_id } = request.params
  const connection = db.openConnection()

  const statement = 
      `
      SELECT
      ad.Staff_id,
      ad.First_name,
      ad.Last_name,
      dd.dept_id,
      dd.dept_name,
      cd.customer_id,
      cd.first_name,
      cd.last_name,
      vd.company_name,
      vd.model,
      vd.chasis_no,
      vd.rto_reg_no,
      vd.vehicle_id,
      Id.createdTimestamp,
      Id.dept_work_status,
      id.inspection_details_id,
      sd.service_id,
      sd.service_name,
      sd.service_cost
      FROM vehicle_inspection vi 
      INNER JOIN vehicle_details vd
      on vd.vehicle_id = vi.vehicle_id
      INNER JOIN inspection_details Id 
      on vi.vehicle_inspection_id = Id.vehicle_inspection_id
      INNER JOIN servicing_job_details sjd
      on Id.inspection_details_id = sjd.inspection_details_id
      INNER JOIN administrator ad
      on ad.staff_id = Id.staff_id
      INNER JOIN dept_details dd 
      on ad.dept_id = dd.dept_id
      INNER JOIN service_details sd 
      on sd.service_id = sjd.service_id
      INNER JOIN customer_details cd
      on cd.customer_id = vd.customer_id
      where
      cd.customer_id = ${customer_id}
      `

  // console.log(statement);
  connection.query(statement, (error, blogs) => {
    connection.end()
    response.send(utils.createResult(error, blogs))
  })
})

// P_done
// MASTER SEARCH WITH CONDITIONAL QUERY
router.get('/conditionalmaster/:chasis_no', (request, response) => {
  const { chasis_no } = request.params

  const conditions = []

  if (chasis_no) {
    conditions.push(` chasis_no like '%${chasis_no}%' `)
  }

  if (service_name) {
    conditions.push(` service_name like '%${service_name}%' `)
  }

  if (customer_id) {
    conditions.push(` customer_id = ${customer_id} `)
  }

  if (staff_id) {
    conditions.push(` staff_id = ${staff_id} `)
  }

  if (model) {
    conditions.push(` model like '%${model}%' `)
  }

  if (company_name) {
    conditions.push(` company_name like '%${company_name}%' `)
  }

  let where = ''
  if (conditions.length > 0) {
    where = ` ${conditions.join(' and ')} `
  }

  const statement = 
      `
      SELECT
      ad.Staff_id,
      ad.First_name,
      ad.Last_name,
      dd.dept_id,
      dd.dept_name,
      cd.customer_id,
      cd.first_name,
      cd.last_name,
      vd.company_name,
      vd.model,
      vd.chasis_no,
      vd.rto_reg_no,
      vd.vehicle_id,
      Id.createdTimestamp,
      Id.dept_work_status,
      sd.service_id,
      sd.service_name,
      sd.service_cost
      FROM vehicle_inspection vi 
      INNER JOIN vehicle_details vd
      on vd.vehicle_id = vi.vehicle_id
      INNER JOIN inspection_details Id 
      on vi.vehicle_inspection_id = Id.vehicle_inspection_id
      INNER JOIN servicing_job_details sjd
      on Id.inspection_details_id = sjd.inspection_details_id
      INNER JOIN administrator ad
      on ad.staff_id = Id.staff_id
      INNER JOIN dept_details dd 
      on ad.dept_id = dd.dept_id
      INNER JOIN service_details sd 
      on sd.service_id = sjd.service_id
      INNER JOIN customer_details cd
      on cd.customer_id = vd.customer_id
      where
      ${where}
      `

  // console.log(statement);
  console.log(statement);
  const connection = db.openConnection()
  connection.query(statement, (error, blogs) => {
    connection.end()
    response.send(utils.createResult(error, blogs))
  })
})

// P_done
// Update Admin Details
router.put('/A_updatedetails', (request, response) => {
  const {  staff_id ,first_name, last_name, mobile_no } = request.body
  const connection = db.openConnection()

  const statement = `
    update administrator
    set 
    first_name = '${first_name}', 
    last_name= '${last_name}', 
    mobile_no = '${mobile_no}'
    where
    staff_id = ${staff_id}
    and 
    role = 'admin'
  `
  
  connection.query(statement, (error, result) => {
    connection.end()
    response.send(utils.createResult(error, result))
  })
})

// P_done
// Delete Admin
router.delete('/A_deleteadmin', (request, response) => {
  const { staff_id } = request.body
  const connection = db.openConnection()

  const statement = `
    delete from administrator
    where
    staff_id = ${staff_id} 
   and 
    role = 'Admin'
  `
  
  connection.query(statement, (error, result) => {
    connection.end()
    response.send(utils.createResult(error, result))
  })
})

// P_done
// Get single admin-address ----> by Nilesh >> change required
router.get('/A_adminaddress',(request, response) => {
  const { staff_id } = request.body

  const statement = 
  `
  select  
  staff_id,   
  first_name, 
  last_name, 
  country,
  state,
  district,
  city,
  area,
  postal_code,
  house_no
  from 
  administrator 
  where 
  role = 'admin' 
  AND
  staff_id = '${staff_id}'
  `
  
  const connection = db.openConnection()
  connection.query(statement, (error, result) => {
    connection.end()
    response.send(utils.createResult(error, result))
  })
})

// P_done
// Update address of Staff
router.put('/S_uaddress', (request, response) => {
  const { country, state, district, city, area, house_no, postal_code, staff_id } = request.body

  const connection = db.openConnection()
  const statement = `
  UPDATE 
  administrator 
  SET
  country = '${country}',
  state = '${state}',
  district = '${district}',
  city = '${city}',
  area = '${area}',
  house_no = '${house_no}',
  postal_code = '${postal_code}'
  WHERE
  staff_id = '${staff_id}'
  `

  connection.query(statement, (error, result) => {
    connection.end()
    response.send(utils.createResult(error, result))
  })
})

// P_done
// Check pickup Details Status
router.get('/A_pickupcheckstatus', (request, response) => {
  const { vehicle_id } = request.body

  const connection = db.openConnection()
  const statement = `
  SELECT 
  cd.first_name, 
  cd.last_name, 
  vd.rto_reg_no, 
  vd.company_name, 
  vd.model, 
  pd.pick_up_status,
  pd.pick_up_date
  FROM 
  customer_details cd 
  INNER JOIN vehicle_details vd 
  ON cd.customer_id = vd.customer_id 
  INNER JOIN pick_up_details pd 
  ON vd.vehicle_id = pd.vehicle_id
  where
  pd.vehicle_id = ${vehicle_id}
  `

  connection.query(statement, (error, result) => {
    if (error) 
    {
      response.send(utils.createResult(error))
    } 
    else if (result.length == 0) 
    {
      // there is no user matching the criteria
      response.send(utils.createResult('data not found'))
    } 
    else 
    {
      const details = result[0]
      response.send(utils.createResult(null, details))
    }
  })
})

// P_done
//Check drop Details status
router.get('/A_dropcheckstatus', (request, response) => {
  const { vehicle_id } = request.body

  const connection = db.openConnection()
  const statement = `
  SELECT 
  cd.first_name, 
  cd.last_name, 
  vd.rto_reg_no, 
  vd.company_name, 
  vd.model, 
  pd.drop_status,
  pd.createdOnTimestamp drop_date
  FROM customer_details cd
  INNER JOIN vehicle_details vd 
  ON cd.customer_id = vd.customer_id
  INNER JOIN pick_up_details pd
  ON vd.vehicle_id = pd.vehicle_id
  where
  pd.vehicle_id = ${vehicle_id}  
  `

  connection.query(statement, (error, result) => {
    if (error) 
    {
      response.send(utils.createResult(error))
    } 
    else if (result.length == 0) 
    {
      // there is no user matching the criteria
      response.send(utils.createResult('data not found'))
    } 
    else 
    {
      const details = result[0]
      response.send(utils.createResult(null, details))
    }
  })
})

// P_done
//Delete Worker
router.delete('/A_workerdelete', (request, response) => {
  const { staff_id } = request.body
  const statement = 
  `
  delete from 
  administrator
  where
  staff_id = ${staff_id} 
  and 
  role = 'Worker'
  `
  console.log(statement)
  const connection = db.openConnection()
  connection.query(statement, (error, result) => {
    connection.end()
    response.send(utils.createResult(error, result))
  })
})

// P_done
// view all workers
router.get('/A_getallworkers', (request, response) => {

  const statement = 
   `
   select 
   *
   from administrator
   where
   role = 'worker'
   `
 
  const connection = db.openConnection()
  connection.query(statement, (error, result) => {
    connection.end()
    response.send(utils.createResult(error, result))
  })
})

// P_done
// view perticular Worker
router.get('/A_perticularworker', (request, response) => {
  const { staff_id } = request.body

  const statement = 
    `
    select 
    *
    from administrator
    where 
    staff_id = ${staff_id}
    and 
    role = 'worker'
    `

  const connection = db.openConnection()
  connection.query(statement, (error, result) => {
    if (error) {
      response.send(utils.createResult(error))
    } else if (result.length == 0) {
      // there is no user matching the criteria
      response.send(utils.createResult('user not found'))
    } else {
      const user = result[0]
      response.send(utils.createResult(null, user))
    }
  })
})

// P_done
// Update Salary of Worker
router.put('/A_uworkersalary', (request, response) => {
  const { salary,staff_id } = request.body
  const connection = db.openConnection()

  const statement = 
  `
    update 
    administrator
    set 
    salary = ${salary}
    where
    staff_id = ${staff_id}
    and 
    role = 'worker'
  `

  connection.query(statement, (error, result) => {
    connection.end()
    response.send(utils.createResult(error, result))
  })
})

// P_done
// onkar > modified
// nilesh
// Check Inspection Status Of All
router.get('/V_inspectionstatus', (request, response) => {
  const connection = db.openConnection()
  const statement = 
  `
  SELECT 
  vi.vehicle_inspection_id, 
  vd.rto_reg_no, 
  vd.company_name, 
  vd.model, 
  vi.cust_req, 
  sd.createdTimestamp inspection_date,
  distinct sd.inspection_status, 
  dd.dept_name 
  FROM vehicle_inspection vi 
  INNER JOIN vehicle_details vd 
  ON vi.vehicle_id = vd.vehicle_id 
  INNER JOIN servicing_job_details sd
  ON sd.vehicle_inspection_id = vi.vehicle_inspection_id
  INNER JOIN dept_details dd
  on dd.dept_id = sd.dept_id
  `
  connection.query(statement, (error, result) => {
    connection.end()
    response.send(utils.createResult(error, result))
  })
})

// P_done
// onkar > modified
// nilesh
// Check Inspection Status Of Particular >> update required
router.get('/V_vehicleinspectionfinalworkstatus/:vehicle_inspection_id', (request, response) => {
  const { vehicle_inspection_id } = request.params
  const connection = db.openConnection()

  const statement = 
  `
  SELECT
  cd.customer_id,
  cd.first_name cust_fname,
  cd.last_name cust_lname,
  vi.vehicle_id,
  vi.milage_in,
  vi.milage_out,
  vi.cust_req,
  vi.final_work_status,
  vi.cust_reqTimestamp request_date
  FROM vehicle_inspection vi 
  INNER JOIN vehicle_details vd 
  ON vi.vehicle_id = vd.vehicle_id
  INNER JOIN customer_details cd
  on cd.customer_id = vd.customer_id
  WHERE 
  vi.vehicle_inspection_id = ${vehicle_inspection_id}
  `

  connection.query(statement, (error, result) => {
    connection.end()
    const data = result[0]
    response.send(utils.createResult(error, data))
  })
})

// P_done
// Vehicle and Dept Mapping
// Insert Dept Id in servicing_job_details by admin
router.post('/A_uvehicleinspectiondept', (request, response) => {
  const { dept_id, vehicle_id } = request.body

  //update vehicle_inspection SET dept_id = 30 where vehicle_inspection_id = 11;
  const statement = 
  `
  insert into 
  inspection_details
    (vehicle_inspection_id,dept_id)
  values
    ((select vehicle_inspection_id from vehicle_inspection where vehicle_id = ${vehicle_id} limit 1),${dept_id})
  `

  const connection = db.openConnection()
  connection.query(statement, (error, result) => {
    connection.end()
    response.send(utils.createResult(error, result))
  })
})

//P_done
// Delete perticular service
router.delete('/S_deleteservice/:service_id', (request, response) => {
  const { service_id } = request.params
  const connection = db.openConnection()
  const statement = 
  `
  delete from 
  service_details
  where
  service_id = ${service_id}
  `

  connection.query(statement, (error, result) => {
    connection.end()
    response.send(utils.createResult(error, result))
  })
})

// customer add profile address 
router.get('/O_Counts', (request, response) => {
//   // async function is needed to use await inside it
//   const customer = async () => {
//   const connection = await db.openConnection2()
//   const statement = 
//   `
//   select
//   COUNT(customer_id) customer_count
//   from customer_details
//   `
//   // connection.query(statement, (error, result) => {

//   const [customer] = await connection.query(statement)

//     const [vehicle] = await connection.query(
//     `
//     select COUNT(vehicle_id) vehicle_count from vehicle_details
//     `
//     )
//     customer['vehicle'] = vehicle

//     const [pendingwork] = await connection.query(
//       `
//       select COUNT(final_work_status) pending_work_count from vehicle_inspection where final_work_status = 'pending'
//       `
//     )
//     customer['pendingwork'] = pendingwork

//     const [completedwork] = await connection.query(
//       `
//       select COUNT(final_work_status) completed_work_count from vehicle_inspection where final_work_status = 'completed'
//       `
//     )
//     customer['completedwork'] = completedwork
//     console.log(customer);
//     connection.end()
//     response.send(utils.createResult(null, customer)
//   )
    
  
  
//   // const connection = db.openConnection()

//   // const statement = 
//   // `
//   // select 
//   // count(customer_id),
//   // (select count(vehicle_id) from vehicle_details) vehicle_count,
//   // (select COUNT(final_work_status) pending_work_count from vehicle_inspection where final_work_status = 'pending') pending_work_status,
//   // (select COUNT(final_work_status) pending_work_count from vehicle_inspection where final_work_status = 'completed') completed_work_status
//   // from customer_details
//   // `
//   // connection.query(statement, (error, result) => {
//   //   connection.end()
//   //   response.send(utils.createResult(error, result))
//   // })
// }
// customer()
})

// onkar
// P_done
// customer_counts
router.get('/O_customercounts',(request,response) =>{
  const connection = db.openConnection()

  const statement = 
  `
  select
  count(customer_id) customer_count
  from
  customer_details
  `
  connection.query(statement,(error,result)=>{
    connection.end()
    const data = result[0]
    response.send(utils.createResult(error,data))
  })
})

// onkar
// P_done
// customer_counts
router.get('/O_vehiclecounts',(request,response) =>{
  const connection = db.openConnection()

  const statement = 
  `
  select
  count(vehicle_id) vehicle_count
  from
  vehicle_details
  `
  connection.query(statement,(error,result)=>{
    connection.end()
    const data = result[0]
    response.send(utils.createResult(error,data))
  })
})

// onkar
// P_done
// customer_counts
router.get('/O_completedworkcounts',(request,response) =>{
  const connection = db.openConnection()

  const statement = 
  `
  select 
  COUNT(final_work_status) completed_work_count 
  from vehicle_inspection 
  where 
  final_work_status = 'completed'
  `
  connection.query(statement,(error,result)=>{
    connection.end()
    const data = result[0]
    response.send(utils.createResult(error,data))
  })
})

// onkar
// P_done
// customer_counts
router.get('/O_pendingworkcounts',(request,response) =>{
  const connection = db.openConnection()

  const statement = 
  `
  select 
  COUNT(final_work_status) pending_work_count 
  from vehicle_inspection 
  where 
  final_work_status = 'pending'
  `
  connection.query(statement,(error,result)=>{
    connection.end()
    const data = result[0]
    response.send(utils.createResult(error,data))
  })
})

// onkar
// P_done
// forign key problem => pending resolve
router.delete('/A_deleteservicehistoryofvehicle/:inspection_details_id/:service_id',(request,response)=>{
  const { inspection_details_id,service_id } = request.params
  const connection = db.openConnection()

  const statement = 
  `
  delete
  from
  servicing_job_details
  where
  inspection_details_id = ${inspection_details_id}
  and
  service_id = ${service_id}
  `

  connection.query(statement,(error,result)=>{
      connection.end()
      response.send(utils.createResult(error,result))
    })
})

// onkar
// P_done
// vehicle details assigned with worker details
router.post('/A_vehicleworkermapping/:vehicle_inspection_id/:dept_id', (request, response) => {
  const { vehicle_inspection_id,dept_id } = request.params
  const connection = db.openConnection()

  const statement = 
  `
    insert into
    inspection_details(vehicle_inspection_id,dept_id)
    values
    (${vehicle_inspection_id},${dept_id})
  `

  connection.query(statement, (error, result) => {
    connection.end()
    response.send(utils.createResult(error, result))
  })
})

// onkar
// P_done
// assign worker for assigned dept
router.put('/A_assignworkerforassigneddept/:vehicle_inspection_id/:dept_id/:staff_id',(request,response) => {
  const { vehicle_inspection_id,dept_id,staff_id } = request.params
  const connection = db.openConnection()

  const statement =
  `
  update 
  inspection_details
  set
  staff_id = ${staff_id}
  where
  vehicle_inspection_id = ${vehicle_inspection_id}
  and
  dept_id = ${dept_id}
  `
  connection.query(statement, (error, result) => {
    connection.end()
    response.send(utils.createResult(error, result))
  })
})

// onkar
// P_done
// delete perticular dept inspection details
router.delete('/A_deleteperticulardeptinspectiondetails/:inspection_details_id',(request,response) => {
  const { inspection_details_id } = request.params
  const connection = db.openConnection()

  const statement = 
  `
  delete
  from
  inspection_details
  where
  inspection_details_id = ${inspection_details_id}
  `

  connection.query(statement, (error, result) => {
    connection.end()
    response.send(utils.createResult(error, result))
  })
})

// onkar
// P_done
// Payment_Details for perticular customer_id and vehicle_id-------------------------------------------------------------------------------------------------------------------------------------
router.get('/A_paymentdetails/:vehicle_inspection_id',(request,response) => {
  // async function is needed to use await inside it
  const payment = async () => {
    const { vehicle_inspection_id } = request.params
    const connection = await db.openConnection2()

    const statement = 
    `
    select
    pd.invoice_no,
    cd.customer_id,
    cd.first_name,
    cd.last_name,
    cd.email,
    cd.mobile_no,  
    vd.chasis_no,
    vd.engine_no,
    vd.battery_no,
    vd.rto_reg_no,
    vi.cust_reqTimestamp,
    vi.final_work_status,
    ca.*,
    pd.status payment_status
    from payment_details pd
    INNER JOIN customer_details cd
    ON pd.customer_id = cd.customer_id
    INNER JOIN customer_address ca
    ON ca.customer_id = cd.customer_id
    INNER JOIN vehicle_details vd
    ON pd.vehicle_id = vd.vehicle_id
    INNER JOIN vehicle_inspection vi
    ON vi.vehicle_id = vd.vehicle_id
    where
    vi.vehicle_inspection_id = ${vehicle_inspection_id}
    and
    ca.status = 'profile'
    `

    const [personaldetails] = await connection.query(statement)

    for (let paymentdetail of personaldetails) {
    const [servicedetails] = await connection.query(
      `
      select
      sd.service_id,
      sd.service_name,
      sd.service_cost
      from vehicle_details vd
      INNER JOIN vehicle_inspection vi
      ON vi.vehicle_id = vd.vehicle_id
      INNER JOIN inspection_details id
      ON vi.vehicle_inspection_id = id.vehicle_inspection_id
      INNER JOIN servicing_job_details sjd
      ON sjd.inspection_details_id = id.inspection_details_id
      INNER JOIN service_details sd
      ON sjd.service_id = sd.service_id
      where
      vi.vehicle_inspection_id = ${vehicle_inspection_id}
      order by service_id
      `
    )

    paymentdetail['servicedetails'] = servicedetails
    }
    connection.end()
    response.send(utils.createResult(null, personaldetails[0]))
  }
  payment()
})

// onkar
// P_done
// customer id list
router.get('/A_customeridlist',(request,response) => {
  const connection = db.openConnection()

  const statement =
  `
  select
  customer_id,
  first_name,
  last_name
  from
  customer_details
  `

  connection.query(statement,(error,result) => {
    connection.end()
    response.send(utils.createResult(error,result))
  })
})

// onkar
// P_done
// vehicle id list by customer id
router.get('/A_vehicleidlistbycustomer/:customer_id',(request,response) => {
  const { customer_id } = request.params
  const connection = db.openConnection()

  const statement =
  `
  select
  vehicle_id
  from
  vehicle_details
  where
  customer_id = ${customer_id}
  `

  connection.query(statement,(error,result) => {
    connection.end()
    response.send(utils.createResult(error,result))
  })
})

// Karan
// P_done
router.get('/A_profile/:staff_id',(request,response) => {
  const connection = db.openConnection()
  const { staff_id } = request.params
  const statement = 
  `
  select 
  staff_id,
  dept_id,
  profile_photo,
  first_name,
  last_name,
  email,
  mobile_no,
  country,
  state,
  district,
  city,
  area,
  house_no,
  postal_code,
  salary,
  documents,
  role,
  createdTimestamp
  from 
  administrator
	where
  staff_id= '${staff_id}'
  `
  connection.query(statement,(error,result)=>{
    connection.end()
    response.send(utils.createResult(error, result[0]))
  })
})

// Karan
// P_done
router.put('/A_uprofile/:staff_id',(request,response) =>{
  const connection = db.openConnection()
  const { staff_id } = request.params
  const {firstname,lastname,State,country,mobileno,email,profileImage,city,area,houseno,district,postalcode} = request.body
  console.log(request.body);
  const statement = 
  `
  update 
  administrator
  set
  first_name = '${firstname}',
  last_name = '${lastname}',
  email = '${email}',
  mobile_no ='${mobileno}',
  profile_photo = '${profileImage}',
  city = '${city}',
  state= '${State}',
  area ='${area}',
  house_no ='${houseno}',
  country = '${country}',
  district = '${district}',
  postal_code = '${postalcode}'
  where
  staff_id= '${staff_id}'
  `

  connection.query(statement,(error,result)=>{
    connection.end()
    const data = result[0]
    response.send(utils.createResult(error,data))
  })
})

// onkar
// P_done
// Automatic payment generation when customer requested for service
router.post('/P_updatepayment/:vehicle_id/:customer_id',(request,response) => {
  const { customer_id,vehicle_id } = request.params
  const connection = db.openConnection()

  const statement =
  `
  insert into
  payment_details(vehicle_id,customer_id,vehicle_inspection_id)
  values
  (${vehicle_id},${customer_id},(select vehicle_inspection_id from vehicle_inspection where vehicle_id = ${vehicle_id} order by vehicle_inspection_id desc limit 1))
  `
  connection.query(statement,(error,result) => {
    connection.end()
    response.send(utils.createResult(error,result))
  })
})

// onkar
// P_done
// delete payment status by admin
router.delete('/P_deletepayments/:invoice_no',(request,response) => {
  const { invoice_no } = request.params
  const connection = db.openConnection()

  const statement = 
  `
  delete
  from
  payment_details
  where
  invoice_no = ${invoice_no}
  `

  connection.query(statement, (error, result) => {
    connection.end()
    response.send(utils.createResult(error, result))
  })
})

// onkar
// P_done
// payment invoice list by customer and vehicle mapping
router.get('/P_paymentinvoiceidlist/:vehicle_id',(request,response) => {
  const { vehicle_id } = request.params
  const connection = db.openConnection()

  const statement = 
  `
  select
  invoice_no
  from 
  payment_details
  where
  vehicle_id = ${vehicle_id}
  order by invoice_no
  `

  connection.query(statement, (error, result) => {
    connection.end()
    response.send(utils.createResult(error, result))
  })
})

router.get('/P_masterpaymentstatus/:customer_id',(request,response) => {
  const { customer_id } = request.params
  const connection = db.openConnection()

  const statement = 
  `
  select
  cd.customer_id,
  cd.first_name,
  cd.last_name,
  cd.mobile_no,
  cd.email,
  vd.rto_reg_no,
  vi.vehicle_inspection_id,
  vi.final_work_status,
  pd.invoice_no,
  pd.status
  from 
  payment_details pd
  INNER JOIN vehicle_inspection vi
  ON vi.vehicle_inspection_id = pd.vehicle_inspection_id
  INNER JOIN customer_details cd
  ON cd.customer_id = pd.customer_id
  INNER JOIN vehicle_details vd
  ON vd.vehicle_id = pd.vehicle_id
  where
  cd.customer_id = ${customer_id}
  order by vi.vehicle_inspection_id 
  `

  connection.query(statement, (error, result) => {
    connection.end()
    response.send(utils.createResult(error, result))
  })
})

// P_done
// show services
router.get('/S_getservices',(request, response) => {
  const connection = db.openConnection()
  const statement = 
  `
  select
  *
  from
  service_details
  `

  connection.query(statement, (error, result) => {
      connection.end()
      response.send(utils.createResult(error, result))
})
})

module.exports=router

// raw stage
/*
 status view for pickup and drop

root@localhost>SELECT vd.rto_reg_no, cd.first_name, cd.last_name, vd.company_name,vd.model, pd.pick_up_status, pd.drop_status FROM vehicle_details vd INNER JOIN customer_details cd ON vd.customer_id = cd.customer_id INNER JOIN pick_up_details pd ON vd.vehicle_id = pd.vehicle_id;
+---------------+------------+-------------+---------------+----------+----------------+-------------+
| rto_reg_no    | first_name | last_name   | company_name  | model    | pick_up_status | drop_status |
+---------------+------------+-------------+---------------+----------+----------------+-------------+
| MH-14-EC-6226 | Mangesh    | Mohite      | HONDA         | CITY     | completed      | pending     |
| MH-10-EB-1478 | Mahesh     | kale        | HONDA         | AMAZE    | completed      | completed   |
| MH-09-AZ-1110 | Sangram    | Mane        | JEEP          | UNIVERSE | pending        | pending     |
| MH-01-WE-2525 | Sakshi     | Sangame     | JEEP          | THAR     | completed      | pending     |
| MH-04-VC-1234 | Narayan    | Suryavanshi | MG            | HECTOR   | pending        | pending     |
| MH-05-JG-0505 | Maldiv     | Kukade      | KIA           | CARNIVAL | completed      | completed   |
| MH-04-AB-0111 | Narendra   | Sonawane    | MARUTI-SUZUKI | 800      | completed      | pending     |
| MH-03-SD-1475 | Vyanktesh  | Donage      | MARUTI-SUZUKI | SX4      | completed      | completed   |
| MH-11-AA-6666 | Lata       | Bhosale     | HYUNDAI       | CRETA    | pending        | pending     |
| MH-11-AA-007  | Shivraj    | Mangale     | TOYOTA        | PAJERO   | pending        | pending     |
| MH-20-DY-7738 | Chaitanya  | Pansare     | KIA           | CARNIVAL | completed      | completed   |
| MH-15-AC-2267 | Shubham    | Pansare     | SKODA         | SUPERB   | pending        | pending     |
| MH-22-CU-7094 | Jagdish    | Solanke     | VOLKSWAGAON   | VENTO    | completed      | pending     |
+---------------+------------+-------------+---------------+----------+----------------+-------------+
13 rows in set (0.06 sec)
*/