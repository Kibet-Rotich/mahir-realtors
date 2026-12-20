using MahirRealtors.API.Data;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace MahirRealtors.API.Controllers;

[ApiController]
[Route("api/amenities")]
public class AmenitiesController : ControllerBase
{
    private readonly AppDbContext _db;

    public AmenitiesController(AppDbContext db) => _db = db;

    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var amenities = await _db.Amenities
            .OrderBy(a => a.Category)
            .ThenBy(a => a.Name)
            .Select(a => new { a.Id, a.Name, a.Icon, a.Category })
            .ToListAsync();
        return Ok(amenities);
    }
}
