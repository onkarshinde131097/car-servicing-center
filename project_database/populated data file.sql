USE DATABASE project_v2;

SHOW TABLES;

SELECT * FROM customer_address ORDER BY add_id;
SELECT * FROM administrator;
SELECT * FROM customer_details;
SELECT * FROM dept_details;
SELECT * FROM service_details;
SELECT * FROM vehicle_details;
SELECT * FROM vehicle_inspection;
SELECT * FROM inspection_details;
SELECT * FROM complaint_details;
SELECT * FROM inquiry_details;
SELECT * FROM pick_up_details ORDER BY vehicle_id;
SELECT * FROM Servicing_Job_Details ORDER BY inspection_details_id;
SELECT * FROM feedback_details;
SELECT * FROM star_dept;

SELECT * FROM payment_details;

DESC customer_address;
DESC administrator;
DESC customer_details;
DESC dept_details;
DESC service_details;
DESC vehicle_details;
DESC vehicle_inspection;
DESC inspection_details;
DESC complaint_details;
DESC inquiry_details;
DESC pick_up_details;
DESC Servicing_Job_Details;
DESC feedback_details;
DESC star_dept;
DESC payment_details;

-- *************** customer_address  Table ****************** done 

INSERT INTO customer_address  VALUES(default,"India","Maharashtra","Sangli","Sangli","Kalanagar, Bypass Road",301,416416,1,default);
INSERT INTO customer_address  VALUES(default,"India","Maharashtra","Sangli","Sangli","Kalanagar, Bypass Road",301,416416,1,"pick_up");
INSERT INTO customer_address  VALUES(default,"India","Maharashtra","Sangli","Sangli","Kalanagar, Bypass Road",301,416416,1,"drop");

INSERT INTO customer_address  VALUES(default,"India","Maharashtra","Aurangabad","Nagar","Kalanagar, ABC road, Nagar",32,410411,2,default);
INSERT INTO customer_address  VALUES(default,"India","Maharashtra","Aurangabad","Nagar","Kalanagar, ABC road, Nagar",32,410411,2,"pick_up");
INSERT INTO customer_address  VALUES(default,"India","Maharashtra","Aurangabad","Nagar","Kalanagar, ABC road, Nagar",32,410411,2,"drop");

INSERT INTO customer_address  VALUES(default,"India","Maharashtra","Sangli","Mhaisal","Mhaisal-Vijapur road",74,416415,3,default);
INSERT INTO customer_address  VALUES(default,"India","Maharashtra","Sangli","Mhaisal","Mhaisal-Vijapur road",74,416415,3,"pick_up");
INSERT INTO customer_address  VALUES(default,"India","Maharashtra","Sangli","Mhaisal","Mhaisal-Vijapur road",74,416415,3,"drop");

INSERT INTO customer_address  VALUES(default,"India","Maharashtra","Kolhapur","Jaysingpur","Khwaja Basti, Kolhapur Road, Kolhapur",420,411411,4,default);
INSERT INTO customer_address  VALUES(default,"India","Maharashtra","Kolhapur","Jaysingpur","Khwaja Basti, Kolhapur Road, Kolhapur",420,411411,4,"pick_up");
INSERT INTO customer_address  VALUES(default,"India","Maharashtra","Kolhapur","Jaysingpur","Khwaja Basti, Kolhapur Road, Kolhapur",420,411411,4,"drop");

INSERT INTO customer_address  VALUES(default,"India","Maharashtra","Kolhapur","Hatkanangale","Old Police Station, Kolhapur Road, Kolhapur",007,411409,5,default);
INSERT INTO customer_address  VALUES(default,"India","Maharashtra","Kolhapur","Hatkanangale","Old Police Station, Kolhapur Road, Kolhapur",007,411409,5,"pick_up");
INSERT INTO customer_address  VALUES(default,"India","Maharashtra","Kolhapur","Hatkanangale","Old Police Station, Kolhapur Road, Kolhapur",007,411409,5,"drop");

INSERT INTO customer_address  VALUES(default,"India","Karnatak","Vijapur","Aalmatti","S. P. Patil School,Vikas Nagar, Vijapur",104,425410,6,default);
INSERT INTO customer_address  VALUES(default,"India","Karnatak","Vijapur","Aalmatti","S. P. Patil School,Vikas Nagar, Vijapur",104,425410,6,"pick_up");
INSERT INTO customer_address  VALUES(default,"India","Karnatak","Vijapur","Aalmatti","S. P. Patil School,Vikas Nagar, Vijapur",104,425410,6,"drop");

INSERT INTO customer_address  VALUES(default,"India","Maharashtra","Karad","karad","Sunbeam College road, Karad",107,411411,7,default);
INSERT INTO customer_address  VALUES(default,"India","Maharashtra","Karad","karad","Sunbeam College road, Karad",107,411411,7,"pick_up");
INSERT INTO customer_address  VALUES(default,"India","Maharashtra","Karad","karad","Sunbeam College road, Karad",107,411411,7,"drop");

