namespace MahirRealtors.API.Services;

public interface IImageService
{
    Task<(string url, string thumbnailUrl)> UploadAsync(IFormFile file);
    bool Delete(string url);
}
