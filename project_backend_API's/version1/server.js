/*
 ========================================================================================  
 Importing Express and CORS to
 * Express itself is a module, as are the middleware and 
 * database libraries that we use in our Express applications
 ========================================================================================  
*/

const express = require('express')
const cors = require('cors')
const db = require('./db')
const utils = require('./util')
const app = express()
const morgan = require('morgan')
const jwt = require('jsonwebtoken')
const config = require('./config')
const multer = require('multer')

/*
 ========================================================================================  
 Implimentation of or Importing different exported Routes 
 ========================================================================================  
*/

const adminRouter=require('./routes/administartion_panel/admin/admin')
const vehicleRouter = require('./routes/vehicle_services/vehicle')
const addressRouter=require('./routes/address/address')
const customerRouter = require('./routes/customer/customer')
const workerRouter = require('./routes/administartion_panel/worker/worker')
const departmentRouter = require('./routes/department/department')
const inquiryRouter = require('./routes/Inquiry_Details/inquiry')
const workRouter = require('./routes/administartion_panel/work_details/work')

/*
 ======================================================================================================
  * enable CORS (Cross Origin Resource Sharing) needed for client to call the apis from different url 
 ======================================================================================================
*/

app.use(cors('*'))

/*
 ========================================================================================  
 * add the json parser to parse the json data sent through the request body
 ========================================================================================
*/

app.use(express.json())

/*
 ========================================================================================  
 * JsonWebToken / Autherization Bearer Token for Access Server API's
 ========================================================================================
*/

app.use(morgan('combined'))
app.use(express.urlencoded({ extended: true }))

// adding middleware to extract the currently logged user
app.use((request, response, next) => {
  // check if we need any token for this request
  if (
    request.url == '/admin/S_signup' ||
    request.url == '/admin/S_signin' ||
    request.url == '/customer/C_signin' || 
    request.url == '/customer/C_signup' ||
    request.url.startsWith('/')
  ) {
    console.log(`token not needed`)
    next()
  } else {
    const token = request.body.token || request.query.token || request.headers["x-access-token"] || request.headers['token']
    console.log(token)
    try {
      // validating the token
      const data = jwt.verify(token, config.secret)

      // add the user details to the request so that every module can access the current user
      request.userId = data.staff_id
      request.userName = data.first_name
      request.userEmail = data.email

      // call the main route
      next()
    } catch (ex) {
      response.send(utils.createError('invalid token'))
    }
  }
})

/*
 ========================================================================================
 * Static URI's or Initials 
 ========================================================================================*/

app.use('/admin',adminRouter)

app.use('/address',addressRouter)

app.use('/vehicle',vehicleRouter)

app.use('/customer', customerRouter)

app.use('/worker', workerRouter )

app.use('/department', departmentRouter)

app.use('/inquiry',inquiryRouter)

app.use('/work',workRouter)

/*
 ========================================================================================
 Multor Engine for different use and different diskstorage ( diff. directories )
 ========================================================================================
*/

app.use(express.static("./images/administrator"))
app.use(express.static("./images/customer"))
app.use(express.static("./images/services"))
app.use(express.static("./images/vehicle"))



const administratorstorage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, './images/administrator')
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
    cb(null, file.fieldname + '-' + uniqueSuffix)
  }
})

const customerstorage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, './images/customer')
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
    cb(null, file.fieldname + '-' + uniqueSuffix)
  }
})

const servicestorage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, './images/services')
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

const administratorupload = multer({ storage: administratorstorage })
const customerupload = multer({ storage: customerstorage })
const serviceupload = multer({ storage: servicestorage })
const vehicleupload = multer({ storage: vehiclestorage })

// P_done
// show profile photo of customer
app.get('/C_profilephoto/:customer_id',(request, response) => {
  const connection = db.openConnection()
  const { customer_id } = request.params
  const statement = 
  `
  select
  profile_photo
  from
  customer_details
  where
  customer_id = ${customer_id}
  `

  connection.query(statement, (error, result) => {
    connection.end()
    response.send(utils.createResult(error, result))
  })
})

// P_done
// Upload Profile Photo of customer
app.put('/C_updateprofileimage/:customer_id',customerupload.single('image'),(request, response) => {
  const { customer_id } = request.params
  const filename = request.file.filename

  const connection = db.openConnection()
  const statement = 
  `
  update 
  customer_details
  set 
  profile_photo = '${filename}'
  where
  customer_id = ${customer_id}
  `

  connection.query(statement, (error, result) => {
    connection.end()
    response.send(utils.createResult(error, result))
  })
})

// P_done
// show profile photo of admin
app.get('/S_profilephoto/:staff_id',(request, response) => {
    const connection = db.openConnection()
    const { staff_id } = request.params
    const statement = 
    `
    select
    profile_photo,
    documents
    from
    administrator
    where
    staff_id = ${staff_id}
    `

    connection.query(statement, (error, result) => {
      connection.end()
      response.send(utils.createResult(error, result))
  })
})

// P_done
// Upload Profile Photo of admin
app.put('/S_updateprofileimage/:staff_id',administratorupload.single('image'),(request, response) => {
  const { staff_id } = request.params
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
  console.log(statement);
  connection.query(statement, (error, result) => {
    connection.end()
    response.send(utils.createResult(error, result))
  })
})

// P_done
// Upload document of admin
app.put('/S_updatedocumentimage/:staff_id',administratorupload.single('image'),(request, response) => {
  const { staff_id } = request.params
  const filename = request.file.filename

    const connection = db.openConnection()
    const statement = 
    `
    update 
    administrator
    set 
    documents = '${filename}'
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

//P_done
// Delete perticular service
app.post('/S_addservice',serviceupload.single('image'), (request, response) => {
  const connection = db.openConnection()
  const { service_name, service_description, service_cost } = request.body
  const filename = request.file.filename
  const statement = 
  `
  insert into 
  service_details
  values
  (default,'${service_name}','${service_description}','${filename}',${service_cost})
  `

  connection.query(statement, (error, result) => {
    connection.end()
    response.send(utils.createResult(error, result))
  })
})

// P_done
// Upload Service Photo as per service details
app.put('/S_updateserviceimage/:service_id',serviceupload.single('image'),(request, response) => {
    const { service_id } = request.params
    const filename = request.file.filename
    console.log(filename);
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


/*
 ========================================================================================
  server started on port 4000 / Server Listening defined PORT 4000 
 =========================================================================================
*/

app.listen(4000, '0.0.0.0', () => {
  console.log(`server started on 4000`)
})

/*
========================================================================================  
END OF SERVER.JS 
========================================================================================  
*/