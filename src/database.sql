drop database if exists travel;

CREATE DATABASE travel;

USE travel;

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    fullName VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE,
    password VARCHAR(255) NOT NULL
);

CREATE TABLE trips (
    id INT AUTO_INCREMENT PRIMARY KEY, -- Give each trip its own unique ID
    userId INT NOT NULL, -- Keep track of which user the trip belongs to.
    destination VARCHAR(255) NOT NULL, -- The place the user wants to visit.
    countryCode VARCHAR(255) NOT NULL, -- The country code associated with the location.
    startDate DATE NOT NULL, -- The date the trip is scheduled to start.
    endDate DATE NOT NULL, -- The date the trip is scheduled to end.
    budget DECIMAL(10, 2) NOT NULL, -- The total budget
    FOREIGN KEY (userId) REFERENCES users(id) -- Link the trip to an existing user.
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