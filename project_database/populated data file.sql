-- create database dac_project_2022;

use dac_project_2022;

SHOW TABLES;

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

INSERT INTO administrator VALUES(default,70,default,"Onkar","Shinde","onkar131097@gmail.com","4d9885c21e63d90fbe7c18d9aa3ee031","9579493957","India","Sangli","Sangli","Sangli","Pattanshetti Honda, Hotel patil wada, Kalabagr, Golden Park, Sangli",1,416416,150000,default,"Admin",default);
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
INSERT INTO administrator VALUES(default,60,default,"bharat","malgave","bharat@gmail.com","098f6bcd4621d373cade4e832627b4f6","9548124542","India","Karnataka","Tamadlage","Tamadlage","Aryan hospital road, Rajani Garden,Tamadlage",14,419051,20670,default,"Worker",default);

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

INSERT INTO service_details VALUES(default,"Engine Oil","The oil and the oil filter need to be periodically replaced; the process is called an oil change. While there is an entire industry surrounding regular oil changes and maintenance, an oil change is a relatively simple car maintenance operation that many car owners can do themselves. It involves draining the oil from the engine into a drip pan, replacing the filter, and adding fresh oil.",default,250);
INSERT INTO service_details VALUES(default,"Oil Filter","An oil filter is a filter designed to remove contaminants from engine oil, transmission oil, lubricating oil, or hydraulic oil. Their chief use is in internal-combustion engines for motor vehicles (both on- and off-road ), powered aircraft, railway locomotives, ships and boats, and static engines such as generators and pumps. Other vehicle hydraulic systems, such as those in automatic transmissions and power steering, are often equipped with an oil filter.",default,300);
INSERT INTO service_details VALUES(default,"Air Filter","A particulate air filter is a device composed of fibrous, or porous materials which removes solid particulates such as dust, pollen, mold, and bacteria from the air. Filters containing an adsorbent or catalyst such as charcoal (carbon) may also remove odors and gaseous pollutants such as volatile organic compounds or ozone.[1] Air filters are used in applications where air quality is important, notably in building ventilation systems and in engines.",default,200);
INSERT INTO service_details VALUES(default,"Fuel Filter","Fuel filters serve a vital function in today's modern, tight-tolerance engine fuel systems. Unfiltered fuel may contain several kinds of contamination, for example paint chips and dirt that has been knocked into the tank while filling, or rust caused by moisture in a steel tank. If these substances are not removed before the fuel enters the system, they will cause rapid wear and failure of the fuel pump and injectors, due to the abrasive action of the particles on the high-precision components used in modern injection systems.",default,450);
INSERT INTO service_details VALUES(default,"Cabin or A/c Filter","The cabin air filter in a vehicle helps remove harmful pollutants, including pollen and dust, from the air you breathe within the car. This filter is often located behind the glovebox and cleans the air as it moves through the vehicle's HVAC system. If you notice that your car has an unpleasant odor or the airflow has decreased, consider replacing the cabin filter to give the system, and yourself, a breath of fresh air.",default,180);
INSERT INTO service_details VALUES(default,"Spark Plug","A spark plug (sometimes, in British English, a sparking plug,[1] and, colloquially, a plug) is a device for delivering electric current from an ignition system to the combustion chamber of a spark-ignition engine to ignite the compressed fuel/air mixture by an electric spark, while containing combustion pressure within the engine. A spark plug has a metal threaded shell, electrically isolated from a central electrode by a ceramic insulator. The central electrode, which may contain a resistor, is connected by a heavily insulated wire to the output terminal of an ignition coil or magneto.",default,195);
INSERT INTO service_details VALUES(default,"Brake Fluids","Most brakes commonly use friction between two surfaces pressed together to convert the kinetic energy of the moving object into heat, though other methods of energy conversion may be employed. For example, regenerative braking converts much of the energy to electrical energy, which may be stored for later use. Other methods convert kinetic energy into potential energy in such stored forms as pressurized air or pressurized oil. Eddy current brakes use magnetic fields to convert kinetic energy into electric current in the brake disc, fin, or rail, which is converted into heat.",default,730);
INSERT INTO service_details VALUES(default,"Clutch Fluids","A clutch is a mechanical device that engages and disengages power transmission, especially from a drive shaft (driving shaft) to a driven shaft.[1] In the simplest application, clutches connect and disconnect two rotating shafts (drive shafts or line shafts). In these devices, one shaft is typically attached to an engine and other to power unit (the driving member), while the other shaft (the driven member) provides output power for work. Typically the motions involved are rotary, but linear clutches also exist.",default,550);
INSERT INTO service_details VALUES(default,"Break Liners","Brake linings are composed of a relatively soft but tough and heat-resistant material with a high coefficient of dynamic friction (and ideally an identical coefficient of static friction) typically mounted to a solid metal backing using high-temperature adhesives or rivets. The complete assembly (including lining and backing) is then often called a brake pad or brake shoe. The dynamic friction coefficient μ for most standard brake pads is usually in the range of 0.35 to 0.42. This means that a force of 1000 Newtons on the pad will give a resulting brake force close to 400 Newtons.",default,270);
INSERT INTO service_details VALUES(default,"Brake Drums","A drum brake is a brake that uses friction caused by a set of shoes or pads that press outward against a rotating cylinder-shaped part called a brake drum.The term drum brake usually means a brake in which shoes press on the inner surface of the drum. When shoes press on the outside of the drum, it is usually called a clasp brake. Where the drum is pinched between two shoes, similar to a conventional disc brake, it is sometimes called a pinch drum brake, though such brakes are relatively rare. A related type called a band brake uses a flexible belt or drum wrapping around the outside of a drum.",default,1750);
INSERT INTO service_details VALUES(default,"Coolent Hoses","Your vehicle relies on the performance of your engine. Your engine relies on the performance of your coolant hose. When you need to replace or configure critical pieces of your complex machinery, trust Gates to deliver high capacity, high performance solutions with our customized coolant hoses. We’ll manufacture a tailor-made coolant hose for your industrial, commercial, residential, and automotive applications, so you can keep your engines running with the power of Gates.",default,1350);
INSERT INTO service_details VALUES(default,"Charging System checkup","What's happening when the battery/check charging system light comes on? Whenever this light goes on, it means that the vehicle is running solely on battery power. If the problem continues and your charging system fails, the battery won't be able to recharge and it will soon run down, leaving you with a dead battery.",default,260);
INSERT INTO service_details VALUES(default,"Battery","Car batteries using lead-antimony plates require regular topping-up with pure water to replace water lost due to electrolysis and evaporation. By changing the alloying element to calcium, more recent designs have reduced the rate of water loss. Modern car batteries have reduced maintenance requirements, and may not provide caps for addition of water to the cells. Such batteries include extra electrolyte above the plates to allow for losses during the battery life.",default,15500);
INSERT INTO service_details VALUES(default,"Power Steering Fluid","Power steering fluid is an essential part of keeping cars and trucks running. Like the name implies, it’s what allows you to steer and turn your vehicle with little to no effort.Power steering fluid ensures the hoses, pistons, valves and power steering pump work optimally. Without staying on top of the quality of your vehicle’s power steering fluid and flushing it and replacing it as necessary, the power steering pump will start to deteriorate.",default,1135);
INSERT INTO service_details VALUES(default,"Master Cylinder","master cylinder is a control device that converts force (commonly from a driver's foot) into hydraulic pressure. This device controls slave cylinders located at the other end of the hydraulic brake system.As piston(s) move along the bore of the master cylinder, this movement is transferred through the hydraulic fluid, to result in a movement of the slave cylinder(s).",default,12250);
INSERT INTO service_details VALUES(default,"Lubricants and other Components(Set)","A lubricant is a substance that helps to reduce friction between surfaces in mutual contact, which ultimately reduces the heat generated when the surfaces move. It may also have the function of transmitting forces, transporting foreign particles, or heating or cooling the surfaces. The property of reducing friction is known as lubricity.In addition to industrial applications, lubricants are used for many other purposes.",default,1250);
INSERT INTO service_details VALUES(default,"Timing Belt","A timing belt, timing chain, or cambelt is a part of an internal combustion engine that synchronizes the rotation of the crankshaft and the camshaft(s) so that the engine's valves open and close at the proper times during each cylinder's intake and exhaust strokes. In an interference engine the timing belt or chain is also critical to preventing the piston from striking the valves. A timing belt is usually a toothed belt—a drive belt with teeth on the inside surface. A timing chain is a roller chain—using a chain drive.",default,1280);
INSERT INTO service_details VALUES(default,"Timing Chain","The timing chain is a component of the car engine that synchronises the rotation of the crankshaft and camshaft in the engine’s lower and higher portions. This allows the engine’s inlet and outflow valves to open and close at precisely predetermined intervals during each round of the engine. It serves as a link between the upper (cylinder head and valves) and bottom parts of the engine (pistons and crankcase). This component resembles a bicycle chain and generates a louder noise than a timing belt. For optimal power and overall engine performance, as well as fuel economy, proper synchronisation between valve timing and cylinder strokes is required.",default,4750);
INSERT INTO service_details VALUES(default,"Tyre(MICHLIN Brands)","Tyre is a strong, flexible rubber casing attached to the rim of a wheel. Tires provide a gripping surface for traction and serve as a cushion for the wheels of a moving vehicle. Tires are found on automobile s, trucks, buses, aircraft landing gear, tractors and other farm equipment, industrial vehicles such as forklifts, and common conveyances such as baby carriages, shopping carts, wheel chairs, bicycles, and motorcycles.Tyres for most vehicles are pneumatic; air is held under pressure inside the tire. Until recently, pneumatic tires had an inner tube to hold the air pressure, but now pneumatic tires are designed to form a pressure seal with the rim of the wheel.",default,8750);
INSERT INTO service_details VALUES(default,"Light Lamps","A car’s various lights have specific functions to either help the driver or to signal to other drivers. When used improperly, or not at all, accidents can happen. This is why it is extremely important to be able to recognize the different lamps and know when to use them",default,12500);
INSERT INTO service_details VALUES(default,"Wipers","A windscreen wiper, windshield wiper or wiper blade (American English) is a device used to remove rain, snow, ice, washer fluid, water, and/or debris from a vehicle's front window so the vehicle's operator can better see what's ahead of them. Almost all motor vehicles, including cars, trucks, buses, train locomotives, and watercraft with a cabin—and some aircraft—are equipped with one or more such wipers, which are usually a legal requirement.",default,1475);
INSERT INTO service_details VALUES(default,"Clutch Set","The clutch is the part of the car which connects two or more rotating shafts. In a manual transmission car, the clutch controls the connection between the shaft coming from the engine and the shafts which turn the wheels. It is a vital part of the car´s working machinery as the engine generates power all the time, and has parts which are constantly rotating, but the wheels are not constantly spinning.",default,17250);
INSERT INTO service_details VALUES(default,"GearBox Set","The gearbox is a mechanical device used to increase the output torque or to change the speed (RPM) of a motor. The shaft of the motor is connected to one end of the gearbox and through the internal configuration of gears of a gearbox, provides a given output torque and speed determined by the gear ratio",default,55040);
INSERT INTO service_details VALUES(default,"PUC Check-ups","The smoke emitted from vehicles, if left unchecked, could pollute the environment to a great extent. PUC is a certification mark that is provided to vehicles that undergo the PUC Test successfully. The certification indicates that the vehicle’s emissions are in alignment with standard pollution norms and are not harmful to the environment. All vehicles on Indian roads are mandated to carry a valid PUC certification.",default,400);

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