INSERT INTO customer_address  VALUES(default,"India","Maharashtra","Kolhapur","Kagal","Karnatak-Kolhapur Border, NH-4 Highway, Kolhapur",401,411407,8,default);
INSERT INTO customer_address  VALUES(default,"India","Maharashtra","Kolhapur","Kagal","Karnatak-Kolhapur Border, NH-4 Highway, Kolhapur",401,411407,8,"pick_up");
INSERT INTO customer_address  VALUES(default,"India","Maharashtra","Kolhapur","Kagal","Karnatak-Kolhapur Border, NH-4 Highway, Kolhapur",401,411407,8,"drop");

INSERT INTO customer_address  VALUES(default,"India","Maharashtra","Sangli","Islampur","peth Naka, Peth-kolhapur Road, Kolhapur",100,411416,9,default);
INSERT INTO customer_address  VALUES(default,"India","Maharashtra","Sangli","Islampur","peth Naka, Peth-kolhapur Road, Kolhapur",100,411416,9,"pick_up");
INSERT INTO customer_address  VALUES(default,"India","Maharashtra","Sangli","Islampr","peth Naka, Peth-kolhapur Road, Kolhapur",100,411416,9,"drop");

INSERT INTO customer_address  VALUES(default,"India","Maharashtra","ratnagiri","ratnagiri","Campus area, kokani chauk, ratnagiri",242,400413,10,default);
INSERT INTO customer_address  VALUES(default,"India","Maharashtra","ratnagiri","ratnagiri","Campus area, kokani chauk, ratnagiri",242,400413,10,"pick_up");
INSERT INTO customer_address  VALUES(default,"India","Maharashtra","ratnagiri","ratnagiri","Campus area, kokani chauk, ratnagiri",242,400413,10,"drop");

SELECT * FROM customer_address ORDER BY add_id;

INSERT INTO customer_address  VALUES(default,"India","goa","goa","panaji","old town church, st. peters, Panaji",408,414013,3,default,default);
INSERT INTO customer_address  VALUES(default,"India","goa","goa","vasco","near SBI bank, backside of vasco police station, Vasco",109,414018,4,default,default);
INSERT INTO customer_address  VALUES(default,"India","Maharashtra","Mumbai","Navi Mumbai","Chatrapati Shivaji Maharaj chauk, Mumbai",002,400407,5,default,default);
INSERT INTO customer_address  VALUES(default,"India","Maharashtra","Kolhapur","Shiye","Shiye fata, Shiye MIDC, Phaltan",1001,411402,6,default,default);
INSERT INTO customer_address  VALUES(default,"India","Maharashtra","Karad","Karad","Near Hyundai Showroom, Gandhi chauk, Karad",1102,417413,8,default,default);
INSERT INTO customer_address  VALUES(default,"India","Maharashtra","Satara","Satara","Army Campus area, Bapuji Salunkhe chauk, Lane No. 09, Satara",502,412410,9,default,default);
INSERT INTO customer_address  VALUES(default,"India","Maharashtra","Vashi","Vashi","Arnold Mall, PNG chauk, Vashi",546,407413,10,default,default);
INSERT INTO customer_address  VALUES(default,"India","Maharashtra","Satara","Phaltan","Army Campus area, Gandhi chauk, Phaltan",841,408413,7,default,default);
INSERT INTO customer_address  VALUES(default,"India","Maharashtra","Satara","Phaltan","Army Campus area, Gandhi chauk, Phaltan",0023,408413,7,default,default);
INSERT INTO customer_address  VALUES(default,"India","Maharashtra","Satara","Phaltan","Army Campus area, Gandhi chauk, Phaltan",1478,408413,7,default,default);

SELECT * FROM customer_address ORDER BY add_id;

-- ******************* Administrator **************************** done

INSERT INTO administrator VALUES(default,70,default,"Onkar","Shinde","onkar@gmail.com","098f6bcd4621d373cade4e832627b4f6","9579493957","India","goa","goa","panaji","old town church, st. peters, Panaji",408,414013,150000,default,"Admin",default);
INSERT INTO administrator VALUES(default,10,default,"Swaraj","Sanglikar","swaraj@gmail.com","098f6bcd4621d373cade4e832627b4f6","9875554542","India","Maharashtra","Sangli","Jat","Chandani Chauk, Yallamma devi sthanak, Jat",7,416427,20780,default,"Worker",default);
INSERT INTO administrator VALUES(default,20,default,"Karan","Mohitakar","karan@gmail.com","098f6bcd4621d373cade4e832627b4f6","9498551214","India","goa","goa","vasco","near SBI bank, backside of vasco police station, Vasco",109,414018,32000,default,"Worker",default);
INSERT INTO administrator VALUES(default,30,default,"Nilesh","Pansare","nilesh@gmail.com","098f6bcd4621d373cade4e832627b4f6","9794215234","India","Maharashtra","Mumbai","Navi Mumbai","Chatrapati Shivaji Maharaj chauk, Mumbai",002,400407,37800,default,"Worker",default);
INSERT INTO administrator VALUES(default,40,default,"Manasi","Patil","manasi@gmail.com","098f6bcd4621d373cade4e832627b4f6","9966221455","India","Maharashtra","Kolhapur","Shiye","Shiye fata, Shiye MIDC, Phaltan",1001,411402,34980,default,"Worker",default);
INSERT INTO administrator VALUES(default,50,default,"Swara","Shinde","swara@gmail.com","098f6bcd4621d373cade4e832627b4f6","7845754542","India","Maharashtra","Karad","Karad","Near Hyundai Showroom, Gandhi chauk, Karad",1102,417413,45000,default,"Worker",default);
INSERT INTO administrator VALUES(default,60,default,"swapnil","Bandolkar","swapnil@gmail.com","098f6bcd4621d373cade4e832627b4f6","7847555454","India","Karnataka","Appachiwadi","Appachiwadi","Sangram Talkies, Anna road, Appachiwadi",156,419141,20540,default,"Worker",default);

