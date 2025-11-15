CREATE DATABASE college;
CREATE DATABASE IF NOT EXISTS colleg;
USE colleg;
DROP DATABASE colleg;

USE college;

CREATE TABLE student (
	id INT PRIMARY KEY,
    name VARCHAR(50),
    age INT NOT NULL
);

INSERT INTO student VALUES(1, "abhay", 26);
INSERT INTO student VALUES(2, "Bahna", 26);

SELECT * FROM student;
SHOW DATABASES;
DROP TABLE student;
CREATE TABLE student(
rollno INT PRIMARY KEY,
name VARCHAR(50)
);

INSERT INTO student VALUES(1, "abhay");

CREATE DATABASE myCompany;

USE myCompany;

CREATE TABLE employee(
id INT PRIMARY KEY,
name VARCHAR(59),
salery INT
);

INSERT INTO employee VALUES(1, "abhay", 15000);
INSERT INTO employee (id, name, salery) VALUES(2, "ajay", 33000);
SELECT * FROM employee;

INSERT INTO employee (id, name, salery) VALUES
(3, "ankit", 20000),
(4, "nikhil", 40000);
SELECT * FROM employee;
CREATE TABLE majdoor(
id INT,
salery INT DEFAULT 2000
);
INSERT INTO majdoor (id) VALUES(1);
SELECT * FROM majdoor;

CREATE TABLE maj(
	id INT,
    city VARCHAR(50),
    age INT,
    CONSTRAINT age_check CHECK (age >=10 AND city = "delhi") -- condition lga rha hai
);

INSERT INTO maj VALUES (1, "delhi", 20);
INSERT INTO maj VALUES (1, "Khadda", 20);


-- new query in Details

CREATE DATABASE newcollege;

USE newcollege;

CREATE TABLE student(
	rollno INT PRIMARY KEY,
    name VARCHAR(50),
    marks INT NOT NULL,
    grade VARCHAR(50),
    city VARCHAR(40)
);

INSERT INTO student (rollno, name, marks, grade, city)
 VALUES
 (1, "Abhay", 39, "A++", "Khadda"),
 (2, "Ankit", 29, "A++", "gpk"),
 (3, "Ajay", 2123, "A++", "Lko"),
 (4, "irshad", 2123, "A++", "Gotrr");

-- Select Command in details
SELECT name, marks FROM student;
SELECT city FROM student;

-- DISTINCT -> iska use unique selection ke liye hota hai jaise ki man lo 
-- ek tabke aisa bhi ho skta hai ki kai repeated value ho to DISTINCT lagane se reapeated data nhi ayega 
-- ek word me bole to unique data select hoga 
-- exmaple 

SELECT DISTINCT city FROM student;

-- WHERE Clauses
-- to define some condition 

SELECT * FROM student WHERE marks > 30;
SELECT * FROM student WHERE marks BETWEEN 25 AND 40;

SELECT * FROM student WHERE city IN ("khadda", "lko");
SELECT * FROM student WHERE city NOT IN ("khadda", "lko");

-- SELECT * FROM student WHERE LIMIT 3;

-- Order by Clauses

-- accending order
SELECT * FROM student 
ORDER BY city ASC;

-- decrease order with limit
SELECT * FROM student 
ORDER BY city DESC LIMIT 2;

-- Aggregate function 
-- Count 
-- MIN
-- MAX
-- SUM
-- AVG
-- That is major 5 aggregate function

SELECT MAX(marks) name  FROM student;
SELECT MIN(marks) name  FROM student;
SELECT AVG(marks) name  FROM student;
SELECT COUNT(name) name  FROM student;

-- Group By
SELECT city FROM student GROUP BY city;

SELECT city, COUNT(rollno) FROM student GROUP BY city;

-- Practice Set
-- Question -> Write the Query to find avg marks in each city in accending order. 

-- SELECT AVG(marks) FROM student IN ("lko"); ye maine wrong kr diya 

SELECT city, AVG(marks) FROM student GROUP BY city ORDER BY AVG(marks) ASC;

-- Questions -> For the given table the total payment according to each payment method

CREATE TABLE payment(
	customer_id INT NOT NULL,
    cutomer VARCHAR(50),
    mode VARCHAR(50),
    city VARCHAR(200)
);

