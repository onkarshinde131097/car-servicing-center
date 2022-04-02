const express = require('express')
const cors = require('cors')

const adminRouter=require('./routes/administartion_panel/admin/admin')
const vehicleRouter = require('./routes/vehicle_services/vehicle')
const addressRouter=require('./routes/address/address')
const customerRouter = require('./routes/customer/customer')
const workerRouter = require('./routes/administartion_panel/worker/worker')
const departmentRouter = require('./routes/department/department')
const inquiryRouter = require('./routes/Inquiry_Details/inquiry')
const workRouter = require('./routes/administartion_panel/work_details/work')
const db = require('./db')
const utils = require('./util')

const app = express()

// enable CORS (Cross Origin Resource Sharing)
// needed for client to call the apis from different url
app.use(cors('*'))

// add the json parser to parse the json data sent through
// the request body
app.use(express.json())

app.use('/admin',adminRouter)

app.use('/address',addressRouter)

app.use('/vehicle',vehicleRouter)

app.use('/customer', customerRouter)

app.use('/worker', workerRouter )

app.use('/department', departmentRouter)

app.use('/inquiry',inquiryRouter)

app.use('/work',workRouter)

app.use(express.static("./images/admin"))
app.use(express.static("./images/worker"))
app.use(express.static("./images/Services"))
app.use(express.static("./images/vehicle"))

const multer = require('multer')

const adminstorage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, './images/admin')
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
    cb(null, file.fieldname + '-' + uniqueSuffix)
  }
})

const workerstorage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, './images/worker')
    },
    filename: function (req, file, cb) {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
        cb(null, file.fieldname + '-' + uniqueSuffix)
    }
})

const servicestorage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, './images/Services')
    },
    filename: function (req, file, cb) {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
        cb(null, file.fieldname + '-' + uniqueSuffix)
    }
})

const vehiclestorage = multer.diskStorage({
  destination: function (req, file, cb) {
      cb(null, './images/vehicle')
  },
  filename: function (req, file, cb) {
      const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
      cb(null, file.fieldname + '-' + uniqueSuffix)
  }
})

const adminupload = multer({ storage: adminstorage })
const workerupload = multer({ storage: workerstorage })
const serviceupload = multer({ storage: servicestorage })
const vehicleupload = multer({ storage: vehiclestorage })

// P_done
// show profile photo of admin
app.get('/A_profilephoto',(request, response) => {
    const connection = db.openConnection()
    const statement = 
    `
    select
    profile_photo
    from
    administrator
    where
    staff_id = 1
    and
    role = 'admin'
    `

    connection.query(statement, (error, result) => {
        console.log(result);
        connection.end()
        response.send(utils.createResult(error, result))
  })
})

// P_done
// show profile photo of worker
app.get('/W_profilephoto',(request, response) => {
    const { staff_id } = request.body
    const connection = db.openConnection()
    const statement = 
    `
    select
    profile_photo
    from
    administrator
    where
    staff_id = ${staff_id}
    and
    role = 'worker'
    `

    connection.query(statement, (error, result) => {
        console.log(result);
        connection.end()
        response.send(utils.createResult(error, result))
  })
})

// P_done
// Upload Profile Photo of admin
app.put('/A_updateprofileimage',adminupload.single('image'),(request, response) => {
  const {  staff_id } = request.body
  const filename = request.file.filename

    const connection = db.openConnection()
    const statement = 
    `
    update 
    administrator
    set 
    profile_photo = '${filename}'
    where
    staff_id = ${staff_id}
    `
  
  connection.query(statement, (error, result) => {
    connection.end()
    response.send(utils.createResult(error, result))
  })
})

// P_done
// Upload Photo of vehicle
app.post('/V_updatevehicleprofileimage',vehicleupload.single('image'),(request, response) => {
  const {  customer_id,company_name, model, chasis_no, engine_no, battery_no, rto_reg_no } = request.body
  const filename = request.file.filename
  console.log(customer_id);
  const connection = db.openConnection()
  const statement = 
  `
  INSERT INTO 
  vehicle_details(company_name, model, chasis_no, engine_no, battery_no, rto_reg_no, customer_id,vehicle_pic)
  VALUES
  ('${company_name}', '${model}', '${chasis_no}', '${engine_no}', '${battery_no}', '${rto_reg_no}', ${customer_id},'${filename}')
  `
  console.log(statement);
  connection.query(statement, (error, result) => {
    connection.end()
    response.send(utils.createResult(error, result))
  })
})

// P_done
// Upload Profile Photo of worker
app.put('/W_updateprofileimage',workerupload.single('image'),(request, response) => {
    const {  staff_id } = request.body
    const filename = request.file.filename
  
    const connection = db.openConnection()
    const statement = `
      update 
      administrator
      set 
      profile_photo = '${filename}'
      where
      staff_id = ${staff_id}
      and
      role = 'worker'
    `
    
    connection.query(statement, (error, result) => {
      connection.end()
      response.send(utils.createResult(error, result))
    })
})

// P_done
// Upload Service Photo as per service details
app.put('/A_updateserviceimage',serviceupload.single('image'),(request, response) => {
    const { service_id } = request.body
    const filename = request.file.filename
  
      const connection = db.openConnection()
      const statement = 
      `
      update 
      service_details
      set 
      service_image = '${filename}'
      where
      service_id = ${service_id}
      `
    
    connection.query(statement, (error, result) => {
        connection.end()
        response.send(utils.createResult(error, result))
    })
})

// P_done
// show profile photo of worker
app.get('/S_getservices',(request, response) => {
    const connection = db.openConnection()
    const statement = 
    `
    select
    *
    from
    service_details
    `

    connection.query(statement, (error, result) => {
        connection.end()
        response.send(utils.createResult(error, result))
  })
})

app.listen(4000, () => {
    console.log(`server started on port 4000`)
})


