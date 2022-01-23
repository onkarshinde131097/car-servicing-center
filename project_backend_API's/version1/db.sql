create database project;

use project;


CREATE TABLE vehicle_details
(
vehicle_id INT(100) primary key auto_increment,
customer_id integer,
service_id integer,
dept_id integer,
company_name varchar(100),
model varchar(100),
milage_in int(100),
milage_out int(100),
chasis_no varchar(512) unique,
engine_no varchar(512),
battery_no varchar(512),
rto_reg_no int(100),
inspection_date DATE,
vehicle_pic VARCHAR(512),
inspection_status VARCHAR(100),
inspection_comment varchar(1024)
);

CREATE TABLE customer_details
(
customer_id integer primary key auto_increment,
add_id integer,
worker_id integer ,
first_name varchar(100),
last_name varchar(100),
email varchar(100),
password varchar(1024),
mobile_no varchar(20),
undertaken_status boolean
);

CREATE TABLE admin_details
(
admin_id integer primary key auto_increment,
add_id integer,
worker_id integer,
dept_id integer,
profile_photo varchar(512),
first_name varchar(100),
last_name varchar(100),
email varchar(100),
password varchar(1024),
mobile_no varchar(20),
documents varchar(512),
FOREIGN KEY (add_id) REFERENCES address(add_id)
);

CREATE TABLE worker_details
(
worker_id integer primary key auto_increment,
add_id integer,
dept_id integer,
profile_photo varchar(512),
first_name varchar(100),
last_name varchar(100),
email varchar(100),
password varchar(1024),
mobile_no varchar(20),
documents varchar(512)
);

CREATE TABLE address
(
add_id integer primary key auto_increment,
admin_id integer,
worker_id integer,
customer_id integer,
country varchar(50),
state varchar(50),
district varchar(50),
city varchar(50),
area varchar(100),
postal_code int(10),
FOREIGN KEY (admin_id) REFERENCES admin_details(admin_id),
FOREIGN KEY (worker_id) REFERENCES worker_details(worker_id),
FOREIGN KEY (customer_id) REFERENCES customer_details(customer_id),
CONSTRAINT UC_Address UNIQUE (country, state, district, city, area, postal_code)
);

CREATE TABLE dept_details
(
dept_id integer primary key unique,
dept_name varchar(100)
);

CREATE TABLE service_details
(
service_id integer primary key auto_increment,
service_name varchar(512),
service_cost varchar(100)
);


