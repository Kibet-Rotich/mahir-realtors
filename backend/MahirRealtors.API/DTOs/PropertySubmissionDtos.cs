using MahirRealtors.API.Models;

namespace MahirRealtors.API.DTOs;

public class PropertySubmissionDto
{
    public int Id { get; set; }
    public string OwnerName { get; set; } = string.Empty;
    public string? OwnerEmail { get; set; }
    public string OwnerPhone { get; set; } = string.Empty;
    public string PropertyTitle { get; set; } = string.Empty;
    public string? PropertyDescription { get; set; }
    public string PropertyType { get; set; } = string.Empty;
    public string ListingType { get; set; } = string.Empty;
    public decimal? Price { get; set; }
    public int? Bedrooms { get; set; }
    public int? Bathrooms { get; set; }
    public decimal? SizeInSqm { get; set; }
    public string? LocationDescription { get; set; }
    public string Status { get; set; } = string.Empty;
    public string? AdminNotes { get; set; }
    public DateTime CreatedAt { get; set; }
    public DateTime? ReviewedAt { get; set; }
}

public class PropertySubmissionCreateDto
{
    public string OwnerName { get; set; } = string.Empty;
    public string? OwnerEmail { get; set; }
    public string OwnerPhone { get; set; } = string.Empty;
    public string PropertyTitle { get; set; } = string.Empty;
    public string? PropertyDescription { get; set; }
    public PropertyType PropertyType { get; set; }
    public ListingType ListingType { get; set; }
    public decimal? Price { get; set; }
    public int? Bedrooms { get; set; }
    public int? Bathrooms { get; set; }
    public decimal? SizeInSqm { get; set; }
    public string? LocationDescription { get; set; }
}

public class SubmissionStatusUpdateDto
{
    public SubmissionStatus Status { get; set; }
    public string? AdminNotes { get; set; }
}
