const { request, response } = require('express')
const express = require('express')
const { route } = require('express/lib/application')
const db = require('../db')
const utils = require('../util')

const router = express.Router()

// CREATE TABLE vehicle_details
// (
// vehicle_id INT(100) primary key auto_increment,
// customer_id integer,
// worker_id integer,
// service_id integer,
// company_name varchar(100),
// model varchar(100),
// milage_in int(100),
// milage_out int(100),
// chasis_no varchar(512) unique,
// engine_no varchar(512),
// battery_no varchar(512),
// rto_reg_no int(100),
// inspection_date DATE,    x
// vehicle_pic VARCHAR(512),
// inspection_status VARCHAR(100),  x
// inspection_comment varchar(1024)  x
// );

//Vehicle services : vehicle_service_id ,cust_id, vehicle_ID, date, milage_in, milage_out, inspection_status, inspection_comment

//Servicing_Job_Details : vehicle_service_id, job_id (service_id) [washing, alignment, ...], cost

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

module.exports = router
