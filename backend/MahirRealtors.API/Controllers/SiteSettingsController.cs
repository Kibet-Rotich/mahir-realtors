using MahirRealtors.API.DTOs;
using MahirRealtors.API.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace MahirRealtors.API.Controllers;

[ApiController]
[Route("api/settings")]
public class SiteSettingsController : ControllerBase
{
    private readonly ISiteSettingsService _service;

    public SiteSettingsController(ISiteSettingsService service) => _service = service;

    [HttpGet]
    public async Task<IActionResult> Get()
    {
        var settings = await _service.GetAsync();
        return Ok(settings);
    }

    [HttpPut]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> Update([FromBody] SiteSettingsDto dto)
    {
        var settings = await _service.UpdateAsync(dto);
        return Ok(settings);
    }
}
