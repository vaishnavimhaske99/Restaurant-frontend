
import { Component } from '@angular/core';
import { AuthService, RegisterRequest } from '../auth.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss']
})
export class RegisterComponent {

  user: RegisterRequest = {
    fullName: '',
    email: '',
    mobileNumber: '',
    password: ''
  };

  message = '';
  errorMessage = '';
  loading = false;

  constructor(private authService: AuthService) { }

  register(): void {
    this.message = '';
    this.errorMessage = '';
    this.loading = true;

    this.authService.register(this.user).subscribe({
      next: (response) => {
        this.message = response.message;
        this.loading = false;
      },
      error: (error) => {
        this.errorMessage =
          error.error?.error || 'Registration failed!';
        this.loading = false;
      }
    });
  }
}
