using System.ComponentModel.DataAnnotations;

namespace MahirRealtors.API.Models;

public class SiteSettings
{
    public int Id { get; set; }

    [MaxLength(200)]
    public string CompanyName { get; set; } = "Mahir Realtors";

    [MaxLength(20)]
    public string? CompanyPhone { get; set; }

    [MaxLength(200)]
    public string? CompanyEmail { get; set; }

    [MaxLength(500)]
    public string? CompanyAddress { get; set; }

    [MaxLength(20)]
    public string? WhatsAppNumber { get; set; }

    [MaxLength(300)]
    public string? FacebookUrl { get; set; }

    [MaxLength(300)]
    public string? InstagramUrl { get; set; }

    [MaxLength(300)]
    public string? TwitterUrl { get; set; }

    [MaxLength(300)]
    public string? TikTokUrl { get; set; }

    public string? AboutText { get; set; }

    [MaxLength(1000)]
    public string? MissionStatement { get; set; }

    [MaxLength(500)]
    public string? LogoUrl { get; set; }

    [MaxLength(500)]
    public string? FaviconUrl { get; set; }
}