INSERT INTO administrator VALUES(default,10,default,"Satish","Mali","satish@gmail.com","098f6bcd4621d373cade4e832627b4f6","7841451554","India","Maharashtra","Satara","Satara","Army Campus area, Bapuji Salunkhe chauk, Lane No. 09, Satara",502,412410,70400,default,"Worker",default);
INSERT INTO administrator VALUES(default,20,default,"hetal","Kulkarni","hetal@gmail.com","098f6bcd4621d373cade4e832627b4f6","9575754542","India","Maharashtra","Vashi","Vashi","Arnold Mall, PNG chauk, Vashi",546,407413,14500,default,"Worker",default);
INSERT INTO administrator VALUES(default,30,default,"Sandeep","Mahajan","sandeep@gmail.com","098f6bcd4621d373cade4e832627b4f6","9532875452","India","Maharashtra","Satara","Phaltan","Army Campus area, Gandhi chauk, Phaltan",841,400003,25460,default,"Worker",default);
INSERT INTO administrator VALUES(default,40,default,"Mandar","sanglikar","mandar@gmail.com","098f6bcd4621d373cade4e832627b4f6","9715845454","India","Maharashtra","Satara","Phaltan","Ch. Shivaji Maharaj chauk, Satara",0023,400403,34800,default,"Worker",default);
INSERT INTO administrator VALUES(default,50,default,"Manisha","Bhosale","manisha@gmail.com","098f6bcd4621d373cade4e832627b4f6","7844554542","India","Maharashtra","Satara","dhumal","Civil hospital road, Vrundavan Garden, dhumal",1478,400141,20540,default,"Worker",default);
INSERT INTO administrator VALUES(default,60,default,"Manisha","Bhosale","manisha@gmail.com","098f6bcd4621d373cade4e832627b4f6","7844554542","India","Karnataka","Tamadlage","Tamadlage","Aryan hospital road, Rajani Garden,Tamadlage",14,419051,20670,default,"Worker",default);

SELECT * FROM administrator;

-- ******************* Customer_details **************************** done

INSERT INTO customer_details VALUES(default,"Mangesh","Mohite","mangesh@gmail.com","098f6bcd4621d373cade4e832627b4f6","9456485958",default,default,default);
INSERT INTO customer_details VALUES(default,"Mahesh","kale","mahesh@gmail.com","098f6bcd4621d373cade4e832627b4f6","9325455958",default,default,default);
INSERT INTO customer_details VALUES(default,"Sangram","Mane","sangram@gmail.com","098f6bcd4621d373cade4e832627b4f6","9333564859",default,default,default);
INSERT INTO customer_details VALUES(default,"Sakshi","Sangame","sakshi@gmail.com","098f6bcd4621d373cade4e832627b4f6","7384885958",default,default,default);
INSERT INTO customer_details VALUES(default,"Narayan","Suryavanshi","narayan@gmail.com","098f6bcd4621d373cade4e832627b4f6","9451458599",default,default,default);
INSERT INTO customer_details VALUES(default,"Maldiv","Kukade","maldiv@gmail.com","098f6bcd4621d373cade4e832627b4f6","9358568558",default,default,default);
INSERT INTO customer_details VALUES(default,"Narendra","Sonawane","narendra@gmail.com","098f6bcd4621d373cade4e832627b4f6","7200500266",default,default,default);
INSERT INTO customer_details VALUES(default,"Vyanktesh","Donage","vyanktesh@gmail.com","098f6bcd4621d373cade4e832627b4f6","9456425958",default,default,default);
INSERT INTO customer_details VALUES(default,"Lata","Bhosale","lata@gmail.com","098f6bcd4621d373cade4e832627b4f6","9578484800",default,default,default);
INSERT INTO customer_details VALUES(default,"Shivraj","Mangale","Shivraj@gmail.com","098f6bcd4621d373cade4e832627b4f6","9545303872",default,default,default);

SELECT * FROM customer_details;

-- ******************* Dept_details **************************** done

INSERT INTO dept_details VALUES(10,"Car Pick-up",default);
INSERT INTO dept_details VALUES(20,"General Services",default);
INSERT INTO dept_details VALUES(30,"CarBody Cutting and Designing",default);
INSERT INTO dept_details VALUES(40,"Denting and Painting",default);
INSERT INTO dept_details VALUES(50,"Washing",default);
INSERT INTO dept_details VALUES(60,"Re-Furbishing",default);
INSERT INTO dept_details VALUES(70,"Customer_Care",default);


