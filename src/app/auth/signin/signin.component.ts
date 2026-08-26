import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from '../auth.service';
import { CartService } from 'src/app/product/cart.service';

@Component({
  selector: 'app-signin',
  templateUrl: './signin.component.html',
  styleUrls: ['./signin.component.css']
})
export class SigninComponent implements OnInit {

  constructor(private router: Router, private toastr: ToastrService, private service: AuthService, private cartService: CartService) { }
  email = '';
  password = '';
  ngOnInit(): void {
  }

  onSignin() {
    if (this.email.length === 0) {
      this.toastr.warning('Please,Enter email');
    }
    else if (this.password.length === 0) {
      this.toastr.warning('Please, Enter password');
    }
    else {
      this.service.userSignin(this.email, this.password)
        .subscribe(response => {

          sessionStorage.token = response.tokenValue;
          sessionStorage.userId = response.userId;
          this.cartService.getCart().subscribe(cartResponse => {
            sessionStorage.cart = JSON.stringify(cartResponse);
          });
          this.toastr.success('Welcome to Mystore');
          this.router.navigate(['/home']);
          this.service.nextLoggedInValue(true);

        }, error => {
          this.toastr.error('Signin Failed');
        });

    }
  }


  onSignup() {
    // console.log('in signup function')
    this.router.navigate(['/auth/signup']);
  }

}
