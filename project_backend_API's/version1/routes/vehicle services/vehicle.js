const { request, response } = require('express')
const express = require('express')
const { route } = require('express/lib/application')
const db = require('../../db')
const utils = require('../../util')
const moment = require('moment-timezone')

const router = express.Router()

//************* VEHICLE DETAILS *****************
// vehicle_id INT(100) primary key auto_increment,
// customer_id integer,
// company_name varchar(100),
// model varchar(100),
// chasis_no varchar(100),
// engine_no varchar(100),
// battery_no varchar(100),
// rto_reg_no int(100),
// vehicle_pic VARCHAR(512),
// CONSTRAINT vehicle_unique UNIQUE(chasis_no, engine_no)

//************* VEHICLE_INSPECTION *****************
// vehicle_inspection_id integer primary key auto_increment,
// staff_id integer,
// customer_id integer,
// vehicle_id integer,
// inspection_date date,
// milage_in integer,
// milage_out integer,
// inspection_status varchar(200),
// inspection_comment varchar(200)

//************* SERVICING_JOB_DETAILS *****************
// vehicle_inspection_id integer,
// service_id integer,
// service_cost float(10,2)

//REGISTRATION OF VEHICLE BY CUSTOMER
router.post('/add_Vehicle/:customer_id', (request, response) => {
    const {customer_id} = request.params
    const { company_name, model, chasis_no, engine_no, battery_no, rto_reg_no } = request.body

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

//VEHICLE INSPECTION BY WORKER
router.post('/inspection/:staff_id', (request, response) => {
    const {staff_id} = request.params
    const { customer_id, vehicle_id, inspection_date, milage_in, milage_out, inspection_status,inspection_comment } = request.body

    const statement = 
    `
    INSERT INTO 
    vehicle_inspection(staff_id,customer_id, vehicle_id, inspection_date, milage_in, milage_out, inspection_status, inspection_comment)
    VALUES 
    ('${staff_id}','${customer_id}', '${vehicle_id}', '${inspection_date}', ${milage_in}, ${milage_out}, '${inspection_status}', '${inspection_comment}')
    `

    const connection = db.openConnection()
    connection.query(statement, (error, result) => {
        connection.end()
        response.send(utils.createResult(error, result))
    })    
})

//DETAILS OF INSPECTION VEHICLE
router.get('/vehicleStatus/:customer_id',(request,response) => {
    const { customer_id } = request.params

    const statement =
    `
    select
    vi.customer_id, vi.vehicle_inspection_id, vi.staff_id, vi.vehicle_id, vi.inspection_date, vi.milage_in, vi.milage_out, vi.inspection_status, vi.inspection_comment,vd.company_name, vd.model, vd.chasis_no, vd.engine_no, vd.battery_no, vd.rto_reg_no
    from
    vehicle_inspection vi inner join vehicle_details vd 
    on vi.vehicle_id = vd.vehicle_id
    where
    vi.customer_id = ${customer_id}
    `

    const connection = db.openConnection()
    connection.query(statement, (error, result) => {
        connection.end()
        response.send(utils.createResult(error, result))
    })  
})

router.put('/update-VehicleStatus/:vehicle_id',(request,response) => {
    const { vehicle_id } = request.params
    const { inspection_status, inspection_comment } = request.body

    const statement = 
    `
    update
    vehicle_inspection
    set
    inspection_status = '${inspection_status}',
    inspection_comment = '${inspection_comment}'
    where
    vehicle_id = ${vehicle_id}
    `

    const connection = db.openConnection()
    connection.query(statement, (error, result) => {
        connection.end()
        response.send(utils.createResult(error, result))
    })  
})
module.exports = router