SELECT * FROM dept_details;
 
-- ******************* service_details **************************** done

INSERT INTO service_details VALUES(default,"Engine Oil",250);
INSERT INTO service_details VALUES(default,"Oil Filter",300);
INSERT INTO service_details VALUES(default,"Air Filter",200);
INSERT INTO service_details VALUES(default,"Fuel Filter",450);
INSERT INTO service_details VALUES(default,"Cabin or A/c Filter",180);
INSERT INTO service_details VALUES(default,"Spark Plug",195);
INSERT INTO service_details VALUES(default,"Brake Fluids",730);
INSERT INTO service_details VALUES(default,"Clutch Fluids",550);
INSERT INTO service_details VALUES(default,"Break Liners",270);
INSERT INTO service_details VALUES(default,"Brake Drums",1750);
INSERT INTO service_details VALUES(default,"Coolent Hoses",1350);
INSERT INTO service_details VALUES(default,"Charging System checkup",260);
INSERT INTO service_details VALUES(default,"Battery",15500);
INSERT INTO service_details VALUES(default,"Power Steering Fluid",1135);
INSERT INTO service_details VALUES(default,"Master Cylinder",12250);
INSERT INTO service_details VALUES(default,"Lubricants and other Components(Set)",1250);
INSERT INTO service_details VALUES(default,"Timing Belt",1280);
INSERT INTO service_details VALUES(default,"Timing Chain",4750);
INSERT INTO service_details VALUES(default,"Tyre(MICHLIN Brands)",8750);
INSERT INTO service_details VALUES(default,"Light Lamps",12500);
INSERT INTO service_details VALUES(default,"Wipers",1475);
INSERT INTO service_details VALUES(default,"Clutch Set",17250);
INSERT INTO service_details VALUES(default,"GearBox Set",55040);
INSERT INTO service_details VALUES(default,"PUC Check-ups",400);

SELECT * FROM service_details;

-- ******************* Vehicle_details **************************** done

INSERT INTO vehicle_details VALUES(default,1,"HONDA","CITY","ADHKASG142565GH58D14","14515GDETFST","146835465354ASD","MH-14-EC-6226",default,default);
INSERT INTO vehicle_details VALUES(default,2,"HONDA","AMAZE","ADSHASD165463DSFG546","3513645SAD45","1463546SAD63468","MH-10-EB-1478",default,default);
INSERT INTO vehicle_details VALUES(default,3,"JEEP","UNIVERSE","AAASDJHASD366ASD54","1ASD368543ASD","1ASDF86343SAD","MH-AZ-09-1110",default,default);
INSERT INTO vehicle_details VALUES(default,4,"JEEP","THAR","ADHKASG142565GHAS43","14515GAS3D45TFST","146835543543354ASD","MH-WE-01-2525",default,default);
INSERT INTO vehicle_details VALUES(default,5,"MG","HECTOR","ADHKAASD43AS5D558D14","145ASD343AAS35D","1468ASD5554ASDD","MH-VC-04-1234",default,default);
INSERT INTO vehicle_details VALUES(default,6,"MG","CARNIVAL","ADSADF5475SDF65","145SADF3543SDF","1468354SDF574S5DD","MH-JG-05-0505",default,default);
INSERT INTO vehicle_details VALUES(default,7,"MARUTI-SUZUKI","800","ADHKSDF354SDF3514","14SADF4ASDF34","1468SDF434534SD","MH-AB-04-0111",default,default);
INSERT INTO vehicle_details VALUES(default,8,"MARUTI-SUZUKI","SX4","ADHKAASDF65433GFH58D14","14ASDF53FDAS35F4","14683ASD44D354ASD","MH-SD-03-1475",default,default);
INSERT INTO vehicle_details VALUES(default,9,"HYUNDAI","CRETA","ADHKAASD24FDS2F14","145ASDF5A45DSFST","14683563S4D5FSD","MH-AA-11-6666",default,default);
INSERT INTO vehicle_details VALUES(default,10,"TOYOTA","PAJERO","ADHKASG1SD345FAS3D336","145SDF4SDSSDFT","1SDSA3SD35F4ASD","MH-AA-11-007",default,default);

SELECT * FROM vehicle_details;

-- ******************* Vehicle_inspection **************************** done

INSERT INTO vehicle_inspection VALUES(default,1,54400,54421,"Due to last day incident, Fork lamps and some of front vehicle part is damaged too",'completed','2018/01/01');

INSERT INTO vehicle_inspection VALUES(default,2,18947,18961,"Vehicle creates some noise and also having problem with carburator, Request you please check if we can improve milage?",'completed','2019/05/15');

INSERT INTO vehicle_inspection VALUES(default,3,45040,45057,"SIr, please check the outer shape and give me some modification designs",'completed','2020/08/31');

INSERT INTO vehicle_inspection VALUES(default,4,278490,278499,"full vehicle inspection",'completed','2020/07/16');

