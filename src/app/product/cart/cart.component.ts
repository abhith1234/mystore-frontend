import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { CartService } from '../cart.service';
import { error } from 'console';
import { environment } from 'src/environments/environment';
import { Subject, Subscription } from 'rxjs';
import { debounceTime } from 'rxjs/operators';
import { UserService } from 'src/app/user/user.service';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent implements OnInit, OnDestroy {
  cartProducts = [];
  totalCartPrice = 0;
  totalProducts = 0;
  s3Url = environment.s3BaseUrl;
  private cartUpdate$ = new Subject<any>();
  private subscription!: Subscription;
  addresses = [];
  deliveryAddress = null;
  constructor(private toastr: ToastrService, private service: CartService, private router: Router, private userService: UserService) { }

  ngOnInit(): void {
    this.loadAddresses();
    this.loadCart();
    this.subscription = this.cartUpdate$.pipe(
      debounceTime(1000)
    ).subscribe((cartProduct) => {
      this.processCartBackendUpdate(cartProduct);
    });
  }

  onBuyNow() {
    if (!this.deliveryAddress) {
      this.toastr.warning('Please select a delivery address');
      return;
    }
    this.service.createOrder(this.convertAddressToString(this.deliveryAddress))
      .subscribe(response => {
        this.service.initialPayment(response.id)
          .subscribe(paymentResponse => {
            this.toastr.success('Order placed successfully');
            window.location.href = paymentResponse;
          }, paymentError => {
            this.toastr.error('Error initializing payment');
          });
      }, error => {
        this.toastr.error('Error placing order');
      });
  }

  convertAddressToString(address) {
    return `${address.street}, ${address.city}, ${address.state}, ${address.country}, ${address.zipCode}`;
  }

  loadAddresses() {
    this.userService.getUserAddresses()
      .subscribe(response => {
        this.addresses = response;
      }, error => {
        this.toastr.error('Error loading addresses');
      });
  }

  loadCart() {
    this.service.getCart()
      .subscribe(response => {

        this.cartProducts = [];
        this.totalProducts = response.items?.length;

        for (const item of response.items) {
          this.cartProducts.push({ ...item.product, totalPrice: item.product.price * item.quantity, quantity: item.quantity, cartItemId: item.id });
          this.totalCartPrice += item.product.price * item.quantity;
        }
      }, error => {
        this.toastr.error('Error loading cart');
      });
  }

  updateCartItem(cartProduct) {
    this.service.updateCartItem(cartProduct.cartItemId, cartProduct.quantity)
      .subscribe(response => {
        this.toastr.success('Cart updated successfully');
        cartProduct.totalPrice = cartProduct.price * cartProduct.quantity;
        this.totalCartPrice = this.cartProducts.reduce((total, product) => total + product.totalPrice, 0);
      }, error => {
        this.toastr.error('Error updating cart');
      });
  }

  deleteCartItem(cartProduct) {
    this.service.deleteCartItem(cartProduct.cartItemId)
      .subscribe(response => {
        this.toastr.success('Item removed from cart');
        this.cartProducts = this.cartProducts.filter(product => product.cartItemId !== cartProduct.cartItemId);
        this.totalProducts = this.cartProducts.length;
        this.totalCartPrice = this.cartProducts.reduce((total, product) => total + product.totalPrice, 0);
      }, error => {
        this.toastr.error('Error removing item from cart');
      });
  }

  onEdit(cartProduct: any, quantityChange: number) {
    cartProduct.quantity += quantityChange;
    this.cartUpdate$.next(cartProduct);
  }


  private processCartBackendUpdate(cartProduct: any) {
    if (cartProduct.quantity < 1) {
      this.deleteCartItem(cartProduct);
    } else {
      this.updateCartItem(cartProduct);
    }
  }

  onContinueShopping() {
    this.router.navigate(['/home/product/gallery']);

  }

  ngOnDestroy() {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }

}
