
import { Component } from '@angular/core';

@Component({
  selector: 'app-verify-otp',
  templateUrl: './verify-otp.component.html',
  styleUrls: ['./verify-otp.component.scss']
})
export class VerifyOtpComponent {

  email = '';
  otp = '';

  verifyOtp(): void {

    if (this.otp.length !== 6) {
      alert('Please enter a valid 6-digit OTP!');
      return;
    }

    console.log('Email:', this.email);
    console.log('OTP Verification Submitted');
  }
}
