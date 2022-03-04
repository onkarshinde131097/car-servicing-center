const express = require('express')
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

 // Worker Comments and Customer Feedback > completed
 router.get('/A_commentandfeedback', (request, response) => {
   const connection = db.openConnection()
 
   const statement = `
   select 
   a.first_name as Staff_Member,
   fd.feedback_data as Customer_Feedback
   from 
   feedback_details fd 
   JOIN 
   administrator a 
   ON
   fd.dept_id = a.dept_id
   `
   connection.query(statement, (error, result) => {
     connection.end()
     response.send(utils.createResult(error, result))
   })
})

 //View Complaints > completed
 router.get('/A_viewcomplaints', (request, response) => {
   const connection = db.openConnection()
   const statement = `
   select 
   cus.first_name as c_FirstName,
   cus.last_name as c_LastName,
   cd.complaint_data as Customer_Complaint,
   cd.organizational as Worker_Feedback,
   a.first_name as Worker_FirstName,
   a.last_name as Worker_LastName 
   from 
   complaint_details cd 
   JOIN 
   administrator a 
   ON 
   cd.staff_id = a.staff_id
   JOIN
   customer_details cus 
   ON
   cus.customer_id = cd.customer_id
   `
   connection.query(statement, (error, result) => {
     connection.end()
     response.send(utils.createResult(error, result))
   })
})
 
 //Comment on Complaints  > completed
 router.put('/A_commentcomplaints/:complaint_id', (request, response) => {
   const{complaint_id} = request.params
   const {organizational_comment} = request.body
   const connection = db.openConnection()
   const statement = `
   update 
   complaint_details cd 
   JOIN 
   administrator a 
   ON 
   cd.staff_id = a.staff_id 
   SET 
   organizational ='${organizational_comment}' 
   where 
   complaint_id = ${complaint_id}
   `
   connection.query(statement, (error, result) => {
     connection.end()
     response.send(utils.createResult(error, result))
   })
})


 module.exports = router