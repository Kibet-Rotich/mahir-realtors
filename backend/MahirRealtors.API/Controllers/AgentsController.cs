using MahirRealtors.API.DTOs;
using MahirRealtors.API.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace MahirRealtors.API.Controllers;

[ApiController]
[Route("api/agents")]
public class AgentsController : ControllerBase
{
    private readonly IAgentService _service;

    public AgentsController(IAgentService service) => _service = service;

    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var agents = await _service.GetAllAsync();
        return Ok(agents);
    }

    [HttpGet("{id:int}")]
    public async Task<IActionResult> GetById(int id)
    {
        var agent = await _service.GetByIdAsync(id);
        return agent == null ? NotFound() : Ok(agent);
    }

    [HttpPost]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> Create([FromBody] AgentCreateDto dto)
    {
        var agent = await _service.CreateAsync(dto);
        return CreatedAtAction(nameof(GetById), new { id = agent.Id }, agent);
    }

    [HttpPut("{id:int}")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> Update(int id, [FromBody] AgentUpdateDto dto)
    {
        var agent = await _service.UpdateAsync(id, dto);
        return agent == null ? NotFound() : Ok(agent);
    }

    [HttpDelete("{id:int}")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> Delete(int id)
    {
        var deleted = await _service.DeleteAsync(id);
        return deleted ? NoContent() : NotFound();
    }
}