INSERT INTO complaint_details VALUES(default,3,"fork lamps are not Serviced well !! it is flickering too much","Sorry ! we will inspect your vehicle once again!! don't worry",60,default);

INSERT INTO complaint_details VALUES(default,4,"Still it have Noise","we did complete service !!! your carburator needs a replacement",20,default);

INSERT INTO complaint_details VALUES(default,5,"Bonnet is not closing properly","it needs to penetrate oil",30,default);

INSERT INTO complaint_details VALUES(default,9,"Some parts are not working properly","We will check it soon !! place service",20,default);

INSERT INTO complaint_details VALUES(default,10,"Insurence and Costing is mismatched","We will estimate your bill again!! Dont worry",70,default);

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


INSERT INTO servicing_job_details VALUES(1,23);
INSERT INTO servicing_job_details VALUES(1,2);
INSERT INTO servicing_job_details VALUES(1,3);
INSERT INTO servicing_job_details VALUES(2,10);
INSERT INTO servicing_job_details VALUES(2,14);
INSERT INTO servicing_job_details VALUES(2,15);
INSERT INTO servicing_job_details VALUES(3,18);
INSERT INTO servicing_job_details VALUES(3,24);
INSERT INTO servicing_job_details VALUES(4,5);
INSERT INTO servicing_job_details VALUES(4,7);
INSERT INTO servicing_job_details VALUES(5,8);
INSERT INTO servicing_job_details VALUES(5,12);
INSERT INTO servicing_job_details VALUES(6,3);

