AGR MOVIE BOOKING SYSTEM
PROJECT DOCUMENTATION
1. Introduction
AGR Movie Booking System is a full-stack web application developed using Angular, Node.js, Express.js, and MySQL. The application enables users to register, log in, book movie tickets, select seats, and view their booking history. The system also prevents duplicate seat bookings and maintains separate booking records for each user.
The project was developed to understand the concepts of frontend development, backend API development, database connectivity, and full-stack application architecture.

2. Objective
The primary objective of this project is to provide an online movie ticket booking platform that allows users to easily reserve seats and manage their bookings.
The objectives include:
• User Registration and Login
• Movie Ticket Booking
• Seat Selection
• Booking History Management
• Duplicate Seat Prevention
• Database Integration
• User-Friendly Interface
3. Technology Stack
Frontend Technologies:
• Angular
• HTML
• CSS
• TypeScript
Backend Technologies:
• Node.js
• Express.js
Database:
• MySQL
Development Tools:
• Visual Studio Code
• MySQL Workbench
• GitHub
4. System Architecture
The application follows a three-tier architecture.
User Interface Layer:
The frontend is developed using Angular and provides interaction between the user and the application.
Application Layer:
The backend is developed using Node.js and Express.js. It handles business logic and API requests.
Database Layer:
MySQL is used to store user details and booking information.
Data Flow:
User ? Angular Frontend ? Node.js Backend ? MySQL Database

5. Project Modules
User Registration Module
This module allows new users to create an account using a username and password.
Features:
• New account creation
• Data storage in MySQL database
• Validation of registration details
Login Module
This module allows registered users to log into the system.
Features:
• Username verification
• Password verification
• Invalid login detection
• User session management using localStorage
Dashboard Module
The dashboard acts as the main navigation page after successful login.
Features:
• Book Ticket option
• Booking History option
• Logout functionality
Ticket Booking Module
This module enables users to book movie tickets.
Features:
• Movie Selection
• Theatre Selection
• Date Selection
• Ticket Quantity Selection
• Seat Selection
The system calculates the ticket amount automatically.
Ticket Price = ?150 per ticket
Total Amount = Number of Tickets × ?150
Seat Selection Module
This module allows users to select available seats.




Features:
• Available seats display
• Selected seats display
• Already booked seats display in red color
• Prevention of duplicate seat booking
The system checks existing bookings before confirming a new booking
Booking History Module
This module displays booking records for the currently logged-in user.
Features:
• User-specific booking history
• Movie details display
• Theatre details display
• Show date display
• Seat information display
• Amount display
Each user can view only their own bookings.
6. Database Design
Users Table
This table stores user account information.
Fields:
• id
• username
• password
Bookings Table
This table stores booking information.
Fields:
• id
• username
• movie
• theatre
• show_date
• tickets
• seat
• amount
7. API Endpoints
Authentication APIs
Register User
POST /api/auth/register
Purpose:
Creates a new user account.
Login User
POST /api/auth/login
Purpose:
Validates user credentials and allows login.
Booking APIs
Book Ticket
POST /api/bookings
Purpose:
Stores booking details in the database.
Get User Bookings
GET /api/bookings/user/:username
Purpose:
Returns booking history for the logged-in user.
Get Booked Seats
GET /api/bookings/seats
Purpose:
Returns seats already booked for a particular movie, theatre, and date.

8. Features Implemented
The following features were successfully implemented:
• User Registration
• User Login
• Dashboard Navigation
• Movie Selection
• Theatre Selection
• Date Selection
• Seat Selection
• Ticket Booking
• Booking History
• Amount Calculation
• User-wise Booking History
• Duplicate Seat Prevention
• Responsive User Interface
• Background Images and Styling

9. Challenges Faced During Development
Duplicate Seat Booking Issue
Problem:
Multiple users could select the same seat.
Solution:
The backend checks previously booked seats before inserting new booking records.
User-wise Booking History Issue
Problem:
All users could view all booking records.
Solution:
A username column was added to the bookings table and booking history was filtered based on the logged-in username.
Database Field Length Issue
Problem:
The seat column size was too small, causing booking failures when multiple seats were selected.
Solution:
The database field size was increased to support multiple seat values.

10. Testing
The application was tested for the following scenarios:
• User Registration Testing
• User Login Testing
• Ticket Booking Testing
• Seat Validation Testing
• Booking History Testing
• Database Connectivity Testing
• Duplicate Seat Booking Testing
All modules were tested successfully and produced the expected results.
11. Future Enhancements
The following features can be added in future versions:
• Online Payment Gateway Integration
• Email Notifications
• Admin Dashboard
• Movie Timings and Scheduling
• Seat Categories (Gold, Silver, Platinum)
• JWT Authentication
• Cloud Deployment
• Mobile Application Version
12. Conclusion
AGR Movie Booking System successfully demonstrates a complete full-stack web application using Angular, Node.js, Express.js, and MySQL. The project provides real-world functionality including user authentication, movie ticket booking, seat management, booking history tracking, and database integration.
This project helped in gaining practical knowledge of frontend development, backend development, REST API creation, database management, and full-stack application development. It also improved problem-solving skills and understanding of software development practices.

Developed By
Gokul Raj A
Bachelor of Engineering – Computer Science and Engineering
Technologies Used:
Angular | Node.js | Express.js | MySQL | HTML | CSS | TypeScript | JavaScript
Project Name:
AGR Movie Booking System