INSERT INTO vehicle_inspection VALUES(default,5,247819,247829,"I claim insurence And Want to change gearBox and clutch set, Please note give me estimation of all cost",'completed','2019/12/21');

INSERT INTO vehicle_inspection VALUES(default,6,748499,748512,"I have one old ford model - T, I want furbish my car and want some new shine interface for my car, Also do some inspection because As i mentioned it was legacy car, Just tell me which services required how much cost it is?",'completed','2018/08/14');

INSERT INTO vehicle_inspection VALUES(default,7,141745,141765,"My new car requires some routine check up I want my car back as soon as possible, I have new wheels my car related to this I required your service...",default,default);

INSERT INTO vehicle_inspection VALUES(default,8,231451,231465,"Engine Alteration wanted for my sport car, Plaese send me mail on onkar@gmail.com dont forget to attach some pictures of your previous work and estimational invoice..",default,'2018/01/01');

INSERT INTO vehicle_inspection VALUES(default,9,101239,101245,"Denting and painting..",default,default);

INSERT INTO vehicle_inspection VALUES(default,10,12001,12012,"Bonnet touch up",default,default);

INSERT INTO vehicle_inspection VALUES(default,11,9004,9025,"Car Wheels and other engine components",default,default);

INSERT INTO vehicle_inspection VALUES(default,12,74515,74578,"Supreme touch-up",'completed','2021/12/09');

INSERT INTO vehicle_inspection VALUES(default,13,14758,14783,"Advanced Colour Techniques",default,default);

SELECT * FROM vehicle_inspection;


-- ******************* inspection_details **************************** done

INSERT INTO inspection_details VALUES(default,10,60,7,"completed","Refurbishing takes time a lot cause rust is so deep in panel and other connecting areas",default,default);
INSERT INTO inspection_details VALUES(default,10,10,2,"completed","Your car is in good hands, Dont worry servicing is started with oil change and part cleaning",default,default);
INSERT INTO inspection_details VALUES(default,10,50,6,"completed","All work is done now, and care is in Last stage of servicing",default,default);
INSERT INTO inspection_details VALUES(default,10,20,3,"pending","2 dents found and again paint will increase expense",default,default);
INSERT INTO inspection_details VALUES(default,10,40,5,"pending","Denting requires and some parts are in rust condition we have to polish and paint them to prevent from rust",default,default);
INSERT INTO inspection_details VALUES(default,10,30,4,"pending","You dont believe, Car looks awesome and You will get it after 2 days more work, we are just work on touch Finishing",default,default);

INSERT INTO inspection_details VALUES(default,9,20,9,"completed","Your car is in good hands, Dont worry servicing is started with oil change and part cleaning",default,default);
INSERT INTO inspection_details VALUES(default,9,40,11,"completed","Denting requires and some parts are in rust condition we have to polish and paint them to prevent from rust",default,default);
INSERT INTO inspection_details VALUES(default,9,30,10,"completed","Transfer to the washing department",default,default);
INSERT INTO inspection_details VALUES(default,9,10,8,"pending","All work is done now, and care is in Last stage of servicing",default,default);
INSERT INTO inspection_details VALUES(default,9,60,13,"pending","Refurbishing takes time a lot cause rust is so deep in panel and other connecting areas",default,default);

INSERT INTO inspection_details VALUES(default,8,30,4,"completed","You dont believe, Car looks awesome and You will get it after 2 days more work, we are just work on touch Finishing",default,default);
INSERT INTO inspection_details VALUES(default,8,40,5,"completed","2 dents found and again paint will increase expense",default,default);
INSERT INTO inspection_details VALUES(default,8,20,3,"completed","Your car is in good hands, Dont worry servicing is started with oil change and part cleaning",default,default);
INSERT INTO inspection_details VALUES(default,8,50,6,"completed","Transfer to the washing department",default,default);
INSERT INTO inspection_details VALUES(default,8,30,4,"completed","Our team works on design When it done's, we will let you know!",default,default);

INSERT INTO inspection_details VALUES(default,7,20,9,"completed","Your car is in good hands, Dont worry servicing is started with oil change and part cleaning",default,default);
INSERT INTO inspection_details VALUES(default,7,60,7,"pending","Maintainance is in work, As per your requirement, our Team works on Doors and brackets",default,default);
INSERT INTO inspection_details VALUES(default,7,10,8,"pending","All work is done now, and care is in Last stage of servicing",default,default);
INSERT INTO inspection_details VALUES(default,7,40,11,"pending","Denting requires and some parts are in rust condition we have to polish and paint them to prevent from rust",default,default);
INSERT INTO inspection_details VALUES(default,7,50,12,"pending","All work is done now, and care is in Last stage of servicing",default,default);

INSERT INTO inspection_details VALUES(default,6,30,10,"completed","You dont believe, Car looks awesome and You will get it after 2 days more work, we are just work on touch Finishing",default,default);
INSERT INTO inspection_details VALUES(default,6,50,6,"completed","Transfer to the washing department",default,default);
INSERT INTO inspection_details VALUES(default,6,20,3,"completed","Your car is in good hands, Dont worry servicing is started with oil change and part cleaning",default,default);

