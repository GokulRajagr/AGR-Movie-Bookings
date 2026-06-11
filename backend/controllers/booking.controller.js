const db = require('../database/db');

exports.bookTicket = (req, res) => {

    const {
        username,
        movie,
        theatre,
        date,
        tickets,
        seat
    } = req.body;

    const amount = tickets * 150;

    const seats = seat.split(',');

    const checkSql = `
        SELECT seat
        FROM bookings
        WHERE movie = ?
        AND theatre = ?
        AND show_date = ?
    `;

    db.query(
        checkSql,
        [movie, theatre, date],
        (err, rows) => {

            if (err) {
                return res.status(500).json(err);
            }

            const bookedSeats = [];

            rows.forEach(row => {

                if (row.seat) {

                    row.seat
                        .split(',')
                        .forEach(s =>
                            bookedSeats.push(s.trim())
                        );

                }

            });

            const duplicateSeat =
                seats.find(
                    s => bookedSeats.includes(s)
                );

            if (duplicateSeat) {

                return res.status(400).json({
                    message:
                    'Seat already booked: ' +
                    duplicateSeat
                });

            }

            const insertSql = `
                INSERT INTO bookings
                (
                    username,
                    movie,
                    theatre,
                    show_date,
                    tickets,
                    seat,
                    amount
                )
                VALUES (?,?,?,?,?,?,?)
            `;

            db.query(
                insertSql,
                [
                    username,
                    movie,
                    theatre,
                    date,
                    tickets,
                    seat,
                    amount
                ],
                (err2) => {

                    if (err2) {

                        console.log(err2);

                        return res.status(500).json({
                            message: 'Booking Failed'
                        });

                    }

                    res.json({
                        message: 'Ticket Booked Successfully',
                        amount: amount
                    });

                }
            );

        }
    );

};

exports.getUserBookings = (req, res) => {

    const username = req.params.username;

    db.query(
        'SELECT * FROM bookings WHERE username = ?',
        [username],
        (err, result) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json(result);

        }
    );

};

exports.getBookedSeats = (req, res) => {

    const {
        movie,
        theatre,
        date
    } = req.query;

    const sql = `
        SELECT seat
        FROM bookings
        WHERE movie = ?
        AND theatre = ?
        AND show_date = ?
    `;

    db.query(
        sql,
        [movie, theatre, date],
        (err, result) => {

            if (err) {
                return res.status(500).json(err);
            }

            const bookedSeats = [];

            result.forEach(row => {

                if (row.seat) {

                    row.seat
                        .split(',')
                        .forEach(s =>
                            bookedSeats.push(s.trim())
                        );

                }

            });

            res.json(bookedSeats);

        }
    );

};