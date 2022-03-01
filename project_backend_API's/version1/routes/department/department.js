const { request, response } = require('express')
const express = require('express')
const { route } = require('express/lib/application')
const db = require('../../db')
const utils = require('../../util')

const router = express.Router()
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

// Delete Department Details
router.post('/A_deletedepartmentdetails', (request, response) => {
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

module.exports = router