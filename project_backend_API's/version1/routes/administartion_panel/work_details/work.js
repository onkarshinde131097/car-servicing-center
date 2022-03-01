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