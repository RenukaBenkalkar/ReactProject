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
    userId INT NULL, -- Optional: guests can plan without an account.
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
    trips_id INT NOT NULL, 
    FOREIGN KEY (trips_id)
    REFERENCES trips(id),

    FOREIGN KEY (user_id) 
    REFERENCES users(id)
);

CREATE TABLE activities (
    id INT AUTO_INCREMENT PRIMARY KEY,
    trips_id INT NOT NULL,
    event_id VARCHAR(100),
    event_name VARCHAR(255),
    event_venue VARCHAR(255),
    event_date VARCHAR(100),

    FOREIGN KEY (trips_id)
        REFERENCES trips(id)
);