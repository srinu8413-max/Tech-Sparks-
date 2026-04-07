import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class OrderService {

  private api = 'http://localhost:5059/api/order6333332';

  constructor(private http: HttpClient) {}

  placeOrder(order: any): Observable<any> {
    return this.http.post(this.api, order);
  }

  getOrders(): Observable<any[]> {
    return this.http.get<any[]>(this.api);
  }
}