INSERT INTO inspection_details VALUES(default,5,40,5,"completed","Denting requires and some parts are in rust condition we have to polish and paint them to prevent from rust",default,default);
INSERT INTO inspection_details VALUES(default,5,30,4,"completed","Our team works on design When it done's, we will let you know!",default,default);
INSERT INTO inspection_details VALUES(default,5,50,12,"completed","Transfer to the washing department",default,default);
INSERT INTO inspection_details VALUES(default,5,20,9,"completed","Maintainance is in work, As per your requirement, our Team works on Doors and brackets",default,default);

INSERT INTO inspection_details VALUES(default,4,30,10,"completed","You dont believe, Car looks awesome and You will get it after 2 days more work, we are just work on touch Finishing",default,default);
INSERT INTO inspection_details VALUES(default,4,50,6,"completed","Transfer to the washing department",default,default);
INSERT INTO inspection_details VALUES(default,4,20,3,"completed","Your car is in good hands, Dont worry servicing is started with oil change and part cleaning",default,default);

INSERT INTO inspection_details VALUES(default,3,30,4,"completed","Our team works on design When it done's, we will let you know!",default,default);
INSERT INTO inspection_details VALUES(default,3,20,9,"completed","Maintainance is in work, As per your requirement, our Team works on Doors and brackets",default,default);
INSERT INTO inspection_details VALUES(default,3,10,2,"completed","You dont believe, Car looks awesome and You will get it after 2 days more work, we are just work on touch Finishing",default,default);

INSERT INTO inspection_details VALUES(default,2,10,8,"completed","Transfer to the washing department",default,default);

INSERT INTO inspection_details VALUES(default,1,60,13,"completed","Your car is in good hands, Dont worry servicing is started with oil change and part cleaning",default,default);
INSERT INTO inspection_details VALUES(default,1,50,12,"completed","Transfer to the washing department",default,default);

SELECT * FROM inspection_details;

-- ****************************** complaint_details ********************************** done

INSERT INTO complaint_details VALUES(default,3,"fork lamps are not Serviced well !! it is flickering too much","Sorry ! we will inspect your vehicle once again!! don't worry",1,default);

INSERT INTO complaint_details VALUES(default,4,"Still it have Noise","we did complete service !!! your carburator needs a replacement",1,default);

INSERT INTO complaint_details VALUES(default,5,"Bonnet is not closing properly","it needs to penetrate oil",1,default);

INSERT INTO complaint_details VALUES(default,9,"Some parts are not working properly","We will check it soon !! place service",1,default);

INSERT INTO complaint_details VALUES(default,10,"Insurence and Costing is mismatched","We will estimate your bill again!! Dont worry",1,default);

SELECT * FROM complaint_details;

-- ****************************** inquiry_details ********************************** done

INSERT INTO inquiry_details VALUES(default,3,"Due to last day incident, Fork lamps and some of front vehicle part is damaged too","Check our Service Manual",default);

INSERT INTO inquiry_details VALUES(default,4,"Vehicle creates some noise and also having problem with carburator, Request you please check if we can improve milage?","Need carburator to get clean",default);

INSERT INTO inquiry_details VALUES(default,5,"Bonnet touch up","Service Available",default);

INSERT INTO inquiry_details VALUES(default,7,"Sir, please check the outer shape and give me some modification designs","You need to checkout our services",default);

INSERT INTO inquiry_details VALUES(default,9,"full vehicle inspection","Service Available",default);

INSERT INTO inquiry_details VALUES(default,10,"I claim insurence And Want to change gearBox and clutch set, Please note give me estimation of all cost","We working On it !! wait",default);

INSERT INTO inquiry_details VALUES(default,1,"I have one old ford model - T, I want furbish my car and want some new shine interface for my car, Also do some inspection because As i mentioned it was legacy car, Just tell me which services required how much cost it is?","Cost will go upto 8000 But you can check our website for any amazing discount",default);

INSERT INTO inquiry_details VALUES(default,2,"My new car requires some routine check up I want my car back as soon as possible, I have new wheels my car related to this I required your service...","We will service your car !! you need to Drop as soon as possible",default);

INSERT INTO inquiry_details VALUES(default,8,"Engine Alteration wanted for my sport car, Plaese send me mail on Vyanktesh@gmail.com dont forget to attach some pictures of your previous work and estimational invoice..","We will report you soon",default);

INSERT INTO inquiry_details VALUES(default,6,"Denting and painting.."," Service Available",default);

SELECT * FROM inquiry_details;

-- ****************************** pick_up_details ********************************** done

