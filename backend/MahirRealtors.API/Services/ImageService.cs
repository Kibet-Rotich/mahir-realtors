using SixLabors.ImageSharp;
using SixLabors.ImageSharp.Processing;

namespace MahirRealtors.API.Services;

public class ImageService : IImageService
{
    private readonly IWebHostEnvironment _env;
    private const int MaxWidth = 1920;
    private const int ThumbnailWidth = 400;

    public ImageService(IWebHostEnvironment env)
    {
        _env = env;
    }

    public async Task<(string url, string thumbnailUrl)> UploadAsync(IFormFile file)
    {
        var uploadsDir = Path.Combine(_env.WebRootPath, "uploads");
        var thumbsDir = Path.Combine(uploadsDir, "thumbnails");

        Directory.CreateDirectory(uploadsDir);
        Directory.CreateDirectory(thumbsDir);

        var fileName = $"{Guid.NewGuid()}{Path.GetExtension(file.FileName).ToLower()}";
        var filePath = Path.Combine(uploadsDir, fileName);
        var thumbPath = Path.Combine(thumbsDir, fileName);

        // Save and resize main image
        using (var stream = file.OpenReadStream())
        {
            using var image = await Image.LoadAsync(stream);

            // Resize main image if wider than max
            if (image.Width > MaxWidth)
            {
                image.Mutate(x => x.Resize(new ResizeOptions
                {
                    Size = new Size(MaxWidth, 0),
                    Mode = ResizeMode.Max
                }));
            }

            await image.SaveAsync(filePath);

            // Create thumbnail
            image.Mutate(x => x.Resize(new ResizeOptions
            {
                Size = new Size(ThumbnailWidth, 0),
                Mode = ResizeMode.Max
            }));

            await image.SaveAsync(thumbPath);
        }

        var url = $"/uploads/{fileName}";
        var thumbnailUrl = $"/uploads/thumbnails/{fileName}";

        return (url, thumbnailUrl);
    }

    public bool Delete(string url)
    {
        if (string.IsNullOrEmpty(url)) return false;

        var fileName = Path.GetFileName(url);
        var filePath = Path.Combine(_env.WebRootPath, "uploads", fileName);
        var thumbPath = Path.Combine(_env.WebRootPath, "uploads", "thumbnails", fileName);

        var deleted = false;

        if (File.Exists(filePath))
        {
            File.Delete(filePath);
            deleted = true;
        }

        if (File.Exists(thumbPath))
        {
            File.Delete(thumbPath);
        }

        return deleted;
    }
}
