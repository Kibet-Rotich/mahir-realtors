using System.ComponentModel.DataAnnotations;

namespace MahirRealtors.API.Models;

public class PropertySubmission
{
    public int Id { get; set; }

    [Required, MaxLength(200)]
    public string OwnerName { get; set; } = string.Empty;

    [MaxLength(200)]
    public string? OwnerEmail { get; set; }

    [Required, MaxLength(20)]
    public string OwnerPhone { get; set; } = string.Empty;

    [Required, MaxLength(300)]
    public string PropertyTitle { get; set; } = string.Empty;

    public string? PropertyDescription { get; set; }

    public PropertyType PropertyType { get; set; }
    public ListingType ListingType { get; set; }

    public decimal? Price { get; set; }
    public int? Bedrooms { get; set; }
    public int? Bathrooms { get; set; }
    public decimal? SizeInSqm { get; set; }

    [MaxLength(500)]
    public string? LocationDescription { get; set; }

    public SubmissionStatus Status { get; set; } = SubmissionStatus.Submitted;

    public string? AdminNotes { get; set; }

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public DateTime? ReviewedAt { get; set; }
}
