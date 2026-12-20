using MahirRealtors.API.DTOs;
using MahirRealtors.API.Models;
using MahirRealtors.API.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace MahirRealtors.API.Controllers;

[ApiController]
[Route("api/locations")]
public class LocationsController : ControllerBase
{
    private readonly ILocationService _service;

    public LocationsController(ILocationService service) => _service = service;

    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var locations = await _service.GetAllAsync();
        return Ok(locations);
    }

    [HttpGet("tree")]
    public async Task<IActionResult> GetTree()
    {
        var tree = await _service.GetTreeAsync();
        return Ok(tree);
    }

    [HttpGet("type/{type}")]
    public async Task<IActionResult> GetByType(LocationType type)
    {
        var locations = await _service.GetByTypeAsync(type);
        return Ok(locations);
    }

    [HttpGet("{id:int}/children")]
    public async Task<IActionResult> GetChildren(int id)
    {
        var children = await _service.GetChildrenAsync(id);
        return Ok(children);
    }

    [HttpGet("slug/{slug}")]
    public async Task<IActionResult> GetBySlug(string slug)
    {
        var location = await _service.GetBySlugAsync(slug);
        return location == null ? NotFound() : Ok(location);
    }

    [HttpPost]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> Create([FromBody] LocationCreateDto dto)
    {
        var location = await _service.CreateAsync(dto);
        return CreatedAtAction(nameof(GetBySlug), new { slug = location.Slug }, location);
    }

    [HttpPut("{id:int}")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> Update(int id, [FromBody] LocationUpdateDto dto)
    {
        var location = await _service.UpdateAsync(id, dto);
        return location == null ? NotFound() : Ok(location);
    }

    [HttpDelete("{id:int}")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> Delete(int id)
    {
        var deleted = await _service.DeleteAsync(id);
        if (!deleted)
            return BadRequest(new { message = "Cannot delete location that has children or properties. Remove them first." });
        return NoContent();
    }
}
