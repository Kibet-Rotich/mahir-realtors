using MahirRealtors.API.DTOs;
using MahirRealtors.API.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace MahirRealtors.API.Controllers;

[ApiController]
[Route("api/submissions")]
public class PropertySubmissionsController : ControllerBase
{
    private readonly IPropertySubmissionService _service;

    public PropertySubmissionsController(IPropertySubmissionService service) => _service = service;

    [HttpPost]
    public async Task<IActionResult> Create([FromBody] PropertySubmissionCreateDto dto)
    {
        var submission = await _service.CreateAsync(dto);
        return CreatedAtAction(nameof(GetById), new { id = submission.Id }, submission);
    }

    [HttpGet]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> GetAll([FromQuery] int page = 1, [FromQuery] int pageSize = 20)
    {
        var result = await _service.GetAllAsync(page, pageSize);
        return Ok(result);
    }

    [HttpGet("{id:int}")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> GetById(int id)
    {
        var submission = await _service.GetByIdAsync(id);
        return submission == null ? NotFound() : Ok(submission);
    }

    [HttpPut("{id:int}/status")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> UpdateStatus(int id, [FromBody] SubmissionStatusUpdateDto dto)
    {
        var submission = await _service.UpdateStatusAsync(id, dto);
        return submission == null ? NotFound() : Ok(submission);
    }

    [HttpPost("{id:int}/approve")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> Approve(int id, [FromQuery] int agentId, [FromQuery] int locationId)
    {
        var property = await _service.ApproveAsync(id, agentId, locationId);
        return property == null ? NotFound() : Ok(property);
    }
}
