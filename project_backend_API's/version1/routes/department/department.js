const express = require('express')
const db = require('../../db')
const utils = require('../../util')

const router = express.Router()

// P_done
// Add Department Details 
router.post('/A_adddepartment', (request, response) => {
    const{ dept_id, dept_name } = request.body

    const statement = 
    `
    INSERT INTO 
    dept_details(dept_id, dept_name) 
    VALUES
    (${dept_id}, '${dept_name}')
    `

    const connection = db.openConnection()

    connection.query(statement, (error, result) => {
        connection.end()
        response.send(utils.createResult(error, result))
    })
})

// P_done
// Update Department Details
router.put('/A_udepartmentdetails', (request, response) => {
    const{ dept_id, dept_name } = request.body

    const statement = 
    `
    update 
    dept_details
    set
    dept_name = '${dept_name}'
    where
    dept_id = ${dept_id}
    `
    const connection = db.openConnection()

    connection.query(statement, (error, result) => {
        connection.end()
        response.send(utils.createResult(error, result))
    })
})

// P_done
// Delete Department Details
router.delete('/A_deletedepartmentdetails', (request, response) => {
    const{ dept_id } = request.body

    const statement = 
    `
    delete
    from
    dept_details
    where
    dept_id = ${dept_id}
    `
    const connection = db.openConnection()

    connection.query(statement, (error, result) => {
        connection.end()
        response.send(utils.createResult(error, result))
    })
})

// onkar
// P_done
//get dept name list
router.get('/D_deptnamelist',(request,response) => {
    const connection = db.openConnection()

    const statement =
    `
    select
    dept_name
    from
    dept_details
    `

    connection.query(statement,(error,result) => {
        connection.end()
        response.send(utils.createResult(error,result))
    })
})

// onkar
// P_done
//get list of staff_id by dept_name 
router.get('/D_deptwisestaff/:dept_name',(request,response) => {
    const { dept_name } = request.params
    const connection = db.openConnection()

    const statement = 
    `
    select
    staff_id
    from
    administrator
    where
    dept_id = (select dept_id from dept_details where dept_name = "${dept_name}")
    `
    connection.query(statement,(error,result) => {
        connection.end()
        response.send(utils.createResult(error,result))
    })
})

module.exports = router
