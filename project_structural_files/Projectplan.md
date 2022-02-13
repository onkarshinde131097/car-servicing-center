# Project Name : "Vehicle Service Center"

## Actors
---
### Admin
---
- **Database ( MIS ) :**
```Bash
    - Authentication
        - Sign-In Admin

    - Admin Details
        - Update Details
        - Delete Details
        - Add Admin
    
    - Customer List 
        - View All Customers
        - View Perticular Customer
        - Delete Customer
        - Block Customer

    - Worker List
        - View All Workers
        - View Perticular Worker
        - Add Worker 
        - Delete Worker
        - Update Salary of Worker

    - Work Details
        - Completed Work
        - Pending Work
        - Delete Perticular Work
        - Update Work Details

    - Logout
```
- **Address Details :**
```Bash
    - Address Details
        - Address Details
        - Update Address
        - Check pickup Details Status
        - Check pickup Details Status
```
- **Inquiry Details :**
```Bash
    - Inquiry List
        - Delete Inquiry
        - Comment By Admin
```
- **Inspection Details :**
```Bash
    - Inspection Status
        - Check Inspection Status Of Perticular All
        - Change Status Of Work
```
- **Vehicle Mapping Details :**
```Bash
    - Vehicle and Dept Mapping
        - Add Dept Id in Vehicle Inspection
        - Update Dept Id in Vehicle Inspection
        - status view for pickup and drop
```
- **Feedback & Rating and Complaints :**
```Bash
    - C => W Feedback and Ratings
       - Worker Efficiency
       - Worker Comments and Customer Feedback
    
    - Complaints of Customer
        - View Complaints
        - Comment on Complaints
```
- **Payment Details :**
```Bash
    - Payment Status
        - Check Payment Status
        - Approve Payment
        - Request Payment
```
---
### 2. Worker
---
- **Database ( MIS ) :**
```bash
    - Authentication
        - Sign-In Worker
    
    - Worker Details
        - Update Details
        - Delete Details

    - Customer Details
        - Customer List
```
- **Work Details ( MIS ) :**
```bash
    - Work Details
        - View Dept Assigned Work Details
```
- **vehicle Mapping Details ( MIS ) :**
```bash
    - Vehicle Details
        - View Perticular Vehicle
        - View Dept Assigned Vehicle
    
    - Vehicle Inspection
        - Update Inspection Date, Milage in & Out
        - Update Inspection status, Inspection comment

    - vehicle Pick-up
        - Update Pick-Up status
        -
```
- **Customer feedbacks & Ratings ( MIS ) :**
```bash
    - customer feedback and rating
        - view feedbacks given by all customers
        - view ratings given by all customers
```
---
### Customer
---
- **Database ( MIS ):**
```bash
    - Authentication
        - Sign-In Customer > completed
        - Sign-Up Customer > completed

    - Customer Details
        - Update Details > completed
        - Reset Password > completed
```
- **Vehicle ( MIS ):**
```bash
    - Vehicle Details
        - Update Vehicle Details > completed
        - AddNew Vehicle Details > completed
    
    - Vehicle Inspection
        - Add Customer Requirement in Vehicle Inspection > completed
```
- **Inquiry :**
```bash
    - Inquiry Details
        - Previous Inquiries Details > completed
        - Add new Inquiry > completed
        - update Inquiry > completed
        - Delete Inquiry > completed
```
- **Address :**
```bash
    - Address Details
        - Add Address
        - Add Pickup Address
        - Add Drop Address
        - Update Profile Address
        - Update Pickup Address
        - Update Drop Address
```
---
## DataBase Tables ( MYSQL ) :
---
### Address :
```MYSQL
> DESC address;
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
| staff_id    | int          | YES  | MUL | NULL    |                |
+-------------+--------------+------+-----+---------+----------------+
```
### administrator :
```
> DESC administrator;
+------------------+---------------+------+-----+-------------------+-------------------+
| Field            | Type          | Null | Key | Default           | Extra             |
+------------------+---------------+------+-----+-------------------+-------------------+
| staff_id         | int           | NO   | PRI | NULL              | auto_increment    |
| add_id           | int           | YES  |     | NULL              |                   |
| dept_id          | int           | YES  |     | NULL              |                   |
| profile_photo    | varchar(512)  | YES  |     | NULL              |                   |
| first_name       | varchar(100)  | YES  |     | NULL              |                   |
| last_name        | varchar(100)  | YES  |     | NULL              |                   |
| email            | varchar(100)  | YES  |     | NULL              |                   |
| password         | varchar(1024) | YES  |     | NULL              |                   |
| mobile_no        | varchar(20)   | YES  |     | NULL              |                   |
| documents        | varchar(512)  | YES  |     | NULL              |                   |
| role             | varchar(50)   | YES  |     | NULL              |                   |
| createdTimestamp | timestamp     | YES  |     | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
+------------------+---------------+------+-----+-------------------+-------------------+
```
### customer_details :
```MYSQL
> DESC customer_details;
+-------------------+---------------+------+-----+-------------------+-------------------+
| Field             | Type          | Null | Key | Default           | Extra             |
+-------------------+---------------+------+-----+-------------------+-------------------+
| customer_id       | int           | NO   | PRI | NULL              | auto_increment    |
| add_id            | int           | YES  |     | NULL              |                   |
| first_name        | varchar(100)  | YES  |     | NULL              |                   |
| last_name         | varchar(100)  | YES  |     | NULL              |                   |
| email             | varchar(100)  | YES  |     | NULL              |                   |
| password          | varchar(1024) | YES  |     | NULL              |                   |
| mobile_no         | varchar(20)   | YES  |     | NULL              |                   |
| undertaken_status | tinyint(1)    | YES  |     | NULL              |                   |
| profile_photo     | varchar(512)  | YES  |     | NULL              |                   |
| createdTimestamp  | timestamp     | YES  |     | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
+-------------------+---------------+------+-----+-------------------+-------------------+
```
### dept_details :
```MYSQL
> DESC dept_details;
+------------------+--------------+------+-----+-------------------+-------------------+
| Field            | Type         | Null | Key | Default           | Extra             |
+------------------+--------------+------+-----+-------------------+-------------------+
| dept_id          | int          | NO   | PRI | NULL              |                   |
| dept_name        | varchar(100) | YES  |     | NULL              |                   |
| createdTimestamp | timestamp    | YES  |     | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
+------------------+--------------+------+-----+-------------------+-------------------+
```
### inquiry_details :
```MYSQL
> DESC inquiry_details;
+------------------------+---------------+------+-----+-------------------+-------------------+
| Field                  | Type          | Null | Key | Default           | Extra             |
+------------------------+---------------+------+-----+-------------------+-------------------+
| inquiry_id             | int           | NO   | PRI | NULL              | auto_increment    |
| first_name             | varchar(50)   | YES  |     | NULL              |                   |
| last_name              | varchar(50)   | YES  |     | NULL              |                   |
| inquiry_data           | varchar(1024) | YES  |     | NULL              |                   |
| organisational_comment | varchar(1024) | YES  |     | NULL              |                   |
| createdTimestamp       | timestamp     | YES  |     | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
+------------------------+---------------+------+-----+-------------------+-------------------+
```
### pick_up_details :
```MYSQL
> DESC pick_up_details;
+----------------+-------------+------+-----+-------------------+-------------------+
| Field          | Type        | Null | Key | Default           | Extra             |
+----------------+-------------+------+-----+-------------------+-------------------+
| vehicle_id     | int         | YES  |     | NULL              |                   |
| pick_up_add_id | int         | YES  |     | NULL              |                   |
| drop_add_id    | int         | YES  |     | NULL              |                   |
| pick_up_status | varchar(50) | YES  |     | NULL              |                   |
| drop_status    | varchar(50) | YES  |     | NULL              |                   |
| pick_up_date   | date        | YES  |     | NULL              |                   |
| dropTimestamp  | timestamp   | YES  |     | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
+----------------+-------------+------+-----+-------------------+-------------------+
```
### service_details :
```MYSQL
> DESC service_details;
+--------------+--------------+------+-----+---------+----------------+
| Field        | Type         | Null | Key | Default | Extra          |
+--------------+--------------+------+-----+---------+----------------+
| service_id   | int          | NO   | PRI | NULL    | auto_increment |
| service_name | varchar(512) | YES  |     | NULL    |                |
| service_cost | float(10,2)  | YES  |     | NULL    |                |
+--------------+--------------+------+-----+---------+----------------+
```
### servicing_job_details :
```MYSQL
> DESC servicing_job_details;
+-----------------------+--------------+------+-----+-------------------+-------------------+
| Field                 | Type         | Null | Key | Default           | Extra             |
+-----------------------+--------------+------+-----+-------------------+-------------------+
| vehicle_inspection_id | int          | YES  |     | NULL              |                   |
| service_id            | int          | YES  |     | NULL              |                   |
| staff_id              | int          | YES  |     | NULL              |                   |
| inspection_status     | varchar(200) | YES  |     | NULL              |                   |
| inspection_comment    | varchar(200) | YES  |     | NULL              |                   |
| createdTimestamp      | timestamp    | YES  |     | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
+-----------------------+--------------+------+-----+-------------------+-------------------+
```
### vehicle_details :
```MYSQL
> DESC vehicle_details;
+------------------+--------------+------+-----+-------------------+-------------------+
| Field            | Type         | Null | Key | Default           | Extra             |
+------------------+--------------+------+-----+-------------------+-------------------+
| vehicle_id       | int          | NO   | PRI | NULL              | auto_increment    |
| customer_id      | int          | YES  |     | NULL              |                   |
| company_name     | varchar(100) | YES  |     | NULL              |                   |
| model            | varchar(100) | YES  |     | NULL              |                   |
| chasis_no        | varchar(100) | YES  | MUL | NULL              |                   |
| engine_no        | varchar(100) | YES  |     | NULL              |                   |
| battery_no       | varchar(100) | YES  |     | NULL              |                   |
| rto_reg_no       | varchar(100) | YES  |     | NULL              |                   |
| vehicle_pic      | varchar(512) | YES  |     | NULL              |                   |
| createdTimestamp | timestamp    | YES  |     | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
+------------------+--------------+------+-----+-------------------+-------------------+
```
### vehicle_inspection :
```MYSQL
> DESC vehicle_inspection;
+-----------------------+---------------+------+-----+---------+----------------+
| Field                 | Type          | Null | Key | Default | Extra          |
+-----------------------+---------------+------+-----+---------+----------------+
| vehicle_inspection_id | int           | NO   | PRI | NULL    | auto_increment |
| dept_id               | int           | YES  |     | NULL    |                |
| vehicle_id            | int           | YES  |     | NULL    |                |
| cust_req              | varchar(1024) | YES  |     | NULL    |                |
| inspection_date       | date          | YES  |     | NULL    |                |
| milage_in             | int           | YES  |     | NULL    |                |
| milage_out            | int           | YES  |     | NULL    |                |
+-----------------------+---------------+------+-----+---------+----------------+
```
---
