const express = require('express')
const db = require('../../db')
const utils = require('../../util')
const router = express.Router()

// customer add new inquery 
router.post("/C_addnewinquiry",(request,response) => {
    const { customer_id, first_name, last_name, inquiry_data } = request.body

    const connection = db.openConnection()

    const statement =
    `
    insert into
    inquiry_details(customer_id,first_name,last_name,inquiry_data)
    values
    (${customer_id},'${first_name}','${last_name}','${inquiry_data}')
    `
    connection.query(statement,(error,result) => {
        connection.end()
        response.send(utils.createResult(error,result))
    })
})

// customer update exhisting inquiry by customer_id & inquiry_id
router.put("/C_updateinquiry",(request,response) => {
    const { customer_id, inquiry_id, first_name, last_name, inquiry_data } = request.body

    const connection = db.openConnection()

    const statement =
    `
    update
    inquiry_details
    set
    first_name = '${first_name}',
    last_name = '${last_name}',
    inquiry_data = '${inquiry_data}')
    where
    customer_id = ${customer_id}
    and
    inquiry_id = ${inquiry_id}
    `
    connection.query(statement,(error,result) => {
        connection.end()
        response.send(utils.createResult(error,result))
    })
})

// customer delete exhisting inquiry by customer_id & inquiry_id
router.delete("/C_deleteinquiry",(request,response) => {
    const { customer_id, inquiry_id } = request.body

    const connection = db.openConnection()

    const statement =
    `
    delete
    from
    inquiry_details
    where
    customer_id = ${customer_id}
    and
    inquiry_id = ${inquiry_id}
    `
    connection.query(statement,(error,result) => {
        connection.end()
        response.send(utils.createResult(error,result))
    })
})

// list of exhisting inquiries find by customer_id
router.get("/C_getallinquiriesbyid",(request,response) => {
    const { customer_id } = request.body

    const connection = db.openConnection()

    const statement =
    `
    select * from
    inquiry_details
    where
    customer_id = ${customer_id}
    `
    connection.query(statement,(error,result) => {
        connection.end()
        response.send(utils.createResult(error,result))
    })
})

// onkar
// list of exhisting inquiries find by customer_id
router.get('/C_getallinquiries',(request,response) => {
    const connection = db.openConnection()

    const statement =
    `
    select
    *
    from
    inquiry_details
    `
    connection.query(statement,(error,result) => {
        connection.end()
        response.send(utils.createResult(error,result))
    })
})

module.exports = router