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
    - Work Details
        - Completed Work > pending > DONE

         - Pending Work > pending  >Not mentioned Any status is like pending
 
         - Delete Perticular Work > pending >DONE

         - Update Work Details > pending
```
- **Address Details :**
```Bash
    - Address Details
        - Address Details > pending >DONE
   
       - Update Address > completed > check
        - Check pickup Details Status > completed > check
        - Check drop Details Status > completed > check
```
- **Inquiry Details :**
```Bash
    - Inquiry List
        - Delete Inquiry > pending >DONE
        - Comment By Admin > pending >Not mentioned Admin Id or anything how to get Specific comment >DONE
```

- **Feedback & Rating and Complaints :**
```Bash
    - C => W Feedback and Ratings
       - Worker Efficiency > pending >DONE
       - Worker Comments and Customer Feedback > pending >DONE
    
    - Complaints of Customer
        - View Complaints > pending  > DONE
        - Comment on Complaints > pending >DONE
```
- **Payment Details :**
```Bash
    - Payment Status //Not mentioned any status 
        - Check Payment Status > pending
        - Approve Payment > pending
        - Request Payment > pending
```
---
### 2. Worker
---
- **Database ( MIS ) :**
```bash
    - Customer Details
        - Customer List  > pending
```

- **Customer feedbacks & Ratings ( MIS ) :**
```bash
    - customer feedback and rating > check
        - view feedbacks given by all customers  > completed > check
        - view ratings given by all customers > completed > check
```
---
### Customer
---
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
### Address :
```MYSQL
> show tables;
+----------------------------+
| Tables_in_project_version2 |
+----------------------------+
| address                    |
| administrator              |
| complaint_details          |
| customer_details           |
| dept_details               |
| feedback_details           |
| inquiry_details            |
| pick_up_details            |
| service_details            |
| servicing_job_details      |
| vehicle_details            |
| vehicle_inspection         |
+----------------------------+
12 rows in set (0.00 sec)
```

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
| status      | varchar(20)  | YES  |     | profile |                |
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
| rating           | varchar(10)  | YES  |     | NULL              |                   |
| staff_id         | int          | YES  | MUL | NULL              |                   |
| createdTimestamp | timestamp    | YES  |     | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
+------------------+--------------+------+-----+-------------------+-------------------+
```
---
