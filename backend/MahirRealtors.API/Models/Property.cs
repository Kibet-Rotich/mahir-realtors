using System.ComponentModel.DataAnnotations;

namespace MahirRealtors.API.Models;

public class Property
{
    public int Id { get; set; }

    [Required, MaxLength(300)]
    public string Title { get; set; } = string.Empty;

    [Required, MaxLength(350)]
    public string Slug { get; set; } = string.Empty;

    public string Description { get; set; } = string.Empty;

    [Required]
    public decimal Price { get; set; }

    [MaxLength(10)]
    public string Currency { get; set; } = "KES";

    public PropertyType PropertyType { get; set; }
    public ListingType ListingType { get; set; }

    public int? Bedrooms { get; set; }
    public int? Bathrooms { get; set; }
    public decimal? SizeInSqm { get; set; }
    public decimal? SizeInAcres { get; set; }
    public int? YearBuilt { get; set; }
    public int? Parking { get; set; }
    public int? FloorNumber { get; set; }

    public Furnishing Furnishing { get; set; } = Furnishing.NotApplicable;
    public PropertyStatus Status { get; set; } = PropertyStatus.Draft;
    public PropertyCondition Condition { get; set; } = PropertyCondition.Resale;

    public bool IsFeatured { get; set; }
    public bool IsVerified { get; set; }

    [MaxLength(500)]
    public string? Address { get; set; }

    public double? Latitude { get; set; }
    public double? Longitude { get; set; }

    public int LocationId { get; set; }
    public Location Location { get; set; } = null!;

    public int AgentId { get; set; }
    public Agent Agent { get; set; } = null!;

    public List<PropertyImage> Images { get; set; } = new();
    public List<PropertyAmenity> Amenities { get; set; } = new();

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
}