INSERT INTO pick_up_details VALUES(1,2,3,"complete","complete","2018-01-02","2018-01-12");
INSERT INTO pick_up_details VALUES(2,5,6,"complete","complete","2019-05-16","2019-05-30");
INSERT INTO pick_up_details VALUES(3,8,9,"complete","complete","2020-09-01","2020-09-15");
INSERT INTO pick_up_details VALUES(4,11,12,"complete","complete","2020-07-18","2020-08-02");
INSERT INTO pick_up_details VALUES(5,14,15,"complete","complete","2019-12-22","2020-01-05");
INSERT INTO pick_up_details VALUES(6,17,18,"complete","complete","2018-08-16","2018-08-30");
INSERT INTO pick_up_details VALUES(7,20,21,"complete","incomplete","2022-02-15",default);
INSERT INTO pick_up_details VALUES(8,23,24,"complete","complete","2018-01-04","2018-01-14");
INSERT INTO pick_up_details VALUES(9,26,27,"complete","incomplete","2022-02-19",default);
INSERT INTO pick_up_details VALUES(10,29,30,"complete","incomplete","2022-02-20",default);

SELECT * FROM pick_up_details ORDER BY vehicle_id;

-- ****************************** feedback_details ********************************** done

INSERT INTO feedback_details VALUES(default,1,"Awesome Work Guys","5",30,default);
INSERT INTO feedback_details VALUES(default,1,"Thank You So much For you Help",4,20,default);
INSERT INTO feedback_details VALUES(default,1,"Team is Awesome",3,10,default);
INSERT INTO feedback_details VALUES(default,1,"Nice work",3,50,default);

INSERT INTO feedback_details VALUES(default,2,"Pick-up team is lazy, Worst experience with both pick-up & drop team",1,10,default);
INSERT INTO feedback_details VALUES(default,2,"Ya, Somehow I satisfied with you guyz..",3,20,default);
INSERT INTO feedback_details VALUES(default,2,"humm, They are ok means not bad",3,30,default);
INSERT INTO feedback_details VALUES(default,2,"Ya, I totally satisfied with those guys, They painted my car and made me Jalous on them, great guys keep it up..",5,40,default);
INSERT INTO feedback_details VALUES(default,2,"Foam Wash, That man was funny, But sharp in his work",5,50,default);


INSERT INTO feedback_details VALUES(default,3,"Quick response",4,10,default);
INSERT INTO feedback_details VALUES(default,3,"Magical Experience",5,20,default);
INSERT INTO feedback_details VALUES(default,3,"Design was heavy, I am not serviced with them but, In future I will connect with you to design my car promise..",5,30,default);
INSERT INTO feedback_details VALUES(default,3,"General work",4,50,default);

INSERT INTO feedback_details VALUES(default,4,"Beautiful work",4,30,default);
INSERT INTO feedback_details VALUES(default,4,"I have my own Washer in my house, I think washing team want to go through some more training, They need to traine more, sorry guys",2,50,default);

INSERT INTO feedback_details VALUES(default,5,"Some work is pending guys I am not satisfied with your work",2,30,default);
INSERT INTO feedback_details VALUES(default,5,"Headlights are still not working properly...",1,20,default);

INSERT INTO feedback_details VALUES(default,6,"Totally Satisfied",5,30,default);
INSERT INTO feedback_details VALUES(default,6,"I will come Again to deal with you",5,60,default);

INSERT INTO feedback_details VALUES(default,7,"Good",4,30,default);
INSERT INTO feedback_details VALUES(default,7,"Great",4,10,default);
INSERT INTO feedback_details VALUES(default,7,"Awesome, Team work is Appreciable",4,50,default);

INSERT INTO feedback_details VALUES(default,8,"First Class work",3,50,default);
INSERT INTO feedback_details VALUES(default,8,"Nice experience",5,20,default);
INSERT INTO feedback_details VALUES(default,8,"Great work, Massive Results",5,10,default);

INSERT INTO feedback_details VALUES(default,9,"Fantastic Team-Work, Totally Satisfied",5,50,default);
INSERT INTO feedback_details VALUES(default,9,"Fantastic Work, Totally Satisfied",5,30,default);

INSERT INTO feedback_details VALUES(default,10,"They Furbished my car and I just said wooowwww, Thank you so much guys...",5,60,default);
INSERT INTO feedback_details VALUES(default,10,"You cut my heart from middle, And made it more beautiful....Thanx...",5,30,default);

SELECT * FROM feedback_details;

-- ****************************** service_job_details ********************************** done


INSERT INTO Servicing_Job_Details VALUES(1,23);
INSERT INTO Servicing_Job_Details VALUES(1,2);
INSERT INTO Servicing_Job_Details VALUES(1,3);
INSERT INTO Servicing_Job_Details VALUES(2,10);
INSERT INTO Servicing_Job_Details VALUES(2,14);
INSERT INTO Servicing_Job_Details VALUES(2,15);
INSERT INTO Servicing_Job_Details VALUES(3,18);
INSERT INTO Servicing_Job_Details VALUES(3,24);
INSERT INTO Servicing_Job_Details VALUES(4,5);
INSERT INTO Servicing_Job_Details VALUES(4,7);
INSERT INTO Servicing_Job_Details VALUES(5,8);
INSERT INTO Servicing_Job_Details VALUES(5,12);
INSERT INTO Servicing_Job_Details VALUES(6,3);

