import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BookingService } from '../services/booking';
import { Router } from '@angular/router';

@Component({
  selector: 'app-history',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './history.html',
  styleUrls: ['./history.css']
})
export class History implements OnInit {

  bookings: any[] = [];

  constructor(
    private bookingService: BookingService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadHistory();
  }

  goToDashboard() {
    this.router.navigate(['/dashboard']);
  }

  loadHistory(): void {

    const username =
      localStorage.getItem('username');

    if (!username) {

      alert('User not found');
      return;

    }

    this.bookingService
      .getUserBookings(username)
      .subscribe({

        next: (data: any) => {

          alert(
            'Records Found: ' +
            data.length
          );

          this.bookings = data;

        },

        error: (err) => {

          console.log(err);

          alert(
            'Unable to load booking history'
          );

        }

      });

  }

}