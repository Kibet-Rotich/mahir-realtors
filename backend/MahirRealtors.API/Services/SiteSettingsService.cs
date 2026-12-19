using MahirRealtors.API.Data;
using MahirRealtors.API.DTOs;
using MahirRealtors.API.Mappings;
using MahirRealtors.API.Models;
using Microsoft.EntityFrameworkCore;

namespace MahirRealtors.API.Services;

public class SiteSettingsService : ISiteSettingsService
{
    private readonly AppDbContext _db;

    public SiteSettingsService(AppDbContext db) => _db = db;

    public async Task<SiteSettingsDto> GetAsync()
    {
        var settings = await _db.SiteSettings.FirstOrDefaultAsync();
        if (settings == null)
        {
            settings = new SiteSettings();
            _db.SiteSettings.Add(settings);
            await _db.SaveChangesAsync();
        }
        return settings.ToDto();
    }

    public async Task<SiteSettingsDto> UpdateAsync(SiteSettingsDto dto)
    {
        var settings = await _db.SiteSettings.FirstOrDefaultAsync();
        if (settings == null)
        {
            settings = new SiteSettings();
            _db.SiteSettings.Add(settings);
        }

        settings.UpdateFrom(dto);
        await _db.SaveChangesAsync();
        return settings.ToDto();
    }

    public async Task<DashboardStatsDto> GetDashboardStatsAsync()
    {
        var stats = new DashboardStatsDto
        {
            TotalProperties = await _db.Properties.CountAsync(),
            ActiveProperties = await _db.Properties.CountAsync(p => p.Status == PropertyStatus.Active),
            TotalEnquiries = await _db.Enquiries.CountAsync(),
            NewEnquiries = await _db.Enquiries.CountAsync(e => e.Status == EnquiryStatus.New),
            TotalSubmissions = await _db.PropertySubmissions.CountAsync(),
            PendingSubmissions = await _db.PropertySubmissions.CountAsync(s =>
                s.Status == SubmissionStatus.Submitted || s.Status == SubmissionStatus.UnderReview),
            TotalAgents = await _db.Agents.CountAsync(a => a.IsActive),
        };

        // Properties by type
        var byType = await _db.Properties
            .GroupBy(p => p.PropertyType)
            .Select(g => new { Type = g.Key.ToString(), Count = g.Count() })
            .ToListAsync();
        stats.PropertiesByType = byType.ToDictionary(x => x.Type, x => x.Count);

        // Properties by status
        var byStatus = await _db.Properties
            .GroupBy(p => p.Status)
            .Select(g => new { Status = g.Key.ToString(), Count = g.Count() })
            .ToListAsync();
        stats.PropertiesByStatus = byStatus.ToDictionary(x => x.Status, x => x.Count);

        // Properties by listing type
        var byListing = await _db.Properties
            .GroupBy(p => p.ListingType)
            .Select(g => new { Type = g.Key.ToString(), Count = g.Count() })
            .ToListAsync();
        stats.PropertiesByListingType = byListing.ToDictionary(x => x.Type, x => x.Count);

        return stats;
    }
}
