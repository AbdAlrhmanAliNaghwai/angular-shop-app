import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ShopService } from '../../services/shop.service';
import { Product } from '../../models/models';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="page-header">
      <h1 id="page-title">Electronics Store</h1>
      <p class="subtitle">{{ filteredProducts.length }} products available</p>
    </div>

    <div class="filter-bar">
      <button
        *ngFor="let cat of categories"
        class="filter-btn"
        [class.active]="selectedCategory === cat"
        (click)="filterByCategory(cat)"
        [id]="'filter-' + cat.toLowerCase().replace(' ', '-')">
        {{ cat }}
      </button>
    </div>

    <div class="toast-container">
      @if (toastMessage) {
        <div class="toast" id="toast-message">{{ toastMessage }}</div>
      }
    </div>

    <div class="products-grid" id="products-grid">
      @for (product of filteredProducts; track product.id) {
        <div class="product-card" [id]="'product-' + product.id" [attr.data-testid]="'product-card'">
          <div class="product-image-wrapper">
            <img [src]="product.imageUrl" [alt]="product.name" class="product-image" />
            <span class="product-category">{{ product.category }}</span>
          </div>
          <div class="product-info">
            <h3 class="product-name" [id]="'product-name-' + product.id">{{ product.name }}</h3>
            <p class="product-description">{{ product.description }}</p>
            <div class="product-footer">
              <span class="product-price" [id]="'product-price-' + product.id">\${{ product.price.toFixed(2) }}</span>
              <button
                class="btn-add-cart"
                [id]="'add-to-cart-' + product.id"
                [attr.data-testid]="'add-to-cart'"
                (click)="addToCart(product)"
                [disabled]="addingProductId === product.id">
                {{ addingProductId === product.id ? 'Adding...' : '+ Add to Cart' }}
              </button>
            </div>
            <p class="stock-info">{{ product.stock }} in stock</p>
          </div>
        </div>
      }
    </div>
  `,
  styles: [`
    .page-header {
      margin-bottom: 1.5rem;
    }
    .page-header h1 {
      font-size: 2rem;
      font-weight: 700;
      color: #1a1a2e;
    }
    .subtitle {
      color: #666;
      margin-top: 0.25rem;
    }
    .filter-bar {
      display: flex;
      gap: 0.5rem;
      flex-wrap: wrap;
      margin-bottom: 1.5rem;
    }
    .filter-btn {
      padding: 0.4rem 1rem;
      border: 2px solid #ddd;
      border-radius: 20px;
      background: white;
      cursor: pointer;
      font-size: 0.9rem;
      transition: all 0.2s;
    }
    .filter-btn:hover, .filter-btn.active {
      background: #1a1a2e;
      color: white;
      border-color: #1a1a2e;
    }
    .products-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(270px, 1fr));
      gap: 1.5rem;
    }
    .product-card {
      background: white;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 2px 8px rgba(0,0,0,0.08);
      transition: transform 0.2s, box-shadow 0.2s;
    }
    .product-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 8px 20px rgba(0,0,0,0.12);
    }
    .product-image-wrapper {
      position: relative;
    }
    .product-image {
      width: 100%;
      height: 180px;
      object-fit: cover;
      background: #f5f5f5;
    }
    .product-category {
      position: absolute;
      top: 10px;
      left: 10px;
      background: rgba(26,26,46,0.85);
      color: white;
      padding: 0.2rem 0.6rem;
      border-radius: 10px;
      font-size: 0.75rem;
    }
    .product-info {
      padding: 1rem;
    }
    .product-name {
      font-size: 1rem;
      font-weight: 600;
      margin-bottom: 0.4rem;
      color: #1a1a2e;
    }
    .product-description {
      font-size: 0.85rem;
      color: #777;
      margin-bottom: 0.75rem;
      line-height: 1.4;
    }
    .product-footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 0.4rem;
    }
    .product-price {
      font-size: 1.2rem;
      font-weight: 700;
      color: #e94560;
    }
    .btn-add-cart {
      background: #1a1a2e;
      color: white;
      border: none;
      padding: 0.5rem 1rem;
      border-radius: 8px;
      cursor: pointer;
      font-size: 0.85rem;
      transition: background 0.2s;
    }
    .btn-add-cart:hover:not(:disabled) {
      background: #e94560;
    }
    .btn-add-cart:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }
    .stock-info {
      font-size: 0.78rem;
      color: #aaa;
    }
    .toast-container {
      position: fixed;
      bottom: 2rem;
      right: 2rem;
      z-index: 999;
    }
    .toast {
      background: #1a1a2e;
      color: white;
      padding: 0.8rem 1.5rem;
      border-radius: 8px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.2);
      animation: slideIn 0.3s ease;
    }
    @keyframes slideIn {
      from { transform: translateY(20px); opacity: 0; }
      to { transform: translateY(0); opacity: 1; }
    }
  `]
})
export class ProductListComponent implements OnInit {
  products: Product[] = [];
  filteredProducts: Product[] = [];
  categories: string[] = ['All'];
  selectedCategory = 'All';
  addingProductId: number | null = null;
  toastMessage = '';

  constructor(public shopService: ShopService) {}

  ngOnInit() {
    this.shopService.getProducts().subscribe(products => {
      this.products = products;
      this.filteredProducts = products;
      const cats = [...new Set(products.map(p => p.category))];
      this.categories = ['All', ...cats];
    });
  }

  filterByCategory(category: string) {
    this.selectedCategory = category;
    this.filteredProducts = category === 'All'
      ? this.products
      : this.products.filter(p => p.category === category);
  }

  addToCart(product: Product) {
    this.addingProductId = product.id;
    this.shopService.addToCart(product.id).subscribe({
      next: () => {
        this.addingProductId = null;
        this.showToast(`✅ ${product.name} added to cart!`);
      },
      error: () => {
        this.addingProductId = null;
      }
    });
  }

  showToast(message: string) {
    this.toastMessage = message;
    setTimeout(() => this.toastMessage = '', 2500);
  }
}
