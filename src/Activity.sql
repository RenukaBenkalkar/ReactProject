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