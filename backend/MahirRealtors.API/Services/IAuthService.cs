using MahirRealtors.API.DTOs;

namespace MahirRealtors.API.Services;

public interface IAuthService
{
    Task<AuthResponseDto?> LoginAsync(LoginDto dto);
    Task<AuthResponseDto?> RegisterAsync(RegisterDto dto);
    Task<AuthResponseDto?> GetCurrentUserAsync(string userId);
}
