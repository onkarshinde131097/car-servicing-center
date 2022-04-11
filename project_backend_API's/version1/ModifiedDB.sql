create database dac_project_2022;

use dac_project_2022;

CREATE TABLE vehicle_details
(
    vehicle_id int(100) primary key auto_increment,
    customer_id int(10),
    company_name varchar(100),
    model varchar(100),
    chasis_no varchar(100) unique,
    engine_no varchar(100) unique,
    battery_no varchar(100),
    rto_reg_no varchar(100),
    vehicle_pic varchar(512) default 'no_image',
    createdTimestamp timestamp default CURRENT_TIMESTAMP
);

CREATE TABLE vehicle_inspection
(
    vehicle_inspection_id integer primary key auto_increment,
    vehicle_id integer,
    milage_in integer default 0,
    milage_out integer default 0,
    cust_req varchar(1024),
    final_work_status varchar(50) default 'pending',
    cust_reqTimestamp timestamp default CURRENT_TIMESTAMP
);

CREATE TABLE inspection_details
(
    inspection_details_id integer primary key auto_increment,
    vehicle_inspection_id integer,
    dept_id integer, 
    staff_id integer,
    dept_work_status varchar(50) default 'pending', 
    inspection_comment varchar(200) default 'wait for reply',
    vehicle_inspection_pic varchar(512) default 'no_image',
    createdTimestamp timestamp default CURRENT_TIMESTAMP
);

CREATE TABLE customer_details
(
    customer_id integer primary key auto_increment,
    first_name varchar(100),
    last_name varchar(100),
    email varchar(100) unique,
    password varchar(1024),
    mobile_no varchar(20),
    undertaken_status boolean default false,
    profile_photo varchar(512) default 'no_image',
    createdTimestamp timestamp default CURRENT_TIMESTAMP
);

CREATE TABLE administrator(
    staff_id integer primary key auto_increment,
    dept_id integer,
    profile_photo varchar(512) default 'no_image',
    first_name varchar(100),
    last_name varchar(100),
    email varchar(100) unique,
    password varchar(1024),
    mobile_no varchar(20),
    country varchar(50),
    state varchar(50),
    district varchar(50),
    city varchar(50),
    area varchar(100),
    house_no int(50),
    postal_code int(10),
    salary float(15,2),
    documents varchar(512) default 'no_documents',
    role varchar(50),
    createdTimestamp timestamp default CURRENT_TIMESTAMP
);

CREATE TABLE customer_address
(
    add_id integer primary key auto_increment,
    country varchar(50),
    state varchar(50),
    district varchar(50),
    city varchar(50),
    area varchar(100),
    house_no int(50),
    postal_code int(10),
    customer_id integer,
    status varchar(20) default 'profile',
    CONSTRAINT address_customer_unique UNIQUE (country, state, district, city, area, postal_code, house_no, customer_id,status),
    CONSTRAINT status_unique UNIQUE (customer_id,status), 
    foreign key (customer_id) references customer_details(customer_id)
);

CREATE TABLE dept_details
(
    dept_id integer primary key unique,
    dept_name varchar(100),
    createdTimestamp timestamp default CURRENT_TIMESTAMP
);

CREATE TABLE service_details
(
    service_id integer primary key auto_increment,
    service_name varchar(512) UNIQUE,
    service_description varchar(1024) default 'description',
    service_image varchar(512) default 'no-image',
    service_cost float(10,2)
);

CREATE TABLE pick_up_details
(
    vehicle_id integer,
    pick_up_add_id integer,
    drop_add_id integer,
    pick_up_status varchar(50) default 'pending',
    drop_status varchar(50) default 'pending',
    pick_up_date date, 
    createdOnTimestamp timestamp default CURRENT_TIMESTAMP
);

CREATE TABLE inquiry_details
(
    inquiry_id integer primary key auto_increment,
    customer_id integer,
    inquiry_data varchar(1024),
    organisational_comment varchar(1024) default 'wait for reply our experts will talk to you soon.. have a nice day!!', 
    createdTimestamp timestamp default CURRENT_TIMESTAMP,
);

CREATE TABLE feedback_details
(
    feedback_id integer primary key auto_increment,
    customer_id integer, 
    feedback_data varchar(512),
    rating int(5),
    dept_id integer,
    createdTimestamp timestamp default CURRENT_TIMESTAMP,
    foreign key (customer_id) references customer_details(customer_id),
    foreign key (dept_id) references dept_details(dept_id)
);

CREATE TABLE complaint_details
(
    complaint_id integer primary key auto_increment,
    customer_id integer, 
    complaint_data varchar(512),
    organizational_comment varchar(512) default 'Sorry for Any issue related to service, We are trying to improve our services, Our expert team check and give better service to you, have a nice day..!',
    dept_id integer, 
    createdTimestamp timestamp default CURRENT_TIMESTAMP,
    foreign key (customer_id) references customer_details(customer_id),
    foreign key (dept_id) references dept_details(dept_id)
);

CREATE TABLE payment_details
(
    invoice_no integer primary key auto_increment,
    vehicle_id integer,
    customer_id integer,
    vehicle_inspection_id integer,
    status varchar(20) default 'unpaid',
    foreign key (vehicle_id) references vehicle_details(vehicle_id),
    foreign key (customer_id) references customer_details(customer_id),
    foreign key (vehicle_inspection_id) references vehicle_inspection(vehicle_inspection_id)
);

CREATE TABLE servicing_job_details
(
    inspection_details_id integer,
    service_id integer,
    foreign key (inspection_details_id) references inspection_details(inspection_details_id),
    foreign key (service_id) references service_details(service_id)
);

CREATE TABLE vehicle_pictures
(
    vehicle_id integer,
    vehicle_pictures varchar(500) default 'image-1647127930116-609209151',
    foreign key (vehicle_id) references vehicle_details(vehicle_id)
);

CREATE view star_dept 
AS 
SELECT fd.dept_id AS Department_Id, 
dd.dept_name AS Department_Name,
AVG(fd.rating) AS Ratings, 
COUNT(fd.rating) AS VOTES, 
(AVG(fd.rating) * COUNT(fd.rating)) AS Score 
FROM 
feedback_details fd 
INNER JOIN dept_details dd 
ON fd.dept_id = dd.dept_id 
GROUP BY fd.dept_id 
ORDER BY Score DESC 
LIMIT 1;

SELECT * FROM star_dept;

-- ###################################################################################################################
-- ###################################################################################################################

-- vehicle_id = ( select vehicle_id from pick_up_details order by createdOnTimestamp limit 1)
-- | customer_id | customer_details | vehicle_details | service_id | service_name | service_cost |
