const express = require('express')
const db = require('../../../db')
const utils = require('../../../util')
const cryptojs = require('crypto-js')
const router = express.Router()

// P_done
// WORKER SIGNUP (ADMIN IS AUTHORISED)
router.post('/W_signup', (request, response) => {
    const { first_name, last_name, email, password,mobile_no,dept_id,salary } = request.body
    const crypto_password = cryptojs.MD5(password)

    const statement = `
    insert into
    administrator(first_name, last_name, email, password,mobile_no,role,dept_id,salary)
    values 
    ('${first_name}', '${last_name}', '${email}', '${crypto_password}','${mobile_no}','Worker','${dept_id}','${salary}')
    `
      
    const connection = db.openConnection()
    connection.query(statement, (error, result) => {
      connection.end()
      response.send(utils.createResult(error, result))
    })
})

// P_done
// WORKER SIGNIN
  router.post('/W_signin', (request, response) => {
    const { email, password } = request.body
    const crypto_password = cryptojs.MD5(password)

    const statement = `
    select 
    staff_id,dept_id,first_name,last_name,email,mobile_no,role,salary
    from 
    administrator
    where
    email = '${email}'
    AND
    password = '${crypto_password}'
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
//Update Worker Details
router.put('/W_updatedetails', (request, response) => {
  const {  first_name,last_name, mobile_no, staff_id } = request.body
  const connection = db.openConnection()

  const statement = 
  `
    update administrator
    set 
    first_name = '${first_name}', 
    last_name= '${last_name}', 
    mobile_no = '${mobile_no}'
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

// karan
//Delete Profile Photo
router.delete('/W_deleteProfile/:staff_id',(request, response) => {
  const {staff_id} = request.params
   
  const connection = db.openConnection()
  const profilestatement = `select profile_photo from administrator where staff_id = '${staff_id}'` 

  if(profilestatement != null)
  {
    const statement = 
    `

    `
    connection.query(statement, (error, result) => {
      connection.end()
      response.send(utils.createResult(error,result))
    })
  }
  else
  {
    response.send("profile Not uploaded!!!!")
  }
})

//View Particular Vehicle
router.get('/W_vehicle/:id', (request, response) => {
    const{id} = request.body
    const statement = 
    `
    select 
    ad.dept_id,
    dd.dept_name,
    v.chasis_no ,
    sd.inspection_status,
    sd.inspection_comment,
    vi.vehicle_id,
    v.model,
    c.first_name,
    c.last_name 
    from 
    servicing_job_details sd 
    INNER JOIN 
    administrator ad 
    ON 
    sd.staff_id = ad.staff_id 
    INNER JOIN  
    vehicle_inspection vi 
    ON 
    vi.vehicle_inspection_id = sd.vehicle_inspection_id 
    INNER JOIN 
    vehicle_details v 
    ON 
    v.vehicle_id = vi.vehicle_id 
    join customer_details c 
    ON 
    c.customer_id = v.customer_id 
    INNER JOIN    
    dept_details dd 
    where 
    v.vehicle_id='${id}'
     
    `
    
     const connection = db.openConnection()
     connection.query(statement, (error, result) => {
        connection.end()
        response.send(utils.createResult(error, result))
    })
})

// View Dept Assigned Work Details
router.get('/W_viewDeptWork', (request, response) => {
    
  const statement = 
  `
  select 
  ad.dept_id,
  dd.dept_name,
  v.chasis_no ,
  sd.inspection_status,
  sd.inspection_comment,
  vi.vehicle_id,
  v.model,
  c.first_name,
  c.last_name 
  from 
  servicing_job_details sd 
  INNER JOIN 
  administrator ad 
  ON 
  sd.staff_id = ad.staff_id 
  INNER JOIN  
  vehicle_inspection vi 
  ON 
  vi.vehicle_inspection_id = sd.vehicle_inspection_id 
  INNER JOIN 
  vehicle_details v 
  ON 
  v.vehicle_id = vi.vehicle_id 
  join customer_details c 
  ON 
  c.customer_id = v.customer_id 
  INNER JOIN    
  dept_details dd      
  `
  const connection = db.openConnection()
    connection.query(statement, (error, result) => {
      connection.end()
      response.send(utils.createResult(error, result))
  })
})

//  Update Inspection Date, Milage in & Out
router.put('/W_uInspectionData/:id', (request, response) => {
  const{id} = request.params
  const {inspec_date,milagein,milageout} = request.body
  const connection = db.openConnection()
    const statement = 
  `
  update 
  vehicle_inspection 
  set 
  inspection_date = '${inspec_date}' ,
  milage_in = '${milagein}',
  milage_out = '${milageout}' 
  where vehicle_inspection_id = '${id}'
  `
    connection.query(statement, (error, result) => {
    connection.end()
    response.send(utils.createResult(error, result))
  })    
})


// Update Inspection status, Inspection comment
router.put('/W_uInspectionStatus&Comment/:id', (request, response) => {
  const{id} = request.params
  const {inspec_status,inspec_comment} = request.body
  const connection = db.openConnection()
    const statement = 
  `
  update 
  servicing_job_details sd 
  INNER JOIN  
  vehicle_inspection vi ON 
  sd.vehicle_inspection_id =   vi.vehicle_inspection_id  
  set 
  inspection_status = '${inspec_status}',
  inspection_comment = '${inspec_comment}'
  where 
  sd.vehicle_inspection_id = ${id};
  `
    connection.query(statement, (error, result) => {
    connection.end()
    response.send(utils.createResult(error, result))
})
  

})

//Update Pick-Up status
router.put('/W_PickStatus/:id', (request, response) => {
  const{id} = request.params
  const {pick_status} = request.body
  const connection = db.openConnection()

  const statement = 
  `
  update pick_up_details pd 
  INNER JOIN 
  vehicle_inspection vi on 
  pd.vehicle_id = vi.vehicle_id 
  set 
  pick_up_status = '${pick_status}' 
  where 
  pd.vehicle_id = ${id};
  `
  connection.query(statement, (error, result) => {
  connection.end()
  response.send(utils.createResult(error, result))

})

})

//Update Drop status
router.put('/W_DropStatus/:id', (request, response) => {
  const {id} = request.params
  const {drop_status} = request.body
  const connection = db.openConnection()
  const statement = 
  `
  update pick_up_details pd 
  INNER JOIN 
  vehicle_inspection vi on 
  pd.vehicle_id = vi.vehicle_id 
  set 
  pick_up_status = '${drop_status}'
  where 
  pd.vehicle_id = ${id};
  `
    connection.query(statement, (error, result) => {
    connection.end()
    response.send(utils.createResult(error, result))
})
  
})

//view specific feedbacks given by all customers
router.get('/W_viewFeedback', (request, response) => {

const {w_id} = request.body
const statement = `
select 
ad.first_name as W_FirstName,
ad.last_name as W_LastName,
ad.role,
ad.dept_id,
fd.feedback_data,
cd.first_name as Customer_FirstName,
cd.last_name as Customer_LastName 
from feedback_details fd 
INNER JOIN 
administrator ad 
ON 
fd.staff_id = ad.staff_id 
INNER JOIN 
customer_details cd 
ON 
fd.customer_id = cd.customer_id 
where 
fd.staff_id = '${w_id}'
`
const connection = db.openConnection()
  connection.query(statement, (error, result) => {
    connection.end()
    response.send(utils.createResult(error, result))
})
})

//view specific ratings given by all customers
router.get('/W_viewRatings', (request, response) => {
  
const {w_id} = request.body
const statement = `
select 
  ad.first_name as W_FirstName,
  ad.last_name as W_LastName,
  ad.role,
  ad.dept_id,
  fd.rating,
  cd.first_name as Customer_FirstName,
  cd.last_name as Customer_LastName 
  from feedback_details fd 
  INNER JOIN 
  administrator ad 
  ON 
  fd.staff_id = ad.staff_id 
  INNER JOIN 
  customer_details cd 
  ON 
  fd.customer_id = cd.customer_id 
  where 
  fd.staff_id = '${w_id}'
`

const connection = db.openConnection()
  connection.query(statement, (error, result) => {
    connection.end()
    response.send(utils.createResult(error, result))
})
})

module.exports = router