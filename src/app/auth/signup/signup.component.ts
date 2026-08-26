import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css']
})
export class SignupComponent implements OnInit {
  name = '';
  email = '';
  password = '';
  confirmPassword = '';
  constructor(private router: Router, private toastr: ToastrService, private service: AuthService) { }

  ngOnInit(): void {
  }
  onSignup() {
    if (this.name.length === 0) {
      this.toastr.warning('Please enter Name');
    }
    else if (this.email.length === 0) {
      this.toastr.warning('Email is mandatory');
    }
    else if (this.password.length === 0) {
      this.toastr.warning('Please, Enter password');
    }
    else if (this.confirmPassword.length === 0) {
      this.toastr.warning('Please,enter confirm password');
    }
    else if (!(this.password === this.confirmPassword)) {
      this.toastr.warning('password and confirm password are not matching');
    }
    else {
      this.service.userSignup(this.name, this.email, this.password)
        .subscribe(response => {
          this.router.navigate(['/auth/signin']);
          this.toastr.success('Signup Successfull');
        },
          error => {
            this.toastr.error('Signup Failed');
          });
    }
  }


  onSignin() {
    this.router.navigate(['/auth/signin']);
  }
}
