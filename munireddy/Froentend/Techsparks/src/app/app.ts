import { Component } from '@angular/core';
import { PlaceOrder } from './place-order/place-order';
import { OrderHistory } from './order-history/order-history';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [PlaceOrder, OrderHistory],
  template: `
    <h1>Order System</h1>
    <app-place-order></app-place-order>
    <hr>
    <app-order-history></app-order-history>
  `
})
export class App {}
