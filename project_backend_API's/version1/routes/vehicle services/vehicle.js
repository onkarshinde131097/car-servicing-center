const express = require('express')
const db = require('../../db')
const utils = require('../../util')

const router = express.Router()

// REGISTRATION OF VEHICLE BY CUSTOMER
router.post('/C_add_Vehicle', (request, response) => {
  
    const { customer_id,company_name, model, chasis_no, engine_no, battery_no, rto_reg_no } = request.body

    const statement = `
    INSERT INTO vehicle_details (company_name, model, chasis_no, engine_no, battery_no, rto_reg_no, customer_id)
    VALUES ('${company_name}', '${model}', '${chasis_no}', '${engine_no}', '${battery_no}', '${rto_reg_no}', 
    '${customer_id}')`

    const connection = db.openConnection()
    connection.query(statement, (error, result) => {
        connection.end()
        response.send(utils.createResult(error, result))
    })    
})

// update vehicle details ( chasis_no required for operation)
router.put("/C_update_vehicledetails",(request, response) => {
    const { customer_id,chasis_no,company_name,model,engine_no,battery_no,rto_reg_no } = request.body
    const connection = db.openConnection()

    const statement =
    `
    update
    vehicle_details
    set
    company_name = '${company_name}',
    model = '${model}',
    engine_no = '${engine_no}',
    battery_no = '${battery_no}',
    rto_reg_no = '${rto_reg_no}'
    where
    customer_id = ${customer_id}
    and
    chasis_no = '${chasis_no}'
    `

    connection.query(statement,(error,result) => {
        connection.end()
        response.send(utils.createResult(error,result))
    })
})

// insert customer_requirements and vehicle_id in vehicle inspection  
router.post("/C_insertinspectionrequirements",(request,response) => {
    const { vehicle_id,cust_req } = request.body
    const connection = db.openConnection()
    console.log(vehicle_id);
    console.log(cust_req);
    const statement = 
    `
    insert into
    vehicle_inspection(vehicle_id,cust_req)
    values
    (${vehicle_id},'${cust_req}')
    `
    
    connection.query(statement,(error,result) => {
        connection.end()
        response.send(utils.createResult(error,result))
    })
})


// VEHICLE INSPECTION BY WORKER
router.put('/inspection', (request, response) => {
    const {vehicle_id,milage_in, milage_out} = request.body

    const statement = 
    `
    update
    vehicle_inspection
    set
    milage_in = '${milage_in}',
    milage_out = '${milage_out}'
    where
    vehicle_id = ${vehicle_id}
    `

    const connection = db.openConnection()
    connection.query(statement, (error, result) => {
        connection.end()
        response.send(utils.createResult(error, result))
    })    
})

// DETAILS OF INSPECTION VEHICLE
router.get('/vehicleStatus',(request,response) => {
    const { customer_id } = request.body

    const statement =
    `
    select
    vd.customer_id,
    vi.vehicle_inspection_id,
    id.staff_id, 
    vi.vehicle_id, 
    vi.milage_in, 
    vi.milage_out,
    id.dept_work_status, 
    id.inspection_comment,
    vd.company_name,
    vd.model, 
    vd.chasis_no, 
    vd.engine_no, 
    vd.battery_no, 
    vd.rto_reg_no
    from
    vehicle_inspection vi inner join vehicle_details vd 
    on vi.vehicle_id = vd.vehicle_id
    inner join inspection_details id 
    on id.vehicle_inspection_id = vi.vehicle_inspection_id
    where
    vd.customer_id = ${customer_id}
    `

    const connection = db.openConnection()
    connection.query(statement, (error, result) => {
        connection.end()
        response.send(utils.createResult(error, result))
    })  
})


// UPDATE VEHICLE_INSPECTION_STATUS, VEHICLE_INSPECTION-COMMENT BY ADMIN OR WORKER
router.put('/update-VehicleStatus',(request,response) => {
    const { inspection_details_id, dept_work_status, inspection_comment } = request.body

    const statement = 
    `
    update
    inspection_details
    set
    dept_work_status = '${dept_work_status}',
    inspection_comment = '${inspection_comment}'
    where
    inspection_details_id = ${inspection_details_id}
    `

    const connection = db.openConnection()
    connection.query(statement, (error, result) => {
        connection.end()
        response.send(utils.createResult(error, result))
    })  
})

module.exports = router
