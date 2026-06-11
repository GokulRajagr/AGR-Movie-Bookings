const express = require('express');
const router = express.Router();

const bookingController =
require('../controllers/booking.controller');

router.post(
    '/',
    bookingController.bookTicket
);

router.get(
    '/user/:username',
    bookingController.getUserBookings
);

router.get(
    '/seats',
    bookingController.getBookedSeats
);

module.exports = router;