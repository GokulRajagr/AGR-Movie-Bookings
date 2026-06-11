import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class BookingService {

  constructor(private http: HttpClient) {}

  bookTicket(data: any) {
    return this.http.post(
      'http://localhost:3000/api/bookings',
      data
    );
  }

  getUserBookings(username: string) {
    return this.http.get(
      `http://localhost:3000/api/bookings/user/${username}`
    );
  }

  getBookedSeats(
    movie: string,
    theatre: string,
    date: string
  ) {
    return this.http.get(
      `http://localhost:3000/api/bookings/seats?movie=${movie}&theatre=${theatre}&date=${date}`
    );
  }

}