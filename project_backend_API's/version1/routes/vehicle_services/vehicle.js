const express = require('express')
const db = require('../../db')
const utils = require('../../util')

const router = express.Router()

// P_done
// REGISTRATION OF VEHICLE BY CUSTOMER
router.post('/V_caddvehicle', (request, response) => {
    const { customer_id,company_name, model, chasis_no, engine_no, battery_no, rto_reg_no} = request.body
    const connection = db.openConnection()

    const statement = 
    `
    INSERT INTO 
    vehicle_details(company_name, model, chasis_no, engine_no, battery_no, rto_reg_no, customer_id)
    VALUES 
    ('${company_name}', '${model}', '${chasis_no}', '${engine_no}', '${battery_no}', '${rto_reg_no}', '${customer_id}')
    `

    connection.query(statement, (error, result) => {
        connection.end()
        response.send(utils.createResult(error, result))
    })    
})

// P_done
// update vehicle details ( chasis_no required for operation)
router.put("/V_cuvehicledetails",(request, response) => {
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
        if (error) {
        response.send(utils.createResult(error))
        } else if (result.length == 0) {
        // there is no user matching the criteria
        response.send(utils.createResult('user not found'))
        } else {
        const user = result[0]
        response.send(utils.createResult(null, user))
        }
    })
})

// P_done
// onkar 
// update vehicle details ( chasis_no required for operation)
router.get("/V_cuvehicledetails/:customer_id",(request, response) => {
    const { customer_id } = request.params
    const connection = db.openConnection()

    const statement =
    `
    select
    *
    from
    vehicle_details
    where
    customer_id = ${customer_id}
    `

    connection.query(statement,(error,result) => {
        connection.end()
        response.send(utils.createResult(error,result))
    })
})

// P_done
// onkar 
// update vehicle details ( chasis_no required for operation)
router.get("/V_cuvehicledetailsbyVid/:vehicle_id",(request, response) => {
    const { vehicle_id } = request.params
    const connection = db.openConnection()

    const statement =
    `
    select
    *
    from
    vehicle_details
    where
    vehicle_id = ${vehicle_id}
    `

    connection.query(statement,(error,result) => {
        if (error) {
        response.send(utils.createResult(error))
        } else if (result.length == 0) {
        // there is no user matching the criteria
        response.send(utils.createResult('user not found'))
        } else {
        const user = result[0]
        response.send(utils.createResult(null, user))
        }
    })
})

// P_done
// onkar 
// List of vehicle_inspection_id for perticular Vehicle_id
router.get("/V_vinspectionidlist/:vehicle_id",(request, response) => {
    const { vehicle_id } = request.params
    const connection = db.openConnection()

    const statement =
    `
    select
    vehicle_inspection_id
    from
    vehicle_inspection
    where
    vehicle_id = ${vehicle_id}
    `

    connection.query(statement,(error,result) => {
        connection.end()
        response.send(utils.createResult(error,result))
    })
})

// P_done
// onkar 
// List of vehicle_inspection_id for perticular Vehicle_id
router.get("/V_vdetailsidlist",(request, response) => {
    const connection = db.openConnection()

    const statement =
    `
    select
    vehicle_id
    from
    vehicle_details
    order by vehicle_id
    `

    connection.query(statement,(error,result) => {
        connection.end()
        response.send(utils.createResult(error,result))
    })
})

//P_done
// mansi
// insert customer_requirements and vehicle_id in vehicle inspection also generate pick_up_details  
router.post("/V_cinsertinspectionrequirements/:vehicle_id/:customer_id",(request,response) => {
    // async function is needed to use await inside it
    const inspectandpickup = async () => {
        const { vehicle_id, customer_id } = request.params
        const { cust_req } = request.body
        const connection = await db.openConnection2()

        const statement = 
        `
        insert into
        vehicle_inspection(vehicle_id,cust_req)
        values
        (${vehicle_id},'${cust_req}')
        `

        const [custreq] = await connection.query(statement)
        
            const [pickupanddrop] = await connection.query(
            `
            insert into 
            pick_up_details(vehicle_id,pick_up_add_id,drop_add_id) 
            values
            (
                ${vehicle_id},
                (select add_id from customer_address where customer_id = ${customer_id} and status = 'pick_up'),
                (select add_id from customer_address where customer_id = ${customer_id} and status = 'drop')
            )
            `
        )
                
        custreq['pickupanddrop'] = pickupanddrop

        connection.end()
        response.send(utils.createResult(null,custreq))
    }
    inspectandpickup()
})

// P_done
// mansi
// VEHICLE INSPECTION BY WORKER
router.put('/V_waddinspectiondetails/:vehicle_id/:vehicle_inspection_id', (request, response) => {
    const { vehicle_id, vehicle_inspection_id } = request.params
    const { milagestatus, milagevalue } = request.body

    const statement = 
    `
    update
    vehicle_inspection
    set
    ${milagestatus} = '${milagevalue}'
    where
    vehicle_id = ${vehicle_id}
    and 
    vehicle_inspection_id = ${vehicle_inspection_id}
    `

    const connection = db.openConnection()
    connection.query(statement, (error, result) => {
        connection.end()
        response.send(utils.createResult(error, result))
    })    
})