INSERT INTO Servicing_Job_Details VALUES(7,12);
INSERT INTO Servicing_Job_Details VALUES(7,24);
INSERT INTO Servicing_Job_Details VALUES(7,20);
INSERT INTO Servicing_Job_Details VALUES(8,17);
INSERT INTO Servicing_Job_Details VALUES(8,15);
INSERT INTO Servicing_Job_Details VALUES(9,12);
INSERT INTO Servicing_Job_Details VALUES(10,10);
INSERT INTO Servicing_Job_Details VALUES(11,5);
INSERT INTO Servicing_Job_Details VALUES(11,22);

INSERT INTO Servicing_Job_Details VALUES(12,1);
INSERT INTO Servicing_Job_Details VALUES(12,7);
INSERT INTO Servicing_Job_Details VALUES(13,3);
INSERT INTO Servicing_Job_Details VALUES(14,9);
INSERT INTO Servicing_Job_Details VALUES(14,10);
INSERT INTO Servicing_Job_Details VALUES(14,12);
INSERT INTO Servicing_Job_Details VALUES(15,18);
INSERT INTO Servicing_Job_Details VALUES(15,19);
INSERT INTO Servicing_Job_Details VALUES(16,24);

INSERT INTO Servicing_Job_Details VALUES(17,1);
INSERT INTO Servicing_Job_Details VALUES(17,1);
INSERT INTO Servicing_Job_Details VALUES(18,3);
INSERT INTO Servicing_Job_Details VALUES(18,3);
INSERT INTO Servicing_Job_Details VALUES(19,8);
INSERT INTO Servicing_Job_Details VALUES(19,8);
INSERT INTO Servicing_Job_Details VALUES(19,8);
INSERT INTO Servicing_Job_Details VALUES(19,8);
INSERT INTO Servicing_Job_Details VALUES(20,16);
INSERT INTO Servicing_Job_Details VALUES(20,16);
INSERT INTO Servicing_Job_Details VALUES(21,18);

INSERT INTO Servicing_Job_Details VALUES(22,3);
INSERT INTO Servicing_Job_Details VALUES(22,5);
INSERT INTO Servicing_Job_Details VALUES(22,8);
INSERT INTO Servicing_Job_Details VALUES(23,11);
INSERT INTO Servicing_Job_Details VALUES(23,17);
INSERT INTO Servicing_Job_Details VALUES(24,15);

INSERT INTO Servicing_Job_Details VALUES(25,16);
INSERT INTO Servicing_Job_Details VALUES(26,12);
INSERT INTO Servicing_Job_Details VALUES(27,22);
INSERT INTO Servicing_Job_Details VALUES(28,21);
INSERT INTO Servicing_Job_Details VALUES(29,20);
INSERT INTO Servicing_Job_Details VALUES(29,15);
INSERT INTO Servicing_Job_Details VALUES(29,14);

INSERT INTO Servicing_Job_Details VALUES(30,16);
INSERT INTO Servicing_Job_Details VALUES(30,12);
INSERT INTO Servicing_Job_Details VALUES(31,12);
INSERT INTO Servicing_Job_Details VALUES(31,1);
INSERT INTO Servicing_Job_Details VALUES(32,9);
INSERT INTO Servicing_Job_Details VALUES(32,5);
INSERT INTO Servicing_Job_Details VALUES(32,24);

INSERT INTO Servicing_Job_Details VALUES(33,20);
INSERT INTO Servicing_Job_Details VALUES(33,15);
INSERT INTO Servicing_Job_Details VALUES(33,19);
INSERT INTO Servicing_Job_Details VALUES(34,2);
INSERT INTO Servicing_Job_Details VALUES(34,1);
INSERT INTO Servicing_Job_Details VALUES(35,16);
INSERT INTO Servicing_Job_Details VALUES(35,23);

INSERT INTO Servicing_Job_Details VALUES(36,23);
INSERT INTO Servicing_Job_Details VALUES(36,24);
INSERT INTO Servicing_Job_Details VALUES(36,15);

INSERT INTO Servicing_Job_Details VALUES(37,18);
INSERT INTO Servicing_Job_Details VALUES(37,14);
INSERT INTO Servicing_Job_Details VALUES(37,11);
INSERT INTO Servicing_Job_Details VALUES(37,10);
INSERT INTO Servicing_Job_Details VALUES(37,9);
INSERT INTO Servicing_Job_Details VALUES(37,15);


SELECT * FROM Servicing_Job_Details ORDER BY inspection_details_id;

-- FOR REFERENCE

-- ****************************** # star_dept ********************************** view done

-- CREATE view star_dept 
-- AS 
-- SELECT fd.dept_id AS Department_Id, 
-- dd.dept_name AS Department_Name,
-- AVG(fd.rating) AS Ratings, 
-- COUNT(fd.rating) AS VOTES, 
-- (AVG(fd.rating) * COUNT(fd.rating)) AS Score 
-- FROM 
-- feedback_details fd 
-- INNER JOIN dept_details dd 
-- ON fd.dept_id = dd.dept_id 
-- GROUP BY fd.dept_id 
-- ORDER BY Score DESC 
-- LIMIT 1;

-- SELECT * FROM star_dept;

-- ****************************** End ********************************** 
