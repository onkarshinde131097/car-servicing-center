create database project;

use project;

CREATE TABLE vehicle_details
(
    vehicle_id INT(100) primary key auto_increment,
    customer_id integer,
    company_name varchar(100),
    model varchar(100),
    chasis_no varchar(100),
    engine_no varchar(100),
    battery_no varchar(100),
    rto_reg_no varchar(100),
    vehicle_pic VARCHAR(512),
    CONSTRAINT vehicle_unique UNIQUE(chasis_no, engine_no) --ADD COLUMN VEHICLE DOCUMENTS
);

CREATE TABLE vehicle_inspection
(
    vehicle_inspection_id integer primary key auto_increment,
    staff_id integer, -- add dept_id instead staff_id
    customer_id integer,
    vehicle_id integer,
    inspection_date date,
    milage_in integer,
    milage_out integer,
    inspection_status varchar(200), -- pull out and add in service table
    inspection_comment varchar(200) -- pull out and add in service table
);

CREATE TABLE Servicing_Job_Details
(
    vehicle_inspection_id integer,
    service_id integer,
    service_cost float(10,2)
);

CREATE TABLE customer_details
(
    customer_id integer primary key auto_increment,
    add_id integer,
    first_name varchar(100),
    last_name varchar(100),
    email varchar(100),
    password varchar(1024),
    mobile_no varchar(20),
    undertaken_status boolean -- ADD COLUMN PROFILE PICTURE
);

CREATE TABLE administrator(
    staff_id integer primary key auto_increment,
    add_id integer,
    dept_id integer,
    profile_photo varchar(512),
    first_name varchar(100),
    last_name varchar(100),
    email varchar(100),
    password varchar(1024),
    mobile_no varchar(20),
    documents varchar(512),
    role varchar(50)
);

CREATE TABLE address
(
    add_id integer primary key auto_increment,
    country varchar(50),
    state varchar(50),
    district varchar(50),
    city varchar(50),
    area varchar(100),
    house_no  int(10),
    postal_code int(10),
    customer_id integer,
    staff_id integer,
    CONSTRAINT address_unique UNIQUE (country, state, district, city, area, postal_code)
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
    service_cost float(10,2)
);

CREATE TABLE pick_up_details
(
    vehicle_id integer,
    pick_up_add_id integer,
    drop_add_id integer
);

