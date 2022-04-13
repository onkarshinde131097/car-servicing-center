## **Project Name :** 
# **["Vehicle Service Center"](http://localhost:3000)**
## **Technology** 

### **[MySQL](https://www.mysql.com/)** (Current version: 8.0.21) (Database technology),

### **[ExpressJs](https://www.npmjs.com/package/express)** (Current version: 4.17.3) # (FrameWork : Backend)

### **[ReactJs](https://reactjs.org/versions/)** (Current version: 17.0.2) # (UI Framework : FrontEnd)

### **[NodeJs](https://nodejs.org/en/)** (Current version: 17.9.0, LTS version: 16.14.2) # (Javascript Engine) 

### **[V.S.Code](https://code.visualstudio.com/updates/v1_66)** (Current version: 1.66.0) # code writer
---
- ## **Also**
---
### **[AXIOS](https://www.npmjs.com/package/axios)**
```bash
# Promise based HTTP client for the browser and node.js
# Intercept request and response
# Transform request and response data
```
### **[CORS](https://www.npmjs.com/package/cors)**
```bash
# CROSS ORIGIN RESOURCE SHARING
# CORS is a node.js package for providing a Connect/Express middleware that can be used to enable CORS with various options.
```
### **[MULTER](https://www.npmjs.com/package/multer)**
```bash
# Multer is a node.js middleware for handling multipart/form-data, which is primarily used for uploading files.
```
### **[MORGAN](https://www.npmjs.com/package/morgan)**
```bash
# HTTP request logger middleware for node.js
```
### **[NODEMAILER](https://www.npmjs.com/package/cors)**
```bash
# A SINGLE MODULE WITH ZERO DEPENDENCIES
# Nodemailer is a module for Node.js applications to allow easy as cake email sending. The project got started back in 2010 when there was no sane option to send email messages.
```
### **[NPM](https://www.npmjs.com/)**
```bash
# npm is the package manager for Node.js. It was created in 2009 as an open source project to help JavaScript developers easily share packaged modules of code.
```
### **[YARN](https://yarnpkg.com/)**
```bash
# Yarn is a package manager that doubles down as project manager.
# Facebook kept investing in it during the following years (mostly because it proved to be a critical part of the RN ecosystem) but major contributions came from the open-source too.
```
### **[NODEMON](https://www.npmjs.com/package/nodemon)**
```bash
# npm is the package manager for Node.js. It was created in 2009 as an open source project to help JavaScript developers easily share packaged modules of code.
```
### **[PM2 SERVICES](https://www.npmjs.com/package/pm2)**
```bash
# PM2 is a production process manager for Node.js applications with a built-in load balancer. It allows you to keep applications alive forever, to reload them without downtime and to facilitate common system admin tasks.
```
---
## **DOCUMENTATION**
---
- ## **Actors**
---
- ### **1. Admin**
---
- **Database ( MIS ) :**
```Bash
    - Authentication
        - Sign-In Admin > completed

            # need auth token to validate > completed
            # Token send on registered Mail Id > completed
            # UI to check and authenticate admin > completed

        - Sign-Up Admin > completed
        
            # send Message from Company mail to get signed up account concatinated with user credentials > completed

    - Admin Details
        - Insert Details > completed
        - View Details > completed
        - Update Details > completed
        - Delete Details > completed
        - View Profile Picture Details > completed
        - Update Profile Picture Details > completed
        - View Document Details > completed
        - Update Document Details > completed
    
    - Customer List 
        - View All Customers > completed
        - View Perticular Customer > completed
        - Delete Customer > completed
        - Block Customer -- undefined

    - Worker List
        - View All Workers > completed
        - View Perticular Worker > completed
        - Add Worker > completed
        - Update Worker Details > completed
        - Delete Worker > completed
        - Update Salary of Worker > completed
        - Add Another Admin > completed

    - Work Details
        - View Completed Dept_Work_Details > completed
        - View Pending Dept_Work_Details > completed
        - Delete Perticular Dept_Work_Details > completed
        - Update Dept_Work_Details > completed
        - View Master Final_Work_Details > completed
        - Delete Perticular Final_Work_Details > completed
        - Update Final_Work_Details > completed

    - Logout

    # sessions will be removed at this stage
    # sessioned token will remove and user data will invalidate from session
```
- **Address Details :**
```Bash
    - Address Details
        - Address Details > comepled
        - Update Address > comleted
        - View Worker Address > completed
        - Check pickup Address Details Status > completed
        - Check drop Address Details Status > completed
```
- **Inquiry Details :**
```Bash
    - Inquiry List
        - View Inquiry Details > completed
        - Delete Inquiry Details > completed
        - View Organizational_Comment > completed
        - Insert Organizational_Comment > completed
        - Update Organizational_Comment > completed
        - Delete Organizational_Comment > completed
```
- **Inspection Details :**
```Bash
    - Inspection Status
        - Check Inspection Status of Perticular Vehicle > completed
        - Check Inspection Status of All Vehicle > completed
        - Change Status of Work > working
```
- **Vehicle Mapping Details :**
```Bash
    - Vehicle and Dept Mapping
        - Update Dept Id and staff Id in Vehicle Inspection > completed

        # can check customer requirement and then define departments
```
- **Feedback & Rating :**
```Bash
    - Feedback and Ratings
        - View Feedabcks And ratings > completed
        - Delete Feedabcks And ratings > completed
        - View Star Dept > completed

        # Department having more ratings value as compare to all departments is star dept. 

        - Worker Comments on Customer Feedback > Not Implimented
```
- **Complaint Details :**
```Bash    
    - Complaints of Customer
        - View Complaints Details > completed
        - Insert Organizational_Comment > completed
        - View Organizational_Comment > completed
        - Update Organizational_Comment > completed
        - Delete Organizational_Comment > completed
```
- **Payment Details :**
```Bash
    - Payment Status
        - View Customer_Invoice_Details

        # Can check payment status of Customer
        # View Includes Details of Customer
        # Service list is Main component which show Service_name and Service_cost

        - View Completed Payment Status > completed
        - View Pending Payment Status > completed
```
---
### **2. Worker**
---
- **Database ( MIS ) :**
```Bash
    - Authentication
        - Sign-In Worker > completed

            # need auth token to validate > completed
            # Token send on registered Mail Id > completed
            # UI to check and authenticate worker > completed

        - Sign-Up Worker > completed
        
            # send Message from Company mail to get signed up account concatinated with user credentials > completed

    - Worker Details
        - View Details > completed
        - Update Details > completed
        - View Profile Picture Details > completed
        - Update Profile Picture Details > completed
        - View Document Details > completed
        - Update Document Details > completed
    
    - Customer List 
        - View All Customers > completed
        - View Perticular Customer > completed

    - Work Details
        - View Completed Dept_Work_Details > completed
        - View Pending Dept_Work_Details > completed
        - Update Dept_Work_Details > completed
        - View Master Final_Work_Details > completed
        - Update Final_Work_Details > completed
        - Update pick_up_details > completed
        - Update Drop_details > completed

        # check payment status is mandatory before drop vehicle
        - 

    - Logout

    # sessions will be removed at this stage
    # sessioned token will remove and user data will invalidate from session
```
- **Address Details :**
```Bash
    - Address Details
        - Address Details > comepled
        - Update Address > comleted
        - Check pickup Address Details Status > completed
        - Check drop Address Details Status > completed
```
- **Inquiry Details :**
```Bash
    - Inquiry List
        - View Inquiry Details > completed
        - View Organizational_Comment > completed
        - Insert Organizational_Comment > completed
        - Update Organizational_Comment > completed
```
- **Inspection Details :**
```Bash
    - Inspection Status
        - Check Inspection Status of Perticular Vehicle > completed
        - Check Inspection Status of All Vehicle > completed
        - Change Status of Departmental_Work > working
```
- **Vehicle Mapping Details :**
```Bash
    - Vehicle and Dept Mapping
        - Update Inspection_Comment and status in Inspection_Details > completed

        # can check customer_requirement and then gives Inspection_comment
        
        - Update service_info in servicing_job_details > completed

        # service is directly proptional with inspection details and customer_requirement
        # services are foreign keys so directly proportional to service details table 

```
- **Feedback & Rating :**
```Bash
    - Feedback and Ratings
        - View Feedabcks And ratings > completed
        - View Star Dept > completed

        # Department having more ratings value as compare to all departments are star dept. 

        - Worker Comments on Customer Feedback > Not Implimented
```
- **Complaint Details :**
```Bash    
    - Complaints of Customer
        - View Complaints Details > completed
        - Insert Organizational_Comment > completed
        - View Organizational_Comment > completed
        - Update Organizational_Comment > completed
        - Delete Organizational_Comment > completed
```
- **Payment Details :**
```Bash
    - Payment Status
        - View Completed Payment Status > completed
        - View Pending Payment Status > completed

        # Worker which works in Pick and drop dept 
        # need this functionality at the time of droping the vehicle 
        # to check weather vehicle service charges are paid by customer or not
```
---
### **3. Customer**
---
- **Database ( MIS ):**
```bash
    - Authentication
        - Sign-In Customer > completed

            # need auth token to validate > completed
            # Token send on registered Mail Id > completed
            # UI to check and authenticate Customer > completed

        - Sign-Up customer > completed
        
            # send Message from Company mail to get signed up account concatinated with user credentials > completed
    
    - Worker Details
        - View Profile Details > completed
        - Update Profile Details > completed
        - View Profile Picture Details > completed
        - Update Profile Picture Details > completed

```
- **Vehicle ( MIS ):**
```bash
    - Customer Details
        - Insert Customer Details > completed
        - View Details > completed
        - Update Details > completed
        - Delete Details > completed
        - View Profile Picture Details > completed
        - Update Profile Picture Details > completed

    - Vehicle Details
        - View Vehicle Details > completed
        - Update Vehicle Details > completed
        - Insert Vehicle Details > completed
        - Insert Vehicle_Image > completed
        - Update Vehicle_Image > completed
    
    - Vehicle Inspection
        - Take A Service > completed

            # can check Services provided which simplifies customers to raise Inspection requirement
```
- **Inquiry Details :**
```bash
    - Inquiry Details
        - View Inquiries Details > completed
            # organizational_comment will helps customer what to do
        - Insert new Inquiry > completed
        - Update Inquiry > completed
        - Delete Inquiry > completed
```
- **Address Details :**
```bash
    - Address Details
        - Add profile Address > completed
        - Add Pickup Address > completed
        - Add Drop Address > completed
        - Update Profile Address > completed
        - Update Pickup Address > completed
        - Update Drop Address > completed
```
- **Inspection Details :**
```Bash
    - Inspection Status
        - View Inspection Status of Perticular Vehicle > completed
        - View Inspection Status of All Vehicle > completed
        - View Status of Departmental_Work > working
        - View Status of Final_Work > working
```
- **Feedback & Rating :**
```Bash
    - Feedback and Ratings
        - View Feedabcks And ratings > completed
        - Insert Feedabcks And ratings > completed
        - Update Feedabcks And ratings > completed
        - Delete Feedabcks And ratings > completed
        - View Star Dept > completed
            # Department having more ratings value as compare to all departments are star dept. 
```
- **Complaint Details :**
```Bash    
    - Complaints of Customer
        - View Complaints Details > completed
        - Insert Complaint > completed
        - View Organization_comment > completed
        - Update complaint > completed
        - Delete complaint > completed
```
- **Payment Details :**
```Bash
    - Payment Status
        - View Completed Payment Status > completed
        - View Pending Payment Status > completed
        - Start Payment Process > completed
        
        # Payment Start Button will available after completed status of final_work_status
        # customer can see all payment invoices by combinations of vehicle details and vehicle_inspection details
```
---
- ## **DataBase Tables ( MYSQL ) :**
---
### **Signs** :
* **'*'** for  tables
* **'#'** for views
```MYSQL
>SHOW TABLES;
+----------------------------+
| Tables_in_dac_project_2022 |
+----------------------------+
| customer_address         * |
| administrator            * |
| customer_details         * |
| dept_details             * |
| inquiry_details          * |
| pick_up_details          * |
| service_details          * |
| servicing_job_details    * |
| vehicle_details          * |
| vehicle_inspection       * |
| complaint_details        * |
| feedback_details         * |
| payment_details          * |
| star_dept                # |
| inspection_details       * |
| vehicle_pictures         * |
+----------------------------+
16 rows in set (0.07 sec)
```
### **Address** :
```MYSQL
> DESC customer_address;
+-------------+--------------+------+-----+---------+----------------+
| Field       | Type         | Null | Key | Default | Extra          |
+-------------+--------------+------+-----+---------+----------------+
| add_id      | int          | NO   | PRI | NULL    | auto_increment |
| country     | varchar(50)  | YES  | MUL | NULL    |                |
| state       | varchar(50)  | YES  |     | NULL    |                |
| district    | varchar(50)  | YES  |     | NULL    |                |
| city        | varchar(50)  | YES  |     | NULL    |                |
| area        | varchar(100) | YES  |     | NULL    |                |
| house_no    | int          | YES  |     | NULL    |                |
| postal_code | int          | YES  |     | NULL    |                |
| customer_id | int          | YES  | MUL | NULL    |                |
| status      | varchar(20)  | YES  |     | profile |                |
+-------------+--------------+------+-----+---------+----------------+
10 rows in set (0.02 sec)
```
### **administrator** :
```
> DESC administrator;
+------------------+---------------+------+-----+-------------------+-------------------+
| Field            | Type          | Null | Key | Default           | Extra             |
+------------------+---------------+------+-----+-------------------+-------------------+
| staff_id         | int           | NO   | PRI | NULL              | auto_increment    |
| dept_id          | int           | YES  |     | NULL              |                   |
| profile_photo    | varchar(512)  | YES  |     | no_image          |                   |
| first_name       | varchar(100)  | YES  |     | NULL              |                   |
| last_name        | varchar(100)  | YES  |     | NULL              |                   |
| email            | varchar(100)  | YES  | UNI | NULL              |                   |
| password         | varchar(1024) | YES  |     | NULL              |                   |
| mobile_no        | varchar(20)   | YES  |     | NULL              |                   |
| country          | varchar(50)   | YES  |     | NULL              |                   |
| state            | varchar(50)   | YES  |     | NULL              |                   |
| district         | varchar(50)   | YES  |     | NULL              |                   |
| city             | varchar(50)   | YES  |     | NULL              |                   |
| area             | varchar(100)  | YES  |     | NULL              |                   |
| house_no         | int           | YES  |     | NULL              |                   |
| postal_code      | int           | YES  |     | NULL              |                   |
| salary           | float(15,2)   | YES  |     | NULL              |                   |
| documents        | varchar(512)  | YES  |     | no_documents      |                   |
| role             | varchar(50)   | YES  |     | NULL              |                   |
| createdTimestamp | timestamp     | YES  |     | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
+------------------+---------------+------+-----+-------------------+-------------------+
19 rows in set (0.00 sec)
```
### **customer_details** :
```MYSQL
> DESC customer_details;
+-------------------+---------------+------+-----+-------------------+-------------------+
| Field             | Type          | Null | Key | Default           | Extra             |
+-------------------+---------------+------+-----+-------------------+-------------------+
| customer_id       | int           | NO   | PRI | NULL              | auto_increment    |
| first_name        | varchar(100)  | YES  |     | NULL              |                   |
| last_name         | varchar(100)  | YES  |     | NULL              |                   |
| email             | varchar(100)  | YES  | UNI | NULL              |                   |
| password          | varchar(1024) | YES  |     | NULL              |                   |
| mobile_no         | varchar(20)   | YES  |     | NULL              |                   |
| undertaken_status | tinyint(1)    | YES  |     | 0                 |                   |
| profile_photo     | varchar(512)  | YES  |     | no_image          |                   |
| createdTimestamp  | timestamp     | YES  |     | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
+-------------------+---------------+------+-----+-------------------+-------------------+
9 rows in set (0.00 sec)
```
### **dept_details** :
```MYSQL
> DESC dept_details;
+------------------+--------------+------+-----+-------------------+-------------------+
| Field            | Type         | Null | Key | Default           | Extra             |
+------------------+--------------+------+-----+-------------------+-------------------+
| dept_id          | int          | NO   | PRI | NULL              |                   |
| dept_name        | varchar(100) | YES  |     | NULL              |                   |
| createdTimestamp | timestamp    | YES  |     | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
+------------------+--------------+------+-----+-------------------+-------------------+
3 rows in set (0.00 sec)
```
### **inquiry_details** :
```MYSQL
> DESC inquiry_details;
+------------------------+---------------+------+-----+----------------------------------------------------------------------+-------------------+
| Field                  | Type          | Null | Key | Default                                                              | Extra             |
+------------------------+---------------+------+-----+----------------------------------------------------------------------+-------------------+
| inquiry_id             | int           | NO   | PRI | NULL                                                                 | auto_increment    |
| customer_id            | int           | YES  |     | NULL                                                                 |                   |
| inquiry_data           | varchar(1024) | YES  |     | NULL                                                                 |                   |
| organisational_comment | varchar(1024) | YES  |     | wait for reply our experts will talk to you soon.. have a nice day!! |                   |
| createdTimestamp       | timestamp     | YES  |     | CURRENT_TIMESTAMP                                                    | DEFAULT_GENERATED |
+------------------------+---------------+------+-----+----------------------------------------------------------------------+-------------------+
5 rows in set (0.01 sec)
```
### **pick_up_details** :
```MYSQL
> DESC pick_up_details;
+--------------------+-------------+------+-----+-------------------+-------------------+
| Field              | Type        | Null | Key | Default           | Extra             |
+--------------------+-------------+------+-----+-------------------+-------------------+
| vehicle_id         | int         | YES  |     | NULL              |                   |
| pick_up_add_id     | int         | YES  |     | NULL              |                   |
| drop_add_id        | int         | YES  |     | NULL              |                   |
| pick_up_status     | varchar(50) | YES  |     | pending           |                   |
| drop_status        | varchar(50) | YES  |     | pending           |                   |
| pick_up_date       | date        | YES  |     | NULL              |                   |
| createdOnTimestamp | timestamp   | YES  |     | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
+--------------------+-------------+------+-----+-------------------+-------------------+
7 rows in set (0.00 sec)
```
### **service_details** :
```MYSQL
> DESC service_details;
+---------------------+---------------+------+-----+-------------+----------------+
| Field               | Type          | Null | Key | Default     | Extra          |
+---------------------+---------------+------+-----+-------------+----------------+
| service_id          | int           | NO   | PRI | NULL        | auto_increment |
| service_name        | varchar(512)  | YES  | UNI | NULL        |                |
| service_description | varchar(1024) | YES  |     | description |                |
| service_image       | varchar(512)  | YES  |     | no-image    |                |
| service_cost        | float(10,2)   | YES  |     | NULL        |                |
+---------------------+---------------+------+-----+-------------+----------------+
5 rows in set (0.02 sec)
```
### **inspection_details** :
```MYSQL
> DESC inspection_details;
+------------------------+--------------+------+-----+-------------------+-------------------+
| Field                  | Type         | Null | Key | Default           | Extra             |
+------------------------+--------------+------+-----+-------------------+-------------------+
| inspection_details_id  | int          | NO   | PRI | NULL              | auto_increment    |
| vehicle_inspection_id  | int          | YES  |     | NULL              |                   |
| dept_id                | int          | YES  |     | NULL              |                   |
| staff_id               | int          | YES  |     | NULL              |                   |
| dept_work_status       | varchar(50)  | YES  |     | pending           |                   |
| inspection_comment     | varchar(200) | YES  |     | wait for reply    |                   |
| vehicle_inspection_pic | varchar(512) | YES  |     | no_image          |                   |
| createdTimestamp       | timestamp    | YES  |     | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
+------------------------+--------------+------+-----+-------------------+-------------------+
8 rows in set (0.00 sec)
```
### **Servicing_Job_Details** :
```MYSQL
> DESC Servicing_Job_Details;
+-----------------------+------+------+-----+---------+-------+
| Field                 | Type | Null | Key | Default | Extra |
+-----------------------+------+------+-----+---------+-------+
| inspection_details_id | int  | YES  | MUL | NULL    |       |
| service_id            | int  | YES  | MUL | NULL    |       |
+-----------------------+------+------+-----+---------+-------+
2 rows in set (0.00 sec)
```
### **vehicle_details** :
```MYSQL
> DESC vehicle_details;
+------------------+--------------+------+-----+-------------------+-------------------+
| Field            | Type         | Null | Key | Default           | Extra             |
+------------------+--------------+------+-----+-------------------+-------------------+
| vehicle_id       | int          | NO   | PRI | NULL              | auto_increment    |
| customer_id      | int          | YES  |     | NULL              |                   |
| company_name     | varchar(100) | YES  |     | NULL              |                   |
| model            | varchar(100) | YES  |     | NULL              |                   |
| chasis_no        | varchar(100) | YES  | UNI | NULL              |                   |
| engine_no        | varchar(100) | YES  | UNI | NULL              |                   |
| battery_no       | varchar(100) | YES  |     | NULL              |                   |
| rto_reg_no       | varchar(100) | YES  |     | NULL              |                   |
| vehicle_pic      | varchar(512) | YES  |     | no_image          |                   |
| createdTimestamp | timestamp    | YES  |     | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
+------------------+--------------+------+-----+-------------------+-------------------+
10 rows in set (0.00 sec)
```
### **vehicle_inspection** :
```MYSQL
> DESC vehicle_inspection;
+-----------------------+---------------+------+-----+-------------------+-------------------+
| Field                 | Type          | Null | Key | Default           | Extra             |
+-----------------------+---------------+------+-----+-------------------+-------------------+
| vehicle_inspection_id | int           | NO   | PRI | NULL              | auto_increment    |
| vehicle_id            | int           | YES  |     | NULL              |                   |
| milage_in             | int           | YES  |     | 0                 |                   |
| milage_out            | int           | YES  |     | 0                 |                   |
| cust_req              | varchar(1024) | YES  |     | NULL              |                   |
| final_work_status     | varchar(50)   | YES  |     | pending           |                   |
| cust_reqTimestamp     | timestamp     | YES  |     | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
+-----------------------+---------------+------+-----+-------------------+-------------------+
7 rows in set (0.01 sec)
```
### **complaint_details** :
```MYSQL
> DESC complaint_details;
+------------------------+--------------+------+-----+---------------------------------------------------------------------------------------------------------------------------------------------------------+-------------------+
| Field                  | Type         | Null | Key | Default                                                                                                                                                 | Extra             |
+------------------------+--------------+------+-----+---------------------------------------------------------------------------------------------------------------------------------------------------------+-------------------+
| complaint_id           | int          | NO   | PRI | NULL                                                                                                                                                    | auto_increment    |
| customer_id            | int          | YES  | MUL | NULL                                                                                                                                                    |                   |
| complaint_data         | varchar(512) | YES  |     | NULL                                                                                                                                                    |                   |
| organizational_comment | varchar(512) | YES  |     | Sorry for Any issue related to service, We are trying to improve our services, Our expert team check and give better service to you, have a nice day..! |                   |
| dept_id                | int          | YES  | MUL | NULL                                                                                                                                                    |                   |
| createdTimestamp       | timestamp    | YES  |     | CURRENT_TIMESTAMP                                                                                                                                       | DEFAULT_GENERATED |
+------------------------+--------------+------+-----+---------------------------------------------------------------------------------------------------------------------------------------------------------+-------------------+
6 rows in set (0.00 sec)
```
### **feedback_details** :
```MYSQL
> DESC feedback_details;
+------------------+--------------+------+-----+-------------------+-------------------+
| Field            | Type         | Null | Key | Default           | Extra             |
+------------------+--------------+------+-----+-------------------+-------------------+
| feedback_id      | int          | NO   | PRI | NULL              | auto_increment    |
| customer_id      | int          | YES  | MUL | NULL              |                   |
| feedback_data    | varchar(512) | YES  |     | NULL              |                   |
| rating           | int          | YES  |     | NULL              |                   |
| dept_id          | int          | YES  | MUL | NULL              |                   |
| createdTimestamp | timestamp    | YES  |     | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
+------------------+--------------+------+-----+-------------------+-------------------+
6 rows in set (0.00 sec)
```
### **payment_details** :
```MYSQL
> DESC payment_details;
+-----------------------+-------------+------+-----+---------+----------------+
| Field                 | Type        | Null | Key | Default | Extra          |
+-----------------------+-------------+------+-----+---------+----------------+
| invoice_no            | int         | NO   | PRI | NULL    | auto_increment |
| vehicle_id            | int         | YES  | MUL | NULL    |                |
| customer_id           | int         | YES  | MUL | NULL    |                |
| vehicle_inspection_id | int         | YES  | MUL | NULL    |                |
| status                | varchar(20) | YES  |     | unpaid  |                |
+-----------------------+-------------+------+-----+---------+----------------+
5 rows in set (0.01 sec)
```
### **star_dept ( VIEW )** :
```MYSQL
> DESC star_dept;
+-----------------+---------------+------+-----+---------+-------+
| Field           | Type          | Null | Key | Default | Extra |
+-----------------+---------------+------+-----+---------+-------+
| Department_Id   | int           | YES  |     | NULL    |       |
| Department_Name | varchar(100)  | YES  |     | NULL    |       |
| Ratings         | decimal(14,4) | YES  |     | NULL    |       |
| VOTES           | bigint        | NO   |     | 0       |       |
| Score           | decimal(34,4) | YES  |     | NULL    |       |
+-----------------+---------------+------+-----+---------+-------+
5 rows in set (0.00 sec)
```
### **vehicle_pictures** :
```MYSQL
> DESC vehicle_pictures;
+------------------+--------------+------+-----+-------------------------------+-------+
| Field            | Type         | Null | Key | Default                       | Extra |
+------------------+--------------+------+-----+-------------------------------+-------+
| vehicle_id       | int          | YES  | MUL | NULL                          |       |
| vehicle_pictures | varchar(500) | YES  |     | image-1647127930116-609209151 |       |
+------------------+--------------+------+-----+-------------------------------+-------+
2 rows in set (0.03 sec)
```
---
# **REFERENCES**
**[# BOOTSTRAP (Current version: 5.0)](https://getbootstrap.com/docs/5.0/getting-started/introduction)**

**[# REACT-BOOTSTRAP (Current version: 2.2.3)](https://react-bootstrap.github.io/)**
```bash
# Very beautifully documented all things, Specially implimentation Examples

# Lot of components are taken to enhance production of Application. When frontend going to start developing bootstrap components which are really responsive and helps to establish great look for UI's.

# Bootstrap components :
- Form
    - Container
    - form
    - form-control
    - form-label
    - textarea
    - Table
    - Row
    - Col
    - Button
    - Cards
    - Grid-Components
    - carousel
    - accordion
    - etc...
```

**[# MATERIAL-UI (Current version: 5.6.1)](https://mui.com/material-ui/getting-started/installation/)**
```bash
# Very beautifully documented all things, Installation Documents are very handy. Easy to Impliment them.

# Lot of components are taken to enhance production of Application. When frontend going to start developing bootstrap components which are really responsive and helps to establish great look for UI's.

# API Documents are easy to understand. Meta-data is huge given on official website which helps us to idealise our minds. eg. /mastertable & /departmentalfeedback

# MUI components :
- Components
    - Paper
    - Material-Icons
    - Table
    - etc...
```
**[# Google (Current Version 100.0.4896.75)](chrome://settings/help)**

**[# Google-font](https://fonts.google.com/)**
```bash
# Google products are very optimized and handy to use. Bunch of font options we have with google-fonts.

#  Font-families :
    - font-family: 'Cookie', 'cursive';
    - font-family: 'Patua One', 'cursive';
```
**[# PROGRESS-TELERIK](https://www.telerik.com/support/demos)**
```bash
# Telerik and Kendo UI are part of Progress product portfolio. Progress is the leading provider of application development and digital experience technologies.

# Progress was named one of the "Ten Best Support Sites" by the Association of Support Professionals.

- Good observation gives a lot more from this site..go ahead..
```
**[# FREEPNGLOGOS](https://www.freepnglogos.com/pics/car-logo-png)**
```bash
# When designing a new logo you can be inspired by the visual logos found here. All images and logos are crafted with great workmanship. There is no psd format for car logo png in this system.

# It is so difficult for us to find a suitable logo. Because when you have a millons of choices it becomes so difficult to get. 
```
## **Project Logo :** 
![Screenshot](logo.png)

**[# CSSGRADIENT.IO](https://cssgradient.io/)**
```bash
# Colourful shades are honestly gives very dense mark on UI. Means every UI is just incomplete without css gradients. 
```
**[# W3SCHOOL.COM](https://www.w3schools.com/cssref/playdemo.asp?filename=playcss_text-shadow)**
```bash
# W3School is very popular site we all know.

# We learn very much CSS and HTML contents, how? when? which? where? to implement any tag, css component, documented with very efficient manner.
```
---
# OTHER WEBSITES
**[# CARPATHY](https://www.carpathy.com/car-service/honda-brio-petrol/general-service/basic)**
```bash
# This is real business site working for car services. To study such websites we got initialized with our project ideas. We started to construct project plan with such basic basis and after what you have the results !!

# helps to create services list.

# How to saggrigate services and other things like registration and service ask related operations.
```
---
## **THANK_YOU_SO_MUCH**
---
**@ team.sunbeam**

**@ team.mentor.rahuls**

**@ all.team.members**

**@ all.small.hands..**

---