INSERT INTO payment (customer_id, cutomer, mode, city) VALUES
(101, "Olivia Berrett", "netbanking", "Portland"),
(102, "Ethan Sinclair", "Credit Card", "Portland"),
(103, "Abhay Vishwakarma", "Credit Card", "Khadda"),
(104, "Jaya", "Debit Card", "gkp"),
(105, "Ajay", "netbanking", "khadda"),
(106, "ankit", "Debit Card", "lko"),
(107, "Nikki", "netbanking", "lko"),
(108, "Sonam", "netbanking", "gkp"),
(109, "Chhaya", "Credit Card", "gkp"),
(110, "Neha", "netbanking", "pipraich");

-- SELECT COUNT(mode) FROM payment WHERE mode IN ("netbanking","Credit Card", "Debit Card");

SELECT mode, COUNT(mode) FROM payment GROUP BY mode;

-- General Order of Write Queries
-- SELECT columns
-- FROM table_name
-- WHERE condition
-- GROUP BY column
-- HAVING condition -> ye kewal us condtion pr apply hoga jispr data group kiya gya ho
-- ORDER BY columns ACS/DECS 


-- Table related Queries
-- Update (to update existing rows)


-- Practice By chat babaa

CREATE DATABASE practice;
USE practice;
CREATE TABLE employees(
	emp_id INT PRIMARY KEY,
    emp_name VARCHAR(50),
    dept VARCHAR(50),
    salery INT,
    city VARCHAR(100)
);

INSERT INTO employees (emp_id, emp_name, dept, salery, city) VALUES
(1, "amit", "HR", 25000, "delhi"),
(2, "neha", "IT", 40000, "mumbai"),
(3, 'Rahul', 'Finance', 35000, 'Delhi'),
(4, 'Priya', 'IT', 42000, 'Bangalore'),
(5, 'Ravi', 'HR', 28000, 'Mumbai'),
(6, 'Sonam', 'Finance', 30000, 'Delhi');


-- Sabhi employees ka record dikhayo.
SELECT * FROM employees;

-- Sirf emp_name aur dept dikhayo.
SELECT emp_name, dept FROM employees;

-- Unique city ka list nikalo.
SELECT  DISTINCT city, COUNT(emp_name)  FROM employees GROUP BY city;

-- Employees ko salary ke descending order me arrange karo.
SELECT * FROM employees ORDER BY salery ASC;

-- Sirf top 3 highest salary wale employees ka record nikalo.
SELECT * FROM employees ORDER BY salery ASC LIMIT 3;

-- Filtering
-- Sirf un employees ka record nikalo jinki salary 30000 se zyada hai.
SELECT * FROM employees WHERE salery > 30000;

-- Employees ka record nikalo jinki salary 30000 se 40000 ke beech hai.
SELECT * FROM employees WHERE salery BETWEEN 30000 AND 40000;

-- Employees ka record nikalo jo "Delhi" ya "Mumbai" city me kaam karte hain.
SELECT * FROM employees WHERE city IN("mumbai","Delhi");

-- Employees ka record nikalo jo "HR" department me nahi hain.
SELECT * FROM employees WHERE dept NOT IN ("HR");

-- Sirf un employees ka naam nikalo jinka naam "R" se start hota hai.
SELECT * FROM employees WHERE emp_name LIKE("R");  --  ye nhi hua 

-- 🔵 Aggregate Functions
-- Sabhi employees ki total salary nikalo.
SELECT SUM(salery) FROM employees;

-- Average salary nikalo.
SELECT AVG(salery) FROM employees;

-- Minimum aur Maximum salary dikhayo.
SELECT MIN(salery), MAX(salery) FROM employees;

-- Total employees ki ginti nikalo.
SELECT COUNT(emp_name) FROM employees;

-- IT department me kitni salary ka total hai?
SELECT dept, SUM(salery) FROM employees WHERE dept IN ("IT");

-- 🟣 Group By
-- Har department ke employees ki ginti nikalo.
SELECT dept, COUNT(emp_name) FROM employees GROUP BY dept;

-- Har department ki average salary nikalo.
SELECT dept, AVG(salery) FROM employees GROUP BY dept;

-- Sirf un departments ko dikhayo jaha employees 2 se zyada hain.
SELECT dept FROM employees GROUP BY dept;













