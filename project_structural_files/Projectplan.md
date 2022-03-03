# Project Name : "Vehicle Service Center"
```bash
Technology : NodeJs (Javascript Engine), 
             ExpressJs (FrameWork : Backend), 
             ReactJs (UI Framework : FrontEnd), 
             MySQL (Database technology);
```

## Actors
---
### Admin
---
- **Database ( MIS ) :**
```Bash
    - Authentication
        - Sign-In Admin > completed
        - Sign-Up Admin > completed

    - Admin Details
        - Update Details > completed
        - Delete Details > completed
    
    - Customer List 
        - View All Customers > completed
        - View Perticular Customer > completed
        - Delete Customer > completed
        - Block Customer -- undefined

    - Worker List
        - View All Workers > completed
        - View Perticular Worker > completed
        - Add Worker > completed
        - Delete Worker > completed
        - Update Salary of Worker > completed

    - Work Details
        - Completed Work > pending
        - Pending Work > pending
        - Delete Perticular Work > pending
        - Update Work Details > pending

    - Logout
```
- **Address Details :**
```Bash
    - Address Details
        - Address Details > pending
        - Update Address > completed
        - Check pickup Details Status > completed
        - Check drop Details Status > completed
```
- **Inquiry Details :**
```Bash
    - Inquiry List
        - Delete Inquiry > pending
        - Comment By Admin > pending
```
- **Inspection Details :**
```Bash
    - Inspection Status
        - Check Inspection Status Of Perticular > completed
        - Check Inspection Status Of All > completed
        - Change Status Of Work > undefined
```
- **Vehicle Mapping Details :**
```Bash
    - Vehicle and Dept Mapping
        - Update Dept Id in Vehicle Inspection > completed
        - status view for pickup and drop > completed
```
- **Feedback & Rating and Complaints :**
```Bash
    - C => W Feedback and Ratings
       - Worker Efficiency > pending
       - Worker Comments and Customer Feedback > pending
    
    - Complaints of Customer
        - View Complaints > pending
        - Comment on Complaints > pending
```
- **Payment Details :**
```Bash
    - Payment Status
        - Check Payment Status > pending
        - Approve Payment > pending
        - Request Payment > pending
```
---
### 2. Worker
---
- **Database ( MIS ) :**
```bash
    - Authentication
        - Sign-In Worker > completed
        - Sign-Up Worker > completed
    
    - Worker Details
        - Update Details > completed
        - Delete Details > completed

    - Customer Details
        - Customer List  > pending
```
- **Work Details ( MIS ) :**
```bash
    - Work Details
        - View Dept Assigned Work Details > completed
```
- **vehicle Mapping Details ( MIS ) :**
```bash
    - Vehicle Details
        - View Perticular Vehicle > completed
        - View Dept Assigned Vehicle > completed
    
    - Vehicle Inspection
        - Update Inspection Date, Milage in & Out > completed
        - Update Inspection status, Inspection comment > completed

    - vehicle Pick-up
        - Update Pick-Up status > completed
        - Update drop status > completed
```
- **Customer feedbacks & Ratings ( MIS ) :**
```bash
    - customer feedback and rating
        - view feedbacks given by all customers  > completed
        - view ratings given by all customers > completed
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
        - Update Vehicle Details > pending > mansi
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
        - Add profile Address > completed
        - Add Pickup Address > completed
        - Add Drop Address > completed
        - Update Profile Address > completed
        - Update Pickup Address > completed
        - Update Drop Address > completed
```
---
## DataBase Tables ( MYSQL ) :
---
### Signs :
* **'*'** for  tables
* **'#'** for views
### Address :
```MYSQL
> show tables;
+---------------------------+
| Tables_in_project_v2      |
+---------------------------+
| administrator          *  |
| complaint_details      *  |
| customer_address       *  |
| customer_details       *  |
| dept_details           *  |
| feedback_details       *  |
| inquiry_details        *  |
| payment_details        *  |
| pick_up_details        *  |
| service_details        *  |
| servicing_job_details  *  |
| star_dept              #  |
| vehicle_details        *  |
| vehicle_inspection     *  |
+---------------------------+
14 rows in set (0.07 sec)
```

