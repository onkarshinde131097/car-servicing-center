const express = require('express')
const cors = require('cors')
const adminRouter=require('./routes/administartion_panel/admin/admin')
const vehicleRouter = require('./routes/vehicle services/vehicle')
const addressRouter=require('./routes/address/address')
const customerRouter = require('./routes/customer/customer')
const workerRouter = require('./routes/administartion_panel/worker/worker')
const departmentRouter = require('./routes/department/department')
const inquiryRouter = require('./routes/Inquiry_Details/inquiry')
const multer = require('multer')

const app = express()

const fileStaorageEngine = multer.diskStorage({
    destination : (req, file, cb) =>{
        cb(null, './routes/images')
    },
    filename : (req,file,cb) =>{
        cb(null, Date.now() + "--" + file.originalname)
    },
})

const upload = multer({ storage : fileStaorageEngine})

app.post("/single" ,upload.single("image"),(req,resp)=>{
    console.log(req.file)
    resp.send("file uploaded")
})

app.post("/multiple",upload.array("images", 4),(req,resp)=>{
    console.log(req.files)
    resp.send("Multiple selected file uploaded successfully")
})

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

app.listen(4000, () => {
    console.log(`server started on port 4000`)
})


