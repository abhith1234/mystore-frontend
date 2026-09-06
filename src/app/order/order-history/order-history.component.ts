import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { OrderService } from '../order.service';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-order-history',
  template: `
    <div class="container">
    <h3 class="title">Order history</h3>

    <table class="table table-striped table-hover table-bordered">
        <thead>
            <tr>
                <th>Id</th>
                <!-- <th>Product Image</th> -->
                <th>Product Name</th>
                <th>Product Description</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Transaction Id</th>
                <th>Shipping Adddress</th>
                <th>Status</th>
                <th>Action</th>
            </tr>
        </thead>
        <tbody>
            <tr *ngFor="let orderItem of orderItems">
                <td>{{orderItem.orderId}}</td>
                <!-- <td> <img src="{{s3Url}}{{orderItem.imageUrl}}" height="200px" width="200px" class="card-img-top"
                        alt="..."> </td> -->
                <td>{{orderItem.title}}</td>
                <td>{{orderItem.description}}</td>
                <td>{{orderItem.priceAtPurchase}}</td>
                <td>{{orderItem.quantity}}</td>
                <td>{{orderItem.transactionId}}</td>
                <td>{{orderItem.shippingAddress}}</td>
                <td>
                    <h6
                        [ngClass]="{ 'text-green-500': orderItem.status === 'CONFIRMED', 'text-orange-500': orderItem.status === 'PENDING', 'text-red-500': orderItem.status === 'CANCELLED' }">
                        {{ orderItem.status }}
                    </h6>
                </td>
                <td> <button *ngIf="!['CANCELLED', 'DELIVERED'].includes(orderItem.status)" (click)="onCancelOrder(orderItem.id)" class="btn btn-primary">Cancel Order</button> </td>
            </tr>
        </tbody>
    </table>
</div>
  `,
  styles: [`
    .text-yellow-500 {
      color: yellow;
      font-weight: 500;
    }

    .text-orange-500 {
      color: orange;
      font-weight: 500;
    }

    .text-green-500 {
      color: green;
      font-weight: 500;
    }

    .text-red-500 {
      color: red;
      font-weight: 500;
    }
  `],
})
export class OrderHistoryComponent implements OnInit {
  sessionId: string | null = null;
  orderItems: any[] = [];
  s3Url = environment.s3BaseUrl;
  constructor(private route: ActivatedRoute, private orderService: OrderService) { }

  ngOnInit(): void {

    // 1. Get the session_id from the URL parameters
    this.sessionId = this.route.snapshot.queryParamMap.get('session_id');

    if (this.sessionId) {
      // 2. Send the ID to your backend server to verify payment status securely
      this.orderService.verifyPayment(this.sessionId).subscribe(
        (response: any) => {
          // Handle the response from the backend
          if (response.success) {
            console.log('Payment verified successfully:', response);
            // You can also show a success message to the user or update the UI accordingly
            this.orderItems = this.orderItems.map(item => {
              if (response.orderId === item.orderId) {
                return { ...item, status: 'CONFIRMED' }; // Update the status to 'Paid'
              }
              return item;
            });
          } else {
            console.error('Payment verification failed:', response.message);
            // Handle payment verification failure, e.g., show an error message to the user
            this.orderItems = this.orderItems.map(item => {
              if (response.orderId === item.orderId) {
                return { ...item, status: 'FAILED' }; // Update the status to 'Paid'
              }
              return item;
            });
          }
        },
        (error) => {
          console.error('Error verifying payment:', error);
          // Handle error during the verification process, e.g., show an error message to the user
        }
      );
    }
    this.orderService.getAllOrders().subscribe(
      (response: any) => {
        this.orderItems = this.flattenOrders(response);
      },
      (error) => {
        console.error('Error fetching orders:', error);
        // Handle error during the order retrieval process, e.g., show an error message to the user
      }
    );
  }

  flattenOrders(orders: any[]): any[] {
    return orders.reduce((items, order) => items.concat(order.items.map((item) => ({
        id: item.id,
        orderId: order.id,
        transactionId: order.TransactionId,
        shippingAddress: order.shippingAddress,
        status: order.status,
        imageUrl: item.product.imageUrl,
        description: item.product.description,
        title: item.product.title,
        priceAtPurchase: item.priceAtPurchase,
        quantity: item.quantity,
      }))), []);
  }

  onCancelOrder(orderItemId) {
    this.orderService.cancelOrderItem(orderItemId).subscribe((response) => {
      this.orderItems = this.orderItems.map(item => {
        if (orderItemId === item.id) {
          return { ...item, status: 'CANCELLED' }; // Update the status to 'Paid'
        }
        return item;
      });
    });
  }

}
