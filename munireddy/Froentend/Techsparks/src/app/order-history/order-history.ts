import { Component, OnInit } from '@angular/core';
import { OrderService } from '../services/order';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-order-history',
  standalone: true,   
  imports: [CommonModule], 
  templateUrl: './order-history.html'
})
export class OrderHistory implements OnInit {

  orders: any[] = [];

  constructor(private service: OrderService) {}

  ngOnInit() {
    this.service.getOrders().subscribe((res: any) => {
      this.orders = res;
    });
  }
}