// P_done
// mansi => onkar modified
// DETAILS OF INSPECTION VEHICLE for admin
router.get('/V_masterfinalinspectionstatusbyid/:customer_id',(request,response) => {
    const { customer_id } = request.params

    const statement =
    `
    select
    cd.customer_id,
    cd.first_name,
    cd.last_name,
    cd.mobile_no,
    vi.vehicle_inspection_id,
    vd.vehicle_id, 
    vd.company_name,
    vd.model,  
    vd.rto_reg_no,
    vi.final_work_status
    from
    vehicle_inspection vi
    INNER JOIN vehicle_details vd
    ON vi.vehicle_id = vd.vehicle_id
    INNER JOIN customer_details cd
    ON cd.customer_id = vd.customer_id 
    where
    cd.customer_id = ${customer_id}
    order by final_work_status,customer_id,vehicle_id
    `

    const connection = db.openConnection()
    connection.query(statement, (error, result) => {
        connection.end()
        response.send(utils.createResult(error, result))
    })  
})

// P_done
// mansi => onkar modified
// DETAILS OF INSPECTION VEHICLE for admin
router.get('/V_masterfinalinspectionstatus',(request,response) => {
    const connection = db.openConnection()

    const statement =
    `
    select
    cd.customer_id,
    cd.first_name,
    cd.last_name,
    cd.mobile_no,
    vi.vehicle_inspection_id,
    vd.vehicle_id, 
    vd.company_name,
    vd.model,  
    vd.rto_reg_no,
    vi.final_work_status
    from
    vehicle_inspection vi
    INNER JOIN vehicle_details vd
    ON vi.vehicle_id = vd.vehicle_id
    INNER JOIN customer_details cd
    ON cd.customer_id = vd.customer_id
    order by final_work_status,customer_id,vehicle_id
    `

    connection.query(statement, (error, result) => {
        connection.end()
        response.send(utils.createResult(error, result))
    })  
})

// P_done
// onkar 
// DETAILS OF COMPLETED INSPECTION VEHICLE for worker
router.get('/V_inspectionstatuscompleted',(request,response) => {
    const { staff_id,dept_id } = request.body
    const connection = db.openConnection()

    const checkstatement =
    `
    select * from
    inspection_details
    where
    staff_id = ${staff_id}
    and
    dept_id = ${dept_id}
    `
    connection.query(checkstatement, (error, result) => {
        if(result.length != 0)
        {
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
            inner join administrator ad
            on ad.staff_id = id.staff_id
            where
            id.staff_id = ${staff_id}
            and
            id.dept_work_status = 'completed'
            `
            connection.query(statement, (error, result) => {
                connection.end()
                response.send(utils.createResult(error,result))
            })
        }
        else
        {
            connection.end()
            response.send("So sad...No any work scheduled yet..")
        } 
    })
})

// P_done
// onkar 
// DETAILS OF COMPLETED INSPECTION VEHICLE for worker
router.get('/V_inspectionstatuspending',(request,response) => {
    const { staff_id,dept_id } = request.body
    const connection = db.openConnection()

    const checkstatement =
    `
    select * from
    inspection_details
    where
    staff_id = ${staff_id}
    and
    dept_id = ${dept_id}
    `
    connection.query(checkstatement, (error, result) => {
        if(result.length != 0)
        {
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
            inner join administrator ad
            on ad.staff_id = id.staff_id
            where
            id.staff_id = ${staff_id}
            and
            id.dept_work_status = 'pending'
            `
            connection.query(statement, (error, result) => {
                connection.end()
                response.send(utils.createResult(error,result))
            })
        }
        else
        {
            connection.end()
            response.send("So sad...No any work scheduled yet..")
        } 
    })
})

// P_done
// mansi
// UPDATE VEHICLE_INSPECTION_STATUS, VEHICLE_INSPECTION-COMMENT BY ADMIN OR WORKER
router.put('/V_uinspectionstatusandcomment',(request,response) => {
    const { inspection_details_id,dept_work_status, inspection_comment } = request.body
    const connection = db.openConnection()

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

    connection.query(statement, (error, result) => {
        connection.end()
        response.send(utils.createResult(error, result))
    })  
})

// P_done
// mansi
// Delete Vehicle by vehicle_id validate customer_id
router.delete('/V_cdeletevehicle', (request, response) => {
    const { vehicle_id,customer_id } = request.body
    const connection = db.openConnection()

    const checkchasisexist = `select chasis_no from vehicle_details where vehicle_id = ${vehicle_id} and customer_id = ${customer_id}`

    connection.query(checkchasisexist, (error, chasis_no) => {
        if(error)
        {
            connection.end()
            response.send(utils.createResult(error))
        }
        else if(chasis_no.length == 0)
        {
            const statement = `
            delete from 
            vehicle_details
            where
            vehicle_id = ${vehicle_id}
            `
            connection.query(statement, (error, result) => {
                connection.end()
                response.send(utils.createResult(error, result))
            })
        }
        connection.end()
        response.send("You have no such vehicle in list...")
    })
})
  
