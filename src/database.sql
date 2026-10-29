drop database if exists travel;

CREATE DATABASE travel;

USE travel;

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    fullName VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE,
    password VARCHAR(255) NOT NULL
);

CREATE TABLE expenses (
    id INT AUTO_INCREMENT PRIMARY KEY, 
    description VARCHAR (255) NOT NULL,
    amount DECIMAL(10,2) NOT NULL,
    category VARCHAR(50) NOT NULL,
    user_id INT NOT NULL, 
    --foreign key to trips(id) will be added once trips table created
    trip_id INT,
    FOREIGN KEY (user_id) 
    REFERENCES users(id)
);