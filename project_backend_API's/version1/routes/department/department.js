const { request, response } = require('express')
const express = require('express')
const { route } = require('express/lib/application')
const db = require('../../db')
const utils = require('../../util')

const router = express.Router()

/*CREATE TABLE dept_details
(
dept_id integer primary key unique,
dept_name varchar(100)
);*/

router.post('/add_department', (request, response) => {
    const{ dept_id, dept_name } = request.body

    const statement = `
    INSERT INTO dept_details(dept_id, dept_name) VALUES(${dept_id}, '${dept_name}')`

    const connection = db.openConnection()

    connection.query(statement, (error, result) => {
        connection.end()
        response.send(utils.createResult(error, result))
    })
})

module.exports = router