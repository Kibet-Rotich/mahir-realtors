using MahirRealtors.API.DTOs;
using MahirRealtors.API.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace MahirRealtors.API.Controllers;

[ApiController]
[Route("api/properties")]
public class PropertiesController : ControllerBase
{
    private readonly IPropertyService _service;

    public PropertiesController(IPropertyService service) => _service = service;

    [HttpGet]
    public async Task<IActionResult> GetAll([FromQuery] PropertySearchDto filters)
    {
        var result = await _service.GetAllAsync(filters);
        return Ok(result);
    }

    [HttpGet("{id:int}")]
    public async Task<IActionResult> GetById(int id)
    {
        var property = await _service.GetByIdAsync(id);
        return property == null ? NotFound() : Ok(property);
    }

    [HttpGet("slug/{slug}")]
    public async Task<IActionResult> GetBySlug(string slug)
    {
        var property = await _service.GetBySlugAsync(slug);
        return property == null ? NotFound() : Ok(property);
    }

    [HttpGet("featured")]
    public async Task<IActionResult> GetFeatured([FromQuery] int count = 8)
    {
        var properties = await _service.GetFeaturedAsync(count);
        return Ok(properties);
    }

    [HttpGet("related/{id:int}")]
    public async Task<IActionResult> GetRelated(int id, [FromQuery] int count = 4)
    {
        var properties = await _service.GetRelatedAsync(id, count);
        return Ok(properties);
    }

    [HttpGet("agent/{agentId:int}")]
    public async Task<IActionResult> GetByAgent(int agentId)
    {
        var properties = await _service.GetByAgentAsync(agentId);
        return Ok(properties);
    }

    [HttpGet("counts/by-location")]
    public async Task<IActionResult> GetCountByLocation()
    {
        var counts = await _service.GetCountByLocationAsync();
        return Ok(counts);
    }

    [HttpGet("counts/by-category")]
    public async Task<IActionResult> GetCountByCategory()
    {
        var counts = await _service.GetCountByCategoryAsync();
        return Ok(counts);
    }

    [HttpPost]
    [Authorize(Roles = "Admin,Agent")]
    public async Task<IActionResult> Create([FromBody] PropertyCreateDto dto)
    {
        var property = await _service.CreateAsync(dto);
        return CreatedAtAction(nameof(GetById), new { id = property.Id }, property);
    }

    [HttpPut("{id:int}")]
    [Authorize(Roles = "Admin,Agent")]
    public async Task<IActionResult> Update(int id, [FromBody] PropertyUpdateDto dto)
    {
        var property = await _service.UpdateAsync(id, dto);
        return property == null ? NotFound() : Ok(property);
    }

    [HttpDelete("{id:int}")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> Delete(int id)
    {
        var deleted = await _service.DeleteAsync(id);
        return deleted ? NoContent() : NotFound();
    }
}
