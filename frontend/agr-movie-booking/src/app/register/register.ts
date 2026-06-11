import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../services/auth';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, RouterModule],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class RegisterComponent {

  username = '';
  password = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  register() {

    const data = {
      username: this.username,
      password: this.password
    };

    this.authService.register(data).subscribe({
      next: (res: any) => {
        alert('Account Created Successfully');
        this.router.navigate(['/login']);
      },
      error: (err) => {
        alert('Registration Failed');
        console.log(err);
      }
    });

  }

}