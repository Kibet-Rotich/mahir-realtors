using MahirRealtors.API.DTOs;
using MahirRealtors.API.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace MahirRealtors.API.Controllers;

[ApiController]
[Route("api/enquiries")]
public class EnquiriesController : ControllerBase
{
    private readonly IEnquiryService _service;

    public EnquiriesController(IEnquiryService service) => _service = service;

    [HttpPost]
    public async Task<IActionResult> Create([FromBody] EnquiryCreateDto dto)
    {
        var enquiry = await _service.CreateAsync(dto);
        return CreatedAtAction(nameof(GetById), new { id = enquiry.Id }, enquiry);
    }

    [HttpGet]
    [Authorize(Roles = "Admin,Agent")]
    public async Task<IActionResult> GetAll([FromQuery] int page = 1, [FromQuery] int pageSize = 20)
    {
        var result = await _service.GetAllAsync(page, pageSize);
        return Ok(result);
    }

    [HttpGet("{id:int}")]
    [Authorize(Roles = "Admin,Agent")]
    public async Task<IActionResult> GetById(int id)
    {
        var enquiry = await _service.GetByIdAsync(id);
        return enquiry == null ? NotFound() : Ok(enquiry);
    }

    [HttpPut("{id:int}/status")]
    [Authorize(Roles = "Admin,Agent")]
    public async Task<IActionResult> UpdateStatus(int id, [FromBody] EnquiryStatusUpdateDto dto)
    {
        var enquiry = await _service.UpdateStatusAsync(id, dto);
        return enquiry == null ? NotFound() : Ok(enquiry);
    }

    [HttpGet("property/{propertyId:int}")]
    [Authorize(Roles = "Admin,Agent")]
    public async Task<IActionResult> GetByProperty(int propertyId)
    {
        var enquiries = await _service.GetByPropertyAsync(propertyId);
        return Ok(enquiries);
    }

    [HttpGet("agent/{agentId:int}")]
    [Authorize(Roles = "Admin,Agent")]
    public async Task<IActionResult> GetByAgent(int agentId)
    {
        var enquiries = await _service.GetByAgentAsync(agentId);
        return Ok(enquiries);
    }
}
