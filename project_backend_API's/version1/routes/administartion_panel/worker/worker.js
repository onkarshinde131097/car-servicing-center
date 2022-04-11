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
// Update Worker Details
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
// Delete Profile Photo 
// On-hold
router.delete('/W_deleteprofilepic',(request, response) => {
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

// P_done
// onkar > modified
// View Particular Vehicle Departmental Inspectional work Status (status : pending)
router.get('/W_vinspectionstatuspendperticular/:vehicle_inspection_id', (request, response) => {
    const { vehicle_inspection_id } = request.params
    const connection = db.openConnection()
    const statement = 
    `
    select 
    ad.dept_id,
    dd.dept_name,
    vd.chasis_no,
    id.dept_work_status,
    id.inspection_comment,
    vi.vehicle_id,
    vd.model,
    cd.first_name,
    cd.last_name 
    from 
    inspection_details id 
    INNER JOIN administrator ad 
    ON id.staff_id = ad.staff_id 
    INNER JOIN vehicle_inspection vi 
    ON vi.vehicle_inspection_id = id.vehicle_inspection_id 
    INNER JOIN vehicle_details vd 
    ON vd.vehicle_id = vi.vehicle_id 
    inner join customer_details cd 
    ON cd.customer_id = vd.customer_id 
    INNER JOIN dept_details dd
    on id.dept_id = dd.dept_id 
    where
    vi.vehicle_inspection_id = ${vehicle_inspection_id}
    and
    id.dept_work_status = 'pending'
    `
    console.log(statement)
    connection.query(statement, (error, result) => {
      connection.end()
      response.send(utils.createResult(error, result))
    })

})

// P_done
// onkar > modified
// View Particular Vehicle Departmental Inspectional work Status (status : completed)
router.get('/W_vinspectionstatuscompperticular/:vehicle_inspection_id', (request, response) => {
  const { vehicle_inspection_id } = request.params
  const connection = db.openConnection()
  const statement = 
  `
  select 
  ad.dept_id,
  dd.dept_name,
  vd.chasis_no,
  id.dept_work_status,
  id.inspection_comment,
  vi.vehicle_id,
  vd.model,
  cd.first_name,
  cd.last_name 
  from 
  inspection_details id 
  INNER JOIN administrator ad 
  ON id.staff_id = ad.staff_id 
  INNER JOIN vehicle_inspection vi 
  ON vi.vehicle_inspection_id = id.vehicle_inspection_id 
  INNER JOIN vehicle_details vd 
  ON vd.vehicle_id = vi.vehicle_id 
  inner join customer_details cd 
  ON cd.customer_id = vd.customer_id 
  INNER JOIN dept_details dd
  on id.dept_id = dd.dept_id 
  where
  vi.vehicle_inspection_id = ${vehicle_inspection_id}
  and
  id.dept_work_status = 'completed'
  `
  console.log(statement)
  connection.query(statement, (error, result) => {
    connection.end()
    response.send(utils.createResult(error, result))
  })
})

// P_done
// onkar > modified
// View Dept Assigned Work Details
router.get('/W_viewalldeptworklist', (request, response) => {
    
  const statement = 
  `
  select 
  ad.dept_id,
  dd.dept_name,
  id.dept_work_status,
  id.inspection_comment,
  vi.vehicle_id,
  vd.chasis_no,
  vd.model,
  cd.first_name cust_fname,
  cd.last_name cust_lname 
  from 
  inspection_details id 
  INNER JOIN administrator ad 
  ON id.staff_id = ad.staff_id 
  INNER JOIN vehicle_inspection vi 
  ON vi.vehicle_inspection_id = id.vehicle_inspection_id 
  INNER JOIN vehicle_details vd
  ON vd.vehicle_id = vi.vehicle_id 
  INNER JOIN customer_details cd
  ON cd.customer_id = vd.customer_id 
  INNER JOIN dept_details dd
  on id.dept_id = dd.dept_id
  order by 
  id.dept_work_status,
  vd.vehicle_id 
  `
  const connection = db.openConnection()
    connection.query(statement, (error, result) => {
      connection.end()
      response.send(utils.createResult(error, result))
  })
})

// P_done
// Update Pick-Up status
router.put('/W_uvehiclepickupstatus', (request, response) => {
  const { pick_up_status,vehicle_id } = request.body
  const connection = db.openConnection()

  const statement = 
  `
  update pick_up_details pd 
  INNER JOIN 
  vehicle_inspection vi on 
  pd.vehicle_id = vi.vehicle_id 
  set 
  pick_up_status = '${pick_up_status}' 
  where 
  pd.vehicle_id = ${vehicle_id};
  `
  connection.query(statement, (error, result) => {
  connection.end()
  response.send(utils.createResult(error, result))

})

})

// P_done
// Update Drop status
router.put('/W_uvehicledropstatus', (request, response) => {
  const { drop_status,vehicle_id } = request.body
  const connection = db.openConnection()
  const statement = 
  `
  update 
  pick_up_details
  INNER JOIN vehicle_inspection vi 
  on pd.vehicle_id = vi.vehicle_id 
  set 
  pick_up_status = '${drop_status}'
  where 
  pd.vehicle_id = ${vehicle_id};
  `
    connection.query(statement, (error, result) => {
    connection.end()
    response.send(utils.createResult(error, result))
  })
})

// P_done
// onkar > modified
// view specific feedbacks given by all customers
router.get('/W_viewallfeedbacks', (request, response) => {
  const connection = db.openConnection()

  const statement = `
  select 
  dd.dept_id,
  dd.dept_name,
  fd.feedback_data,
  cd.first_name as cust_fname,
  cd.last_name as cust_lname 
  from feedback_details fd 
  INNER JOIN dept_details dd 
  ON fd.dept_id = dd.dept_id 
  INNER JOIN customer_details cd 
  ON fd.customer_id = cd.customer_id 
  order by fd.dept_id
  `

  connection.query(statement,(error, result) => {
    connection.end()
    response.send(utils.createResult(error, result))
  })
})

// P_done
// onkar
// Customer List
router.get('/W_customerpickupdropdetails/:vehicle_id', (request, response) => {
  const { vehicle_id } = request.params
  const connection = db.openConnection()
  const statement = `
  select 
  cd.customer_id,
  cd.first_name c_fname , 
  cd.Last_Name as c_lname , 
  cd.mobile_no,
  vd.company_name,
  vd.model,
  vd.chasis_no,
  vd.vehicle_pic,
  pud.pick_up_status,
  pud.drop_status,
  pud.vehicle_id,
  from 
  vehicle_details vd 
  INNER JOIN customer_details cd 
  ON vd.customer_id = cd.customer_id 
  INNER JOIN pick_up_details pud 
  ON pud.vehicle_id = vd.vehicle_id
  where
  vd.vehicle_id = ${vehicle_id}
  `
  connection.query(statement, (error, result) => {
    connection.end()
    response.send(utils.createResult(error, result))
  })
})

// onkar
// P_done
// vehicle inspection history by vehicle_inspection_id
router.get('/W_vehicleinspectionhistory/:vehicle_inspection_id', (request, response) => {
  const { vehicle_inspection_id } = request.params
  const connection = db.openConnection()
  const statement = 
  `
  select 
  id.inspection_details_id,
  dd.dept_name,
  ad.first_name staff_fname,
  ad.last_name staff_lname,
  id.dept_work_status,
  id.inspection_comment,
  id.createdTimestamp
  from 
  inspection_details id
  INNER JOIN vehicle_inspection vi
  on id.vehicle_inspection_id = vi.vehicle_inspection_id
  INNER JOIN dept_details dd
  on id.dept_id = dd.dept_id
  INNER JOIN administrator ad
  on ad.staff_id = id.staff_id
  where
  id.vehicle_inspection_id = ${vehicle_inspection_id}
  order by dept_work_status
  `

  connection.query(statement, (error, result) => {
    connection.end()
    response.send(utils.createResult(error, result))
  })

})

// onkar
// P_done
// vehicle inspection history by vehicle_inspection_id and staff_id
router.get('/W_vehicleinspectionhistorybyid/:vehicle_inspection_id/:staff_id', (request, response) => {
  const { vehicle_inspection_id, staff_id } = request.params
  const connection = db.openConnection()
  const statement = 
  `
  select 
  id.inspection_details_id,
  dd.dept_name,
  ad.first_name staff_fname,
  ad.last_name staff_lname,
  id.dept_work_status,
  id.inspection_comment,
  id.createdTimestamp
  from 
  inspection_details id
  INNER JOIN vehicle_inspection vi
  on id.vehicle_inspection_id = vi.vehicle_inspection_id
  INNER JOIN dept_details dd
  on id.dept_id = dd.dept_id
  INNER JOIN administrator ad
  on ad.staff_id = id.staff_id
  where
  id.vehicle_inspection_id = ${vehicle_inspection_id}
  and 
  id.staff_id = ${staff_id}
  order by dept_work_status
  `

  connection.query(statement, (error, result) => {
    connection.end()
    response.send(utils.createResult(error, result))
  })

})

// P_done
// onkar > modified
//view specific ratings given by all customers
router.get('/W_viewallratings', (request, response) => {
  const connection = db.openConnection()

  const statement = `
  select 
  dd.dept_id,
  dd.dept_name,
  fd.*,
  cd.first_name as cust_fname,
  cd.last_name as cust_lname 
  from feedback_details fd 
  INNER JOIN dept_details dd 
  ON fd.dept_id = dd.dept_id 
  INNER JOIN customer_details cd 
  ON fd.customer_id = cd.customer_id 
  order by fd.createdTimestamp
  `

  connection.query(statement, (error, result) => {
    connection.end()
    response.send(utils.createResult(error, result))
  })
})

// P_done
// onkar > modified
//view specific ratings given by all customers
router.get('/W_viewallratingsofcustomerid/:customer_id', (request, response) => {
  const { customer_id } = request.params
  const connection = db.openConnection()

  const statement = `
  select 
  dd.dept_id,
  dd.dept_name,
  fd.*,
  cd.first_name as cust_fname,
  cd.last_name as cust_lname 
  from feedback_details fd 
  INNER JOIN dept_details dd 
  ON fd.dept_id = dd.dept_id 
  INNER JOIN customer_details cd 
  ON fd.customer_id = cd.customer_id
  WHERE
  fd.customer_id = ${customer_id} 
  order by fd.createdTimestamp
  `

  connection.query(statement, (error, result) => {
    connection.end()
    response.send(utils.createResult(error, result))
  })
})

// P_done
// onkar
// Update Drop&pickup status
router.put('/W_uvehicledroppickupstatus/:vehicle_id/:pick_up_status/:drop_status', (request, response) => {
  const { drop_status,pick_up_status,vehicle_id } = request.params
  const connection = db.openConnection()
  const statement = 
  `
  update 
  pick_up_details
  set 
  pick_up_status = '${pick_up_status}',
  drop_status = '${drop_status}'
  where 
  vehicle_id = ${vehicle_id};
  `
  console.log(statement);
  connection.query(statement, (error, result) => {
    connection.end()
    response.send(utils.createResult(error, result))
  })
})

// P_done
// onkar > modified
// View Dept Assigned Work Details
router.get('/W_viewalldeptworklistbyid/:customer_id', (request, response) => {
  const { customer_id } = request.params
  const statement = 
  `
  select 
  ad.dept_id,
  dd.dept_name,
  id.dept_work_status,
  id.inspection_comment,
  vi.vehicle_id,
  vd.chasis_no,
  vd.model,
  cd.first_name cust_fname,
  cd.last_name cust_lname 
  from 
  inspection_details id 
  INNER JOIN administrator ad 
  ON id.staff_id = ad.staff_id 
  INNER JOIN vehicle_inspection vi 
  ON vi.vehicle_inspection_id = id.vehicle_inspection_id 
  INNER JOIN vehicle_details vd
  ON vd.vehicle_id = vi.vehicle_id 
  INNER JOIN customer_details cd
  ON cd.customer_id = vd.customer_id 
  INNER JOIN dept_details dd
  on id.dept_id = dd.dept_id
  where
  vd.customer_id = ${customer_id}
  order by 
  vd.vehicle_id,
  dd.dept_id 
  `
  const connection = db.openConnection()
    connection.query(statement, (error, result) => {
      connection.end()
      response.send(utils.createResult(error, result))
  })
})

module.exports = router

// already done
// // Update Inspection status, Inspection comment
// router.put('/W_uInspectionStatus&Comment/:id', (request, response) => {
//   const{id} = request.params
//   const {inspec_status,inspec_comment} = request.body
//   const connection = db.openConnection()
//     const statement = 
//   `
//   update 
//   servicing_job_details sd 
//   INNER JOIN  
//   vehicle_inspection vi ON 
//   sd.vehicle_inspection_id =   vi.vehicle_inspection_id  
//   set 
//   inspection_status = '${inspec_status}',
//   inspection_comment = '${inspec_comment}'
//   where 
//   sd.vehicle_inspection_id = ${id};
//   `
//     connection.query(statement, (error, result) => {
//     connection.end()
//     response.send(utils.createResult(error, result))
// })
//
//})

// router.get('/W_viewallratings', (request, response) => {
//   const connection = db.openConnection()

//   const statement = `
//   select 
//   dd.dept_id,
//   dd.dept_name,
//   fd.rating,
//   cd.first_name as cust_fname,
//   cd.last_name as cust_lname 
//   from feedback_details fd 
//   INNER JOIN dept_details dd 
//   ON fd.dept_id = dd.dept_id 
//   INNER JOIN customer_details cd 
//   ON fd.customer_id = cd.customer_id 
//   order by fd.dept_id
//   `

//   connection.query(statement, (error, result) => {
//     connection.end()
//     response.send(utils.createResult(error, result))
//   })
// })