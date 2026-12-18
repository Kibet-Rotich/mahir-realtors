using MahirRealtors.API.DTOs;

namespace MahirRealtors.API.Services;

public interface ISiteSettingsService
{
    Task<SiteSettingsDto> GetAsync();
    Task<SiteSettingsDto> UpdateAsync(SiteSettingsDto dto);
    Task<DashboardStatsDto> GetDashboardStatsAsync();
}
