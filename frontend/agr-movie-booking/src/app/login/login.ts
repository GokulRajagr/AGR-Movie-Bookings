import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {

  username = '';
  password = '';

  constructor(
    private router: Router,
    private authService: AuthService
  ) {}

  login() {

    if (!this.username || !this.password) {

      alert('Please Enter Username and Password');
      return;

    }

    this.authService.login({

      username: this.username,
      password: this.password

    }).subscribe({

      next: (user: any) => {

        localStorage.setItem(
          'isLoggedIn',
          'true'
        );

        localStorage.setItem(
          'username',
          user.username
        );

        this.router.navigate(
          ['/dashboard']
        );

      },

      error: () => {

        alert(
          'Invalid Username or Password'
        );

      }

    });

  }

  register() {

    this.router.navigate(
      ['/register']
    );

  }

}