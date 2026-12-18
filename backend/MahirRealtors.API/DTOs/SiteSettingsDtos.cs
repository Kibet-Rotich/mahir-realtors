namespace MahirRealtors.API.DTOs;

public class SiteSettingsDto
{
    public string CompanyName { get; set; } = string.Empty;
    public string? CompanyPhone { get; set; }
    public string? CompanyEmail { get; set; }
    public string? CompanyAddress { get; set; }
    public string? WhatsAppNumber { get; set; }
    public string? FacebookUrl { get; set; }
    public string? InstagramUrl { get; set; }
    public string? TwitterUrl { get; set; }
    public string? TikTokUrl { get; set; }
    public string? AboutText { get; set; }
    public string? MissionStatement { get; set; }
    public string? LogoUrl { get; set; }
    public string? FaviconUrl { get; set; }
}

public class DashboardStatsDto
{
    public int TotalProperties { get; set; }
    public int ActiveProperties { get; set; }
    public int TotalEnquiries { get; set; }
    public int NewEnquiries { get; set; }
    public int TotalSubmissions { get; set; }
    public int PendingSubmissions { get; set; }
    public int TotalAgents { get; set; }
    public Dictionary<string, int> PropertiesByType { get; set; } = new();
    public Dictionary<string, int> PropertiesByStatus { get; set; } = new();
    public Dictionary<string, int> PropertiesByListingType { get; set; } = new();
}
