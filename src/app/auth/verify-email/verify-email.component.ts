
import { Component } from '@angular/core';

@Component({
  selector: 'app-verify-email',
  templateUrl: './verify-email.component.html',
  styleUrls: ['./verify-email.component.scss']
})
export class VerifyEmailComponent {

  email = '';

  verifyEmail(): void {
    console.log('Email Verification Requested:', this.email);
  }

  resendVerificationEmail(): void {
    console.log('Verification Email Resend Requested');
  }
}
