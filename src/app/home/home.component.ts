import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { UserService } from '../user/user.service';
import { AuthService } from '../auth/auth.service';
import { error } from 'console';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {

  constructor(private router: Router, private authService: AuthService) { }
  isLoggedIn = false;
  ngOnInit(): void {
    this.authService.GetLoggedInSubject().subscribe((isLoggedIn) => this.isLoggedIn = isLoggedIn);
    this.authService.validate().subscribe(response => {
      if (response) {
        this.isLoggedIn = true;
      }
      else {
        sessionStorage.removeItem('token');
        sessionStorage.removeItem('userId');
        this.authService.nextLoggedInValue(false);
      }
    },
      error => {
        sessionStorage.removeItem('token');
        sessionStorage.removeItem('userId');
        this.authService.nextLoggedInValue(false);
      });
  }

  onLogout() {
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('user_name');
    this.router.navigate(['/auth/signin']);
    console.log('in onLogout function');
  }

  onSignUp() {
    this.router.navigate(['/auth/signup']);
  }

  onViewProfile() {
    this.router.navigate(['home/user/profile']);
  }

  onViewAddresses() {
    this.router.navigate(['home/user/address-list']);
  }

}
