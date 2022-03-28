const express = require('express')
const Router = require('router')
const db = require('../../../db')
const utils = require('../../../util')
const router = express.Router()

router.get('/WO_workdetails', (request, response) => {
    const { dept_id } = request.body

    const statement = 
    `
    select 
    dd.dept_id,
    dd.dept_name,
    vd.chasis_no ,
    sd.inspection_status,
    sd.inspection_comment,
    vi.vehicle_id, 
    vd.model,
    cd.first_name,
    cd.last_name 
    from 
    servicing_job_details sd 
    INNER JOIN dept_details dd
    ON sd.dept_id = dd.dept_id
    INNER JOIN administrator ad 
    ON sd.dept_id = ad.dept_id 
    INNER JOIN vehicle_inspection vi 
    ON vi.vehicle_inspection_id = sd.vehicle_inspection_id 
    INNER JOIN vehicle_details vd 
    ON vd.vehicle_id = vi.vehicle_id 
    INNER JOIN customer_details cd 
    ON cd.customer_id = vd.customer_id
    where
    ad.dept_id = ${dept_id} 
    `
    const connection = db.openConnection()
    connection.query(statement, (error, blogs) => {
      connection.end()
      response.send(utils.createResult(error, blogs))
    })
})

//karan
//Show Completed Work 
router.get('/A_completedwork/:v_id', (request, response) => {
  const connection = db.openConnection()
 
   
   const statement = `
   select 
   ad.dept_id,
   dd.dept_name,
   v.chasis_no ,
   sd.work_status,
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
  work_status = 'completed'
   `
   
   connection.query(statement, (error, result) => {
     connection.end()
     response.send(utils.createResult(error, result))
   })
})
 
 //Delete Particular Work > completed
 router.delete('/A_particularwork', (request, response) => {
   const { service_id ,work_status} = request.body
   const connection = db.openConnection()
 
   const statement = `
   delete 
   from 
   servicing_job_details 
   where 
   service_id=${service_id} 
   and 
   work_status = '${work_status}';
   `
   connection.query(statement, (error, result) => {
     connection.end()
     response.send(utils.createResult(error, result))
   })
})

 // Worker Efficiency  > completed
 router.get('/WO_stardept', (request, response) => {
   const connection = db.openConnection()
 
     const statement = 
     `
     select * from star_dept
     `
    connection.query(statement, (error, result) => {
     connection.end()
     response.send(utils.createResult(error, result))
   })
})

router.post("/C_addnewfeedback/:customer_id",(request,response) => {
  const { customer_id } = request.params
  const { feedback_data,rating,dept_name } = request.body
  const connection = db.openConnection()

  const statement =
  `
  insert into
  feedback_details(customer_id,feedback_data,rating,dept_id)
  values
  (${customer_id},'${feedback_data}',${rating},(select dept_id from dept_details where dept_name = '${dept_name}'))
  `
  connection.query(statement,(error,result) => {
      connection.end()
      response.send(utils.createResult(error,result))
  })
})

// onkar
// P_done
// feedback_data update customer > completed
router.put('/C_updatefeedback/:feedback_id',(request,response) => {
  const { feedback_id } = request.params
  const { feedback_data } = request.body
  const connection = db.openConnection()

  const statement =
  `
  update
  feedback_details
  set
  feedback_data = '${feedback_data}'
  where
  feedback_id = ${feedback_id}
  `

  connection.query(statement,(error,result) => {
    connection.end()
    response.send(utils.createResult(error,result))
  })
})

router.delete('/C_deletefeedback/:feedback_id',(request,response) => {
  const { feedback_id } = request.params
  const connection = db.openConnection()

  const statement =
  `
  delete
  from
  feedback_details
  where
  feedback_id = ${feedback_id}
  `

  connection.query(statement,(error,result) => {
    connection.end()
    response.send(utils.createResult(error,result))
  })
})

// Worker Comments and Customer Feedback > completed
router.get('/A_commentandfeedback', (request, response) => {
   const connection = db.openConnection()
 
   const statement = 
   `
   select 
   a.first_name as Staff_Member,
   fd.feedback_data as Customer_Feedback
   from 
   feedback_details fd 
   INNER JOIN administrator a 
   ON fd.dept_id = a.dept_id
   `
   connection.query(statement, (error, result) => {
     connection.end()
     response.send(utils.createResult(error, result))
   })
})

// onkar => modified
// P_done
 //View Complaints > completed
 router.get('/A_viewcomplaints', (request, response) => {
   const connection = db.openConnection()
   const statement = `
   select
   cd.complaint_id,
   cus.customer_id,
   cus.first_name,
   cus.last_name,
   cus.mobile_no,
   cus.email,
   cd.complaint_data,
   cd.organizational_comment,
   cd.createdTimestamp,
   dd.dept_name
   from 
   complaint_details cd 
   INNER JOIN dept_details dd
   ON cd.dept_id = dd.dept_id
   INNER JOIN customer_details cus 
   ON cus.customer_id = cd.customer_id
   `
   connection.query(statement, (error, result) => {
     connection.end()
     response.send(utils.createResult(error, result))
   })
})

