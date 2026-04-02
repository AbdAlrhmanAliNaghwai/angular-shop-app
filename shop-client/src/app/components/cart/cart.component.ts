import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ShopService } from '../../services/shop.service';
import { CartItem } from '../../models/models';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="page-header">
      <h1 id="cart-title">Shopping Cart</h1>
      @if (shopService.cartItems().length > 0) {
        <p class="subtitle">{{ shopService.cartCount }} item(s) in your cart</p>
      }
    </div>

    @if (shopService.cartItems().length === 0) {
      <div class="empty-cart" id="empty-cart">
        <div class="empty-icon">🛒</div>
        <h2>Your cart is empty</h2>
        <p>Add some electronics to get started!</p>
        <a routerLink="/products" class="btn-primary" id="btn-continue-shopping">Browse Products</a>
      </div>
    } @else {
      <div class="cart-layout">
        <div class="cart-items" id="cart-items-list">
          @for (item of shopService.cartItems(); track item.id) {
            <div class="cart-item" [id]="'cart-item-' + item.id" [attr.data-testid]="'cart-item'">
              <img [src]="item.product.imageUrl" [alt]="item.product.name" class="item-image" />
              <div class="item-details">
                <h3 class="item-name" [id]="'cart-item-name-' + item.id">{{ item.product.name }}</h3>
                <p class="item-category">{{ item.product.category }}</p>
                <p class="item-price">\${{ item.product.price.toFixed(2) }} each</p>
                <p class="item-quantity">Qty: {{ item.quantity }}</p>
              </div>
              <div class="item-actions">
                <span class="item-subtotal">\${{ (item.product.price * item.quantity).toFixed(2) }}</span>
                <button
                  class="btn-remove"
                  [id]="'remove-item-' + item.id"
                  [attr.data-testid]="'remove-from-cart'"
                  (click)="removeItem(item)"
                  [disabled]="removingItemId === item.id">
                  {{ removingItemId === item.id ? '...' : '🗑 Remove' }}
                </button>
              </div>
            </div>
          }
        </div>

        <div class="cart-summary" id="cart-summary">
          <h2>Order Summary</h2>
          <div class="summary-row">
            <span>Items ({{ shopService.cartCount }})</span>
            <span id="cart-total">\${{ shopService.cartTotal.toFixed(2) }}</span>
          </div>
          <div class="summary-row summary-shipping">
            <span>Shipping</span>
            <span class="free-shipping">FREE</span>
          </div>
          <div class="summary-divider"></div>
          <div class="summary-row summary-total">
            <span>Total</span>
            <span id="cart-grand-total">\${{ shopService.cartTotal.toFixed(2) }}</span>
          </div>
          <button class="btn-checkout" id="btn-checkout" (click)="checkout()">
            Proceed to Checkout
          </button>
          <button class="btn-clear" id="btn-clear-cart" (click)="clearCart()">
            Clear Cart
          </button>
          <a routerLink="/products" class="btn-continue" id="btn-continue-shopping-2">
            ← Continue Shopping
          </a>
        </div>
      </div>
    }

    @if (checkoutMessage) {
      <div class="checkout-overlay" id="checkout-success">
        <div class="checkout-modal">
          <div class="success-icon">✅</div>
          <h2>Order Placed!</h2>
          <p>Thank you for your purchase. Your order is being processed.</p>
          <button class="btn-primary" (click)="checkoutMessage = false" id="btn-close-modal">Continue Shopping</button>
        </div>
      </div>
    }
  `,
  styles: [`
    .page-header { margin-bottom: 1.5rem; }
    .page-header h1 { font-size: 2rem; font-weight: 700; color: #1a1a2e; }
    .subtitle { color: #666; margin-top: 0.25rem; }

    .empty-cart {
      text-align: center;
      padding: 4rem 2rem;
      background: white;
      border-radius: 12px;
    }
    .empty-icon { font-size: 4rem; margin-bottom: 1rem; }
    .empty-cart h2 { font-size: 1.5rem; margin-bottom: 0.5rem; color: #1a1a2e; }
    .empty-cart p { color: #777; margin-bottom: 1.5rem; }

    .cart-layout {
      display: grid;
      grid-template-columns: 1fr 320px;
      gap: 1.5rem;
      align-items: start;
    }
    @media (max-width: 768px) {
      .cart-layout { grid-template-columns: 1fr; }
    }

    .cart-item {
      background: white;
      border-radius: 12px;
      padding: 1rem;
      display: flex;
      gap: 1rem;
      align-items: center;
      margin-bottom: 1rem;
      box-shadow: 0 2px 8px rgba(0,0,0,0.06);
    }
    .item-image {
      width: 90px;
      height: 70px;
      object-fit: cover;
      border-radius: 8px;
      flex-shrink: 0;
    }
    .item-details { flex: 1; }
    .item-name { font-weight: 600; color: #1a1a2e; margin-bottom: 0.2rem; }
    .item-category { font-size: 0.8rem; color: #999; }
    .item-price { font-size: 0.9rem; color: #555; }
    .item-quantity { font-size: 0.85rem; color: #777; }

    .item-actions {
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 0.5rem;
    }
    .item-subtotal { font-size: 1.1rem; font-weight: 700; color: #e94560; }
    .btn-remove {
      background: none;
      border: 1px solid #ffcdd2;
      color: #e94560;
      padding: 0.3rem 0.8rem;
      border-radius: 6px;
      cursor: pointer;
      font-size: 0.82rem;
      transition: all 0.2s;
    }
    .btn-remove:hover:not(:disabled) { background: #ffebee; }
    .btn-remove:disabled { opacity: 0.5; cursor: not-allowed; }

    .cart-summary {
      background: white;
      border-radius: 12px;
      padding: 1.5rem;
      box-shadow: 0 2px 8px rgba(0,0,0,0.06);
      position: sticky;
      top: 80px;
    }
    .cart-summary h2 { font-size: 1.2rem; font-weight: 700; margin-bottom: 1rem; color: #1a1a2e; }
    .summary-row {
      display: flex;
      justify-content: space-between;
      margin-bottom: 0.75rem;
      font-size: 0.95rem;
      color: #555;
    }
    .free-shipping { color: #4caf50; font-weight: 600; }
    .summary-divider { border-top: 1px solid #eee; margin: 0.75rem 0; }
    .summary-total { font-size: 1.1rem; font-weight: 700; color: #1a1a2e; }

    .btn-primary, .btn-checkout {
      display: block;
      width: 100%;
      background: #e94560;
      color: white;
      border: none;
      padding: 0.85rem;
      border-radius: 8px;
      font-size: 1rem;
      font-weight: 600;
      cursor: pointer;
      text-align: center;
      margin-top: 1rem;
      transition: background 0.2s;
    }
    .btn-primary:hover, .btn-checkout:hover { background: #c73652; }

    .btn-clear {
      display: block;
      width: 100%;
      background: white;
      color: #e94560;
      border: 1px solid #e94560;
      padding: 0.75rem;
      border-radius: 8px;
      font-size: 0.9rem;
      cursor: pointer;
      text-align: center;
      margin-top: 0.75rem;
      transition: all 0.2s;
    }
    .btn-clear:hover { background: #ffebee; }

    .btn-continue {
      display: block;
      text-align: center;
      margin-top: 0.75rem;
      color: #777;
      font-size: 0.9rem;
    }
    .btn-continue:hover { color: #1a1a2e; }

    .checkout-overlay {
      position: fixed;
      inset: 0;
      background: rgba(0,0,0,0.5);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 999;
    }
    .checkout-modal {
      background: white;
      border-radius: 16px;
      padding: 3rem 2rem;
      text-align: center;
      max-width: 400px;
      width: 90%;
    }
    .success-icon { font-size: 3rem; margin-bottom: 1rem; }
    .checkout-modal h2 { font-size: 1.5rem; margin-bottom: 0.5rem; color: #1a1a2e; }
    .checkout-modal p { color: #777; margin-bottom: 1.5rem; }
  `]
})
export class CartComponent {
  removingItemId: number | null = null;
  checkoutMessage = false;

  constructor(public shopService: ShopService) {}

  removeItem(item: CartItem) {
    this.removingItemId = item.id;
    this.shopService.removeFromCart(item.id).subscribe({
      next: () => { this.removingItemId = null; },
      error: () => { this.removingItemId = null; }
    });
  }

  clearCart() {
    this.shopService.clearCart().subscribe();
  }

  checkout() {
    this.shopService.clearCart().subscribe(() => {
      this.checkoutMessage = true;
    });
  }
}
