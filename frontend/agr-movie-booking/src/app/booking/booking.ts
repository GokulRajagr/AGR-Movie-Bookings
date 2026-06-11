import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { BookingService } from '../services/booking';

@Component({
  selector: 'app-booking',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './booking.html',
  styleUrl: './booking.css'
})
export class Booking {

  movie = '';
  theatre = '';
  date = new Date().toISOString().split('T')[0];

  tickets = 1;

  pricePerTicket = 150;

  seats: string[] = [
    'A1','A2','A3','A4','A5',
    'B1','B2','B3','B4','B5',
    'C1','C2','C3','C4','C5'
  ];

  selectedSeats: string[] = [];

  bookedSeats: string[] = [];

  constructor(
    private bookingService: BookingService
  ) {}

  get totalAmount(): number {

    return this.tickets * this.pricePerTicket;

  }

  loadBookedSeats() {

    if (
      !this.movie ||
      !this.theatre ||
      !this.date
    ) {
      return;
    }

    this.bookingService
      .getBookedSeats(
        this.movie,
        this.theatre,
        this.date
      )
      .subscribe((data: any) => {

        this.bookedSeats = data;

      });

  }

  isBooked(seat: string) {

    return this.bookedSeats.includes(seat);

  }

  isSelected(seat: string) {

    return this.selectedSeats.includes(seat);

  }

  selectSeat(seat: string) {

    if (this.isBooked(seat)) {
      return;
    }

    const index =
      this.selectedSeats.indexOf(seat);

    if (index > -1) {

      this.selectedSeats.splice(
        index,
        1
      );

    } else {

      if (
        this.selectedSeats.length >=
        this.tickets
      ) {

        alert(
          'You can select only ' +
          this.tickets +
          ' seat(s)'
        );

        return;
      }

      this.selectedSeats.push(seat);

    }

  }

  bookTicket() {

    if (
      this.selectedSeats.length !==
      this.tickets
    ) {

      alert(
        'Please select exactly ' +
        this.tickets +
        ' seat(s)'
      );

      return;
    }

    const data = {

      username:
      localStorage.getItem('username'),

      movie: this.movie,
      theatre: this.theatre,
      date: this.date,
      tickets: this.tickets,

      seat:
      this.selectedSeats.join(',')

    };

    this.bookingService
      .bookTicket(data)
      .subscribe({

        next: (response: any) => {

          alert(
            'Ticket Booked Successfully\n\n' +
            'Total Amount: ₹' +
            response.amount
          );

          this.selectedSeats = [];

          this.tickets = 1;

          this.loadBookedSeats();

        },

        error: (err: any) => {

          alert(
            err.error.message
          );

        }

      });

  }

}