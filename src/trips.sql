-- Stores the details entered on the trip planning page

-- Use the database Renuka created
USE travel;

CREATE TABLE trips (
    id INT AUTO_INCREMENT PRIMARY KEY, -- Give each trip its own unique ID
    userId INT NOT NULL, -- Keep track of which user the trip belongs to.
    destination VARCHAR(255) NOT NULL, -- The place the user wants to visit.
    startDate DATE NOT NULL, -- The date the trip is scheduled to start.
    endDate DATE NOT NULL, -- The date the trip is scheduled to end.
    budget DECIMAL(10, 2) NOT NULL, -- The total budget
    FOREIGN KEY (userId) REFERENCES users(id) -- Link the trip to an existing user.
);