INSERT INTO servicing_job_details VALUES(7,12);
INSERT INTO servicing_job_details VALUES(7,24);
INSERT INTO servicing_job_details VALUES(7,20);
INSERT INTO servicing_job_details VALUES(8,17);
INSERT INTO servicing_job_details VALUES(8,15);
INSERT INTO servicing_job_details VALUES(9,12);
INSERT INTO servicing_job_details VALUES(10,10);
INSERT INTO servicing_job_details VALUES(11,5);
INSERT INTO servicing_job_details VALUES(11,22);

INSERT INTO servicing_job_details VALUES(12,1);
INSERT INTO servicing_job_details VALUES(12,7);
INSERT INTO servicing_job_details VALUES(13,3);
INSERT INTO servicing_job_details VALUES(14,9);
INSERT INTO servicing_job_details VALUES(14,10);
INSERT INTO servicing_job_details VALUES(14,12);
INSERT INTO servicing_job_details VALUES(15,18);
INSERT INTO servicing_job_details VALUES(15,19);
INSERT INTO servicing_job_details VALUES(16,24);

INSERT INTO servicing_job_details VALUES(17,1);
INSERT INTO servicing_job_details VALUES(17,1);
INSERT INTO servicing_job_details VALUES(18,3);
INSERT INTO servicing_job_details VALUES(18,3);
INSERT INTO servicing_job_details VALUES(19,8);
INSERT INTO servicing_job_details VALUES(19,8);
INSERT INTO servicing_job_details VALUES(19,8);
INSERT INTO servicing_job_details VALUES(19,8);
INSERT INTO servicing_job_details VALUES(20,16);
INSERT INTO servicing_job_details VALUES(20,16);
INSERT INTO servicing_job_details VALUES(21,18);

