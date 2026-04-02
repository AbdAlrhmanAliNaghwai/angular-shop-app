using Microsoft.EntityFrameworkCore;
using ShopApi.Models;

namespace ShopApi.Data;

public class ShopDbContext : DbContext
{
    public ShopDbContext(DbContextOptions<ShopDbContext> options) : base(options) { }

    public DbSet<Product> Products => Set<Product>();
    public DbSet<CartItem> CartItems => Set<CartItem>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Product>().HasData(
            new Product { Id = 1, Name = "iPhone 15 Pro", Description = "Apple iPhone 15 Pro with A17 chip, 256GB storage.", Price = 999.99m, Category = "Phones", Stock = 15, ImageUrl = "https://placehold.co/300x200?text=iPhone+15+Pro" },
            new Product { Id = 2, Name = "Samsung Galaxy S24", Description = "Samsung flagship with 200MP camera and Snapdragon 8 Gen 3.", Price = 849.99m, Category = "Phones", Stock = 20, ImageUrl = "https://placehold.co/300x200?text=Galaxy+S24" },
            new Product { Id = 3, Name = "MacBook Air M3", Description = "Apple MacBook Air with M3 chip, 16GB RAM, 512GB SSD.", Price = 1299.99m, Category = "Laptops", Stock = 10, ImageUrl = "https://placehold.co/300x200?text=MacBook+Air+M3" },
            new Product { Id = 4, Name = "Dell XPS 15", Description = "Dell XPS 15 with Intel Core i9, 32GB RAM, 1TB SSD.", Price = 1499.99m, Category = "Laptops", Stock = 8, ImageUrl = "https://placehold.co/300x200?text=Dell+XPS+15" },
            new Product { Id = 5, Name = "Sony WH-1000XM5", Description = "Industry-leading noise cancelling wireless headphones.", Price = 349.99m, Category = "Accessories", Stock = 25, ImageUrl = "https://placehold.co/300x200?text=Sony+WH-1000XM5" },
            new Product { Id = 6, Name = "iPad Pro 12.9\"", Description = "Apple iPad Pro with M2 chip and Liquid Retina XDR display.", Price = 1099.99m, Category = "Tablets", Stock = 12, ImageUrl = "https://placehold.co/300x200?text=iPad+Pro" },
            new Product { Id = 7, Name = "Logitech MX Master 3S", Description = "Advanced wireless mouse with ultra-fast scrolling.", Price = 99.99m, Category = "Accessories", Stock = 30, ImageUrl = "https://placehold.co/300x200?text=MX+Master+3S" },
            new Product { Id = 8, Name = "Samsung 4K Monitor 27\"", Description = "27-inch 4K UHD monitor with HDR support.", Price = 399.99m, Category = "Monitors", Stock = 18, ImageUrl = "https://placehold.co/300x200?text=Samsung+4K+Monitor" }
        );
    }
}
