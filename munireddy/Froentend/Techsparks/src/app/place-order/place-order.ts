import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { OrderService } from '../services/order';
@Component({
  selector: 'app-place-order',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './place-order.html'
})
export class PlaceOrder {

  order = {
    customerName: '',
    email: '',
    productId: 1,
    quantity: 1,
    amount: 500
  };

  constructor(private service: OrderService) {}

  submit() {
    this.service.placeOrder(this.order).subscribe({
      next: res => alert(res),
      error: err => alert(err.error)
    });
  }
}
