-- Safiya - manual checks for the trips table.
-- Run each statement separately in DBeaver.

USE travel;

-- Add a made-up user so I can test saving a trip.
-- Run this INSERT once. Skip it if this test user already exists.
-- The password is a test placeholder, not a working login.
INSERT INTO users (fullName, email, password)
VALUES (
    'Safiya Test',
    'safiya.trip.test@example.com',
    'TEST_ONLY_NOT_A_LOGIN_HASH'
);

-- Check that the test user was saved and find their ID.
-- Expected result: one row showing Safiya Test and their ID.
SELECT id, fullName, email
FROM users
WHERE email = 'safiya.trip.test@example.com';

-- Next: add checks for saving and reading a trip.
-- Check the trip created by our Postman request.
SELECT
    id,
    userId,
    destination,
    countryCode,
    startDate,
    endDate,
    budget
FROM travel.trips
WHERE id = 1;