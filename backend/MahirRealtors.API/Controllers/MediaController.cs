using MahirRealtors.API.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace MahirRealtors.API.Controllers;

[ApiController]
[Route("api/media")]
public class MediaController : ControllerBase
{
    private readonly IImageService _imageService;

    public MediaController(IImageService imageService) => _imageService = imageService;

    [HttpPost("upload")]
    [Authorize(Roles = "Admin,Agent")]
    [RequestSizeLimit(10 * 1024 * 1024)] // 10 MB
    public async Task<IActionResult> Upload(IFormFile file)
    {
        if (file.Length == 0)
            return BadRequest(new { message = "No file provided." });

        var allowedExtensions = new[] { ".jpg", ".jpeg", ".png", ".webp", ".gif" };
        var ext = Path.GetExtension(file.FileName).ToLower();
        if (!allowedExtensions.Contains(ext))
            return BadRequest(new { message = "Only image files (jpg, png, webp, gif) are allowed." });

        var (url, thumbnailUrl) = await _imageService.UploadAsync(file);

        return Ok(new { url, thumbnailUrl });
    }

    [HttpDelete("{filename}")]
    [Authorize(Roles = "Admin")]
    public IActionResult Delete(string filename)
    {
        var url = $"/uploads/{filename}";
        var deleted = _imageService.Delete(url);
        return deleted ? NoContent() : NotFound();
    }
}
