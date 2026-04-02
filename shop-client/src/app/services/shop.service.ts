import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs/operators';
import { Product, CartItem } from '../models/models';

@Injectable({ providedIn: 'root' })
export class ShopService {
  private apiUrl = '/api';
  cartItems = signal<CartItem[]>([]);

  constructor(private http: HttpClient) {
    this.loadCart();
  }

  getProducts(category?: string) {
    const url = category
      ? `${this.apiUrl}/products?category=${category}`
      : `${this.apiUrl}/products`;
    return this.http.get<Product[]>(url);
  }

  loadCart() {
    this.http.get<CartItem[]>(`${this.apiUrl}/cart`).subscribe(items => {
      this.cartItems.set(items);
    });
  }

  addToCart(productId: number) {
    return this.http.post<CartItem>(`${this.apiUrl}/cart`, { productId, quantity: 1 }).pipe(
      tap(() => this.loadCart())
    );
  }

  removeFromCart(cartItemId: number) {
    return this.http.delete(`${this.apiUrl}/cart/${cartItemId}`).pipe(
      tap(() => this.loadCart())
    );
  }

  clearCart() {
    return this.http.delete(`${this.apiUrl}/cart`).pipe(
      tap(() => this.cartItems.set([]))
    );
  }

  get cartCount() {
    return this.cartItems().reduce((sum, item) => sum + item.quantity, 0);
  }

  get cartTotal() {
    return this.cartItems().reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  }
}
