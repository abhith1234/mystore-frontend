import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {

  constructor(private router: Router) { }

  ngOnInit(): void {
  }

  onLogout() {
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('user_name');
    this.router.navigate(['/auth/signin']);
    console.log('in onLogout function');
  }

  onViewProfile() {
    this.router.navigate(['home/user/profile']);
  }

  onViewAddresses() {
    this.router.navigate(['home/user/address-list']);
  }

}