// onkar
// P_done
 //View custom Complaints by dept_name > completed
router.get('/A_viewcustomcomplaints/:dept_name', (request, response) => {
  const { dept_name } = request.params
  const connection = db.openConnection()

  const statement = 
  `
  select
  cd.complaint_id,
  cus.customer_id,
  cus.first_name,
  cus.last_name,
  cus.mobile_no,
  cus.email,
  cd.complaint_data,
  cd.organizational_comment,
  cd.createdTimestamp,
  dd.dept_name
  from 
  complaint_details cd 
  INNER JOIN dept_details dd
  ON cd.dept_id = dd.dept_id
  INNER JOIN customer_details cus 
  ON cus.customer_id = cd.customer_id
  where
  cd.dept_id = (select dept_id from dept_details where dept_name = '${dept_name}')
  `
  connection.query(statement, (error, result) => {
    connection.end()
    response.send(utils.createResult(error, result))
  })
})

// onkar
// P_done
 //View custom Complaints
router.get('/A_viewcustomercomplaints/:customer_id', (request, response) => {
  const { customer_id } = request.params
  const connection = db.openConnection()

  const statement = 
  `
  select
  cd.complaint_id,
  cus.customer_id,
  cus.first_name,
  cus.last_name,
  cus.mobile_no,
  cus.email,
  cd.complaint_data,
  cd.organizational_comment,
  cd.createdTimestamp,
  dd.dept_name
  from 
  complaint_details cd 
  INNER JOIN dept_details dd
  ON cd.dept_id = dd.dept_id
  INNER JOIN customer_details cus 
  ON cus.customer_id = cd.customer_id
  where
  cd.customer_id = ${customer_id}
  `
  connection.query(statement, (error, result) => {
    connection.end()
    response.send(utils.createResult(error, result))
  })
})

// onkar
// P_done
 //View custom Complaints
 router.get('/A_viewcomplaintsdata/:complaint_id', (request, response) => {
  const { complaint_id } = request.params
  const connection = db.openConnection()

  const statement = 
  `
  select
  cd.complaint_id,
  cus.customer_id,
  cus.first_name,
  cus.last_name,
  cus.mobile_no,
  cus.email,
  cd.complaint_data,
  cd.organizational_comment,
  cd.createdTimestamp,
  dd.dept_name
  from
  complaint_details cd 
  INNER JOIN dept_details dd
  ON cd.dept_id = dd.dept_id
  INNER JOIN customer_details cus 
  ON cus.customer_id = cd.customer_id
  where
  cd.complaint_id = ${complaint_id}
  `
  connection.query(statement, (error, result) => {
    connection.end()
    response.send(utils.createResult(error, result[0]))
  })
})

// onkar
// P_done
// delete complaint by customer
router.delete('/C_deletecomplaint/:complaint_id',(request,response) => {
  const { complaint_id } = request.params
  const connection = db.openConnection()

  const statement =
  `
  delete
  from
  complaint_details
  where
  complaint_id = ${complaint_id}
  `

  connection.query(statement,(error,result) => {
    connection.end()
    response.send(utils.createResult(error,result))
  })
})

// onkar
// P_done
// complant id list
router.get('/C_getallcomplaintidlist/:customer_id',(request,response) => {
  const { customer_id } = request.params
  const connection = db.openConnection()

  const statement =
  `
  select
  complaint_id
  from
  complaint_details
  where
  customer_id = ${customer_id}
  `

  connection.query(statement,(error,result) => {
    connection.end()
    response.send(utils.createResult(error,result))
  })
})

// onkar
// P_done
// Comment on Complaints  > completed
router.put('/A_commentcomplaints/:complaint_id', (request, response) => {
   const{complaint_id} = request.params
   const {organizational_comment} = request.body
   const connection = db.openConnection()
   const statement = 
   `
   update 
   complaint_details
   set
   organizational_comment = '${organizational_comment}' 
   where
   complaint_id = ${complaint_id}
   `
   connection.query(statement, (error, result) => {
     connection.end()
     response.send(utils.createResult(error, result))
   })
})

// onkar
// P_done
// Update Complaints  > completed
router.put('/A_updatecomplaints/:complaint_id', (request, response) => {
  const{complaint_id} = request.params
  const { complaint_data } = request.body
  const connection = db.openConnection()
  const statement = 
  `
  update 
  complaint_details
  set
  complaint_data = '${complaint_data}' 
  where
  complaint_id = ${complaint_id}
  `
  connection.query(statement, (error, result) => {
    connection.end()
    response.send(utils.createResult(error, result))
  })
})

// onkar
// Add Complaint  > completed
router.post("/C_addnewcomplaint/:customer_id",(request,response) => {
  const { customer_id } = request.params
  const { complaint_data,dept_name } = request.body
  const connection = db.openConnection()

  const statement =
  `
  insert into
  complaint_details(customer_id,complaint_data,dept_id)
  values
  (${customer_id},'${complaint_data}',(select dept_id from dept_details where dept_name = '${dept_name}'))
  `
  connection.query(statement,(error,result) => {
      connection.end()
      response.send(utils.createResult(error,result))
  })
})

module.exports = router