### Address :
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
### administrator :
```
> DESC administrator;
+------------------+---------------+------+-----+-------------------+-------------------+
| Field            | Type          | Null | Key | Default           | Extra             |
+------------------+---------------+------+-----+-------------------+-------------------+
| staff_id         | int           | NO   | PRI | NULL              | auto_increment    |
| dept_id          | int           | YES  |     | NULL              |                   |
| profile_photo    | varchar(512)  | YES  |     | NULL              |                   |
| first_name       | varchar(100)  | YES  |     | NULL              |                   |
| last_name        | varchar(100)  | YES  |     | NULL              |                   |
| email            | varchar(100)  | YES  |     | NULL              |                   |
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
| documents        | varchar(512)  | YES  |     | NULL              |                   |
| role             | varchar(50)   | YES  |     | NULL              |                   |
| createdTimestamp | timestamp     | YES  |     | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
+------------------+---------------+------+-----+-------------------+-------------------+
19 rows in set (0.01 sec)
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
10 rows in set (0.01 sec)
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
3 rows in set (0.01 sec)
```
### inquiry_details :
```MYSQL
> DESC inquiry_details;
+------------------------+---------------+------+-----+-------------------+-------------------+
| Field                  | Type          | Null | Key | Default           | Extra             |
+------------------------+---------------+------+-----+-------------------+-------------------+
| inquiry_id             | int           | NO   | PRI | NULL              | auto_increment    |
| customer_id            | int           | YES  |     | NULL              |                   |
| first_name             | varchar(50)   | YES  |     | NULL              |                   |
| last_name              | varchar(50)   | YES  |     | NULL              |                   |
| inquiry_data           | varchar(1024) | YES  |     | NULL              |                   |
| organisational_comment | varchar(1024) | YES  |     | NULL              |                   |
| createdTimestamp       | timestamp     | YES  |     | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
+------------------------+---------------+------+-----+-------------------+-------------------+
7 rows in set (0.00 sec)
```
### pick_up_details :
```MYSQL
> DESC pick_up_details;
+--------------------+-------------+------+-----+-------------------+-------------------+
| Field              | Type        | Null | Key | Default           | Extra             |
+--------------------+-------------+------+-----+-------------------+-------------------+
| vehicle_id         | int         | YES  |     | NULL              |                   |
| pick_up_add_id     | int         | YES  |     | NULL              |                   |
| drop_add_id        | int         | YES  |     | NULL              |                   |
| pick_up_status     | varchar(50) | YES  |     | NULL              |                   |
| drop_status        | varchar(50) | YES  |     | NULL              |                   |
| pick_up_date       | date        | YES  |     | NULL              |                   |
| createdOnTimestamp | timestamp   | YES  |     | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
+--------------------+-------------+------+-----+-------------------+-------------------+
7 rows in set (0.01 sec)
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
3 rows in set (0.01 sec)
```
### servicing_job_details :
```MYSQL
> DESC servicing_job_details;
+-----------------------+--------------+------+-----+-------------------+-------------------+
| Field                 | Type         | Null | Key | Default           | Extra             |
+-----------------------+--------------+------+-----+-------------------+-------------------+
| vehicle_inspection_id | int          | YES  |     | NULL              |                   |
| service_id            | int          | YES  |     | NULL              |                   |
| dept_id               | int          | YES  |     | NULL              |                   |
| staff_id              | int          | YES  |     | NULL              |                   |
| inspection_status     | varchar(200) | YES  |     | NULL              |                   |
| inspection_comment    | varchar(200) | YES  |     | NULL              |                   |
| createdTimestamp      | timestamp    | YES  |     | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
+-----------------------+--------------+------+-----+-------------------+-------------------+
7 rows in set (0.01 sec)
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
| chasis_no        | varchar(100) | YES  | UNI | NULL              |                   |
| engine_no        | varchar(100) | YES  | UNI | NULL              |                   |
| battery_no       | varchar(100) | YES  |     | NULL              |                   |
| rto_reg_no       | varchar(100) | YES  |     | NULL              |                   |
| vehicle_pic      | varchar(512) | YES  |     | NULL              |                   |
| createdTimestamp | timestamp    | YES  |     | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
+------------------+--------------+------+-----+-------------------+-------------------+
10 rows in set (0.01 sec)
```
### vehicle_inspection :
```MYSQL
> DESC vehicle_inspection;
+-----------------------+---------------+------+-----+-------------------+-------------------+
| Field                 | Type          | Null | Key | Default           | Extra             |
+-----------------------+---------------+------+-----+-------------------+-------------------+
| vehicle_inspection_id | int           | NO   | PRI | NULL              | auto_increment    |
| vehicle_id            | int           | YES  |     | NULL              |                   |
| milage_in             | int           | YES  |     | NULL              |                   |
| milage_out            | int           | YES  |     | NULL              |                   |
| cust_req              | varchar(1024) | YES  |     | NULL              |                   |
| cust_reqTimestamp     | timestamp     | YES  |     | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
+-----------------------+---------------+------+-----+-------------------+-------------------+
6 rows in set (0.01 sec)
```
### complaint_details :
```MYSQL
> DESC complaint_details;
+------------------+--------------+------+-----+-------------------+-------------------+
| Field            | Type         | Null | Key | Default           | Extra             |
+------------------+--------------+------+-----+-------------------+-------------------+
| complaint_id     | int          | NO   | PRI | NULL              | auto_increment    |
| customer_id      | int          | YES  | MUL | NULL              |                   |
| first_name       | varchar(50)  | YES  |     | NULL              |                   |
| last_name        | varchar(50)  | YES  |     | NULL              |                   |
| complaint_data   | varchar(512) | YES  |     | NULL              |                   |
| organizational   | varchar(512) | YES  |     | NULL              |                   |
| staff_id         | int          | YES  | MUL | NULL              |                   |
| createdTimestamp | timestamp    | YES  |     | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
+------------------+--------------+------+-----+-------------------+-------------------+
8 rows in set (0.01 sec)
```
### feedback_details :
```MYSQL
> DESC feedback_details;
+------------------+--------------+------+-----+-------------------+-------------------+
| Field            | Type         | Null | Key | Default           | Extra             |
+------------------+--------------+------+-----+-------------------+-------------------+
| feedback_id      | int          | NO   | PRI | NULL              | auto_increment    |
| customer_id      | int          | YES  | MUL | NULL              |                   |
| first_name       | varchar(50)  | YES  |     | NULL              |                   |
| last_name        | varchar(50)  | YES  |     | NULL              |                   |
| feedback_data    | varchar(512) | YES  |     | NULL              |                   |
| rating           | int          | YES  |     | NULL              |                   |
| dept_id          | int          | YES  | MUL | NULL              |                   |
| createdTimestamp | timestamp    | YES  |     | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
+------------------+--------------+------+-----+-------------------+-------------------+
8 rows in set (0.01 sec)
```
### feedback_details :
```MYSQL
> DESC payment_details;
+-------------+------+------+-----+---------+----------------+
| Field       | Type | Null | Key | Default | Extra          |
+-------------+------+------+-----+---------+----------------+
| invoice_no  | int  | NO   | PRI | NULL    | auto_increment |
| vehicle_id  | int  | YES  |     | NULL    |                |
| customer_id | int  | YES  |     | NULL    |                |
+-------------+------+------+-----+---------+----------------+
3 rows in set (0.01 sec)
```
### feedback_details :
```MYSQL
> DESC star_dept;  ( VIEW )
+-------------+---------------+------+-----+---------+-------+
| Field       | Type          | Null | Key | Default | Extra |
+-------------+---------------+------+-----+---------+-------+
| department  | int           | YES  |     | NULL    |       |
| performance | decimal(14,4) | YES  |     | NULL    |       |
| votes       | bigint        | NO   |     | 0       |       |
| score       | decimal(34,4) | YES  |     | NULL    |       |
+-------------+---------------+------+-----+---------+-------+
4 rows in set (0.01 sec)
```
---