INSERT INTO servicing_job_details VALUES(22,3);
INSERT INTO servicing_job_details VALUES(22,5);
INSERT INTO servicing_job_details VALUES(22,8);
INSERT INTO servicing_job_details VALUES(23,11);
INSERT INTO servicing_job_details VALUES(23,17);
INSERT INTO servicing_job_details VALUES(24,15);

INSERT INTO servicing_job_details VALUES(25,16);
INSERT INTO servicing_job_details VALUES(26,12);
INSERT INTO servicing_job_details VALUES(27,22);
INSERT INTO servicing_job_details VALUES(28,21);
INSERT INTO servicing_job_details VALUES(29,20);
INSERT INTO servicing_job_details VALUES(29,15);
INSERT INTO servicing_job_details VALUES(29,14);

INSERT INTO servicing_job_details VALUES(30,16);
INSERT INTO servicing_job_details VALUES(30,12);
INSERT INTO servicing_job_details VALUES(31,12);
INSERT INTO servicing_job_details VALUES(31,1);
INSERT INTO servicing_job_details VALUES(32,9);
INSERT INTO servicing_job_details VALUES(32,5);
INSERT INTO servicing_job_details VALUES(32,24);

INSERT INTO servicing_job_details VALUES(33,20);
INSERT INTO servicing_job_details VALUES(33,15);
INSERT INTO servicing_job_details VALUES(33,19);
INSERT INTO servicing_job_details VALUES(34,2);
INSERT INTO servicing_job_details VALUES(34,1);
INSERT INTO servicing_job_details VALUES(35,16);
INSERT INTO servicing_job_details VALUES(35,23);

INSERT INTO servicing_job_details VALUES(36,23);
INSERT INTO servicing_job_details VALUES(36,24);
INSERT INTO servicing_job_details VALUES(36,15);

INSERT INTO servicing_job_details VALUES(37,18);
INSERT INTO servicing_job_details VALUES(37,14);
INSERT INTO servicing_job_details VALUES(37,11);
INSERT INTO servicing_job_details VALUES(37,10);
INSERT INTO servicing_job_details VALUES(37,9);
INSERT INTO servicing_job_details VALUES(37,15);


SELECT * FROM servicing_job_details ORDER BY inspection_details_id;

-- ********************************* vehicle_pictures ***************************************

INSERT INTO vehicle_pictures VALUES(1,'image-1647127930116-609209151');
INSERT INTO vehicle_pictures VALUES(1,'image-1647127930116-609209151');
INSERT INTO vehicle_pictures VALUES(1,'image-1647127930116-609209151');
INSERT INTO vehicle_pictures VALUES(1,'image-1647127930116-609209151');
INSERT INTO vehicle_pictures VALUES(1,'image-1647127930116-609209151');
INSERT INTO vehicle_pictures VALUES(1,'image-1647127930116-609209151');
INSERT INTO vehicle_pictures VALUES(1,'image-1647127930116-609209151');
INSERT INTO vehicle_pictures VALUES(1,'image-1647127930116-609209151');
INSERT INTO vehicle_pictures VALUES(1,'image-1647127930116-609209151');
INSERT INTO vehicle_pictures VALUES(1,'image-1647127930116-609209151');

-- ************************************* payment_details **************************************

insert into payment_details values(default,1,1,1,default);
insert into payment_details values(default,2,2,2,default);
insert into payment_details values(default,3,3,3,default);
insert into payment_details values(default,4,4,4,default);
insert into payment_details values(default,5,5,5,default);
insert into payment_details values(default,6,6,6,default);
insert into payment_details values(default,7,7,7,default);
insert into payment_details values(default,8,8,8,default);
insert into payment_details values(default,9,9,9,default);
insert into payment_details values(default,10,10,10,default);

insert into payment_details values(default,12,1,12,default);
insert into payment_details values(default,13,1,13,default);
insert into payment_details values(default,1,1,14,default);
insert into payment_details values(default,26,14,15,default);
insert into payment_details values(default,2,2,16,default);
insert into payment_details values(default,2,2,17,default);
insert into payment_details values(default,2,2,18,default);

SELECT * FROM payment_details;

-- ********************************************************************************************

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