// P_done
// onkar
// status view for pickup and drop -- modified completed
router.get('/V_pickupdropstatus', (request, response) => {
    const connection = db.openConnection()
  
    const statement = 
    `
    SELECT 
    cd.customer_id,
    cd.first_name cust_fname, 
    cd.last_name cust_lname, 
    vd.vehicle_id,
    vd.rto_reg_no, 
    vd.company_name,
    vd.model,
    vd.vehicle_pic, 
    pd.pick_up_status, 
    pd.drop_status 
    FROM 
    vehicle_details vd 
    INNER JOIN customer_details cd 
    ON vd.customer_id = cd.customer_id 
    INNER JOIN pick_up_details pd 
    ON vd.vehicle_id = pd.vehicle_id
    `
  
    connection.query(statement, (error, result) => {
      connection.end()
      response.send(utils.createResult(error, result))
    })
})

// P_done
// onkar
// status view for pickup and drop -- modified completed
router.get('/V_pickupdropstatusbyid/:customer_id', (request, response) => {
    const { customer_id } = request.params
    const connection = db.openConnection()
  
    const statement = 
    `
    SELECT 
    cd.customer_id,
    cd.first_name cust_fname, 
    cd.last_name cust_lname, 
    vd.vehicle_id,
    vd.rto_reg_no, 
    vd.company_name,
    vd.model,
    vd.vehicle_pic, 
    pd.pick_up_status, 
    pd.drop_status 
    FROM 
    vehicle_details vd 
    INNER JOIN customer_details cd 
    ON vd.customer_id = cd.customer_id 
    INNER JOIN pick_up_details pd 
    ON vd.vehicle_id = pd.vehicle_id
    where
    cd.customer_id = ${customer_id}
    `
  
    connection.query(statement, (error, result) => {
      connection.end()
      response.send(utils.createResult(error, result))
    })
})

// P_done
// onkar
// vehicle library for perticular customer
router.get('/V_vehiclelibrary/:vehicle_id', (request, response) => {
    const { vehicle_id } = request.params
    const connection = db.openConnection()
  
    const statement = 
    `
    select
    *
    from
    vehicle_pictures
    where
    vehicle_id = ${vehicle_id}
    `
  
    connection.query(statement, (error, result) => {
      connection.end()
      response.send(utils.createResult(error, result))
    })
})

// onkar
// P_done
// vehicle inspection id list
router.get('/V_vehicleinspectionidlist/:vehicle_id',(request,response) => {
    const { vehicle_id } = request.params
    const connection = db.openConnection()
  
    const statement =
    `
    select
    vehicle_inspection_id
    from
    vehicle_inspection
    where
    vehicle_id = ${vehicle_id}
    `
  
    connection.query(statement,(error,result) => {
      connection.end()
      response.send(utils.createResult(error,result))
    })
})

// onkar
// P_done
// vehicle inspection comment get
router.get('/V_inspectionComment/:dept_id/:vehicle_inspection_id',(request,response) => {
    const connection = db.openConnection()
    const { vehicle_inspection_id, dept_id } = request.params

    const statement = 
    `
    select
    inspection_comment
    from
    inspection_details
    where
    vehicle_inspection_id = ${vehicle_inspection_id}
    and
    dept_id = ${dept_id}
    `
    connection.query(statement,(error,result) => {
        connection.end()
        response.send(utils.createResult(error,result[0]))
    })
})

// onkar
// P_done
// vehicle servicing_job_details inserted by worker
router.post('/V_addservicingdetails/:dept_id/:vehicle_inspection_id',(request,response) => {
    const connection = db.openConnection()
    const { vehicle_inspection_id, dept_id } = request.params
    const { service } = request.body

    const statement = 
    `
    insert into 
    servicing_job_details(inspection_details_id, service_id) 
    values
    ((select inspection_details_id from inspection_details where vehicle_inspection_id = ${vehicle_inspection_id} and dept_id = ${dept_id}),${service})
    `

    connection.query(statement,(error,result) => {
        connection.end()
        response.send(utils.createResult(error,result))
    })
})

// onkar
// P_done
// vehicle inspection comment updated by worker
router.put('/V_updateinspectionComment/:dept_id/:vehicle_inspection_id',(request,response) => {
    const connection = db.openConnection()
    const { vehicle_inspection_id, dept_id } = request.params
    const { servicecomment } = request.body

    const statement = 
    `
    update
    inspection_details
    set
    inspection_comment = '${servicecomment}',
    dept_work_status = 'completed'
    where
    vehicle_inspection_id = ${vehicle_inspection_id}
    and
    dept_id = ${dept_id}
    `

    connection.query(statement,(error,result) => {
        connection.end()
        response.send(utils.createResult(error,result))
    })
})

module.exports = router
