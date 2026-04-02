using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ShopApi.Data;
using ShopApi.Models;

namespace ShopApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class CartController : ControllerBase
{
    private readonly ShopDbContext _context;

    public CartController(ShopDbContext context)
    {
        _context = context;
    }

    // GET: api/cart
    [HttpGet]
    public async Task<ActionResult<IEnumerable<CartItem>>> GetCart()
    {
        return await _context.CartItems.Include(c => c.Product).ToListAsync();
    }

    // POST: api/cart
    [HttpPost]
    public async Task<ActionResult<CartItem>> AddToCart([FromBody] CartItem item)
    {
        var existing = await _context.CartItems
            .FirstOrDefaultAsync(c => c.ProductId == item.ProductId);

        if (existing != null)
        {
            existing.Quantity += item.Quantity > 0 ? item.Quantity : 1;
        }
        else
        {
            item.Quantity = item.Quantity > 0 ? item.Quantity : 1;
            _context.CartItems.Add(item);
        }

        await _context.SaveChangesAsync();

        var result = await _context.CartItems
            .Include(c => c.Product)
            .FirstOrDefaultAsync(c => c.ProductId == item.ProductId);

        return Ok(result);
    }

    // DELETE: api/cart/5
    [HttpDelete("{id}")]
    public async Task<IActionResult> RemoveFromCart(int id)
    {
        var item = await _context.CartItems.FindAsync(id);
        if (item == null) return NotFound();

        _context.CartItems.Remove(item);
        await _context.SaveChangesAsync();
        return NoContent();
    }

    // DELETE: api/cart
    [HttpDelete]
    public async Task<IActionResult> ClearCart()
    {
        _context.CartItems.RemoveRange(_context.CartItems);
        await _context.SaveChangesAsync();
        return NoContent();
    }
}
