import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { ShopService } from './services/shop.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  template: `
    <header class="navbar">
      <div class="navbar-brand">
        <span class="logo">⚡ TechShop</span>
      </div>
      <nav class="navbar-nav">
        <a routerLink="/products" class="nav-link" id="nav-products">Products</a>
        <a routerLink="/cart" class="nav-link cart-link" id="nav-cart">
          🛒 Cart
          @if (shopService.cartCount > 0) {
            <span class="cart-badge" id="cart-count">{{ shopService.cartCount }}</span>
          }
        </a>
      </nav>
    </header>
    <main class="main-content">
      <router-outlet />
    </main>
  `,
  styles: [`
    .navbar {
      background: linear-gradient(135deg, #1a1a2e, #16213e);
      color: white;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 2rem;
      height: 64px;
      box-shadow: 0 2px 10px rgba(0,0,0,0.3);
      position: sticky;
      top: 0;
      z-index: 100;
    }
    .logo {
      font-size: 1.5rem;
      font-weight: 700;
      letter-spacing: 1px;
    }
    .navbar-nav {
      display: flex;
      gap: 1.5rem;
      align-items: center;
    }
    .nav-link {
      color: #ccc;
      font-size: 1rem;
      padding: 0.4rem 0.8rem;
      border-radius: 6px;
      transition: all 0.2s;
    }
    .nav-link:hover {
      color: white;
      background: rgba(255,255,255,0.1);
    }
    .cart-link {
      display: flex;
      align-items: center;
      gap: 0.4rem;
      position: relative;
    }
    .cart-badge {
      background: #e94560;
      color: white;
      border-radius: 50%;
      width: 20px;
      height: 20px;
      font-size: 0.75rem;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: bold;
    }
    .main-content {
      max-width: 1200px;
      margin: 0 auto;
      padding: 2rem 1rem;
    }
  `]
})
export class AppComponent {
  constructor(public shopService: ShopService) {}
}
