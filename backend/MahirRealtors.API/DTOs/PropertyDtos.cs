using MahirRealtors.API.Models;

namespace MahirRealtors.API.DTOs;

// Full property detail for single property page
public class PropertyDto
{
    public int Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public string Slug { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public decimal Price { get; set; }
    public string Currency { get; set; } = "KES";
    public string PropertyType { get; set; } = string.Empty;
    public string ListingType { get; set; } = string.Empty;
    public int? Bedrooms { get; set; }
    public int? Bathrooms { get; set; }
    public decimal? SizeInSqm { get; set; }
    public decimal? SizeInAcres { get; set; }
    public int? YearBuilt { get; set; }
    public int? Parking { get; set; }
    public int? FloorNumber { get; set; }
    public string Furnishing { get; set; } = string.Empty;
    public string Status { get; set; } = string.Empty;
    public string Condition { get; set; } = string.Empty;
    public bool IsFeatured { get; set; }
    public bool IsVerified { get; set; }
    public string? Address { get; set; }
    public double? Latitude { get; set; }
    public double? Longitude { get; set; }
    public LocationDto Location { get; set; } = null!;
    public AgentDto Agent { get; set; } = null!;
    public List<PropertyImageDto> Images { get; set; } = new();
    public List<AmenityDto> Amenities { get; set; } = new();
    public DateTime CreatedAt { get; set; }
    public DateTime UpdatedAt { get; set; }
}

// Summary for listing cards
public class PropertyListDto
{
    public int Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public string Slug { get; set; } = string.Empty;
    public decimal Price { get; set; }
    public string Currency { get; set; } = "KES";
    public string PropertyType { get; set; } = string.Empty;
    public string ListingType { get; set; } = string.Empty;
    public int? Bedrooms { get; set; }
    public int? Bathrooms { get; set; }
    public decimal? SizeInSqm { get; set; }
    public decimal? SizeInAcres { get; set; }
    public string Furnishing { get; set; } = string.Empty;
    public string Status { get; set; } = string.Empty;
    public bool IsFeatured { get; set; }
    public string? PrimaryImageUrl { get; set; }
    public string LocationName { get; set; } = string.Empty;
    public string? Address { get; set; }
    public string AgentName { get; set; } = string.Empty;
    public DateTime CreatedAt { get; set; }
}

public class PropertyImageDto
{
    public int Id { get; set; }
    public string Url { get; set; } = string.Empty;
    public string? ThumbnailUrl { get; set; }
    public string? AltText { get; set; }
    public int DisplayOrder { get; set; }
    public bool IsPrimary { get; set; }
}

public class AmenityDto
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string? Icon { get; set; }
    public string Category { get; set; } = string.Empty;
}

public class PropertyCreateDto
{
    public string Title { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public decimal Price { get; set; }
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
    public Furnishing Furnishing { get; set; }
    public PropertyStatus Status { get; set; } = PropertyStatus.Draft;
    public PropertyCondition Condition { get; set; } = PropertyCondition.Resale;
    public bool IsFeatured { get; set; }
    public string? Address { get; set; }
    public double? Latitude { get; set; }
    public double? Longitude { get; set; }
    public int LocationId { get; set; }
    public int AgentId { get; set; }
    public List<int> AmenityIds { get; set; } = new();
}

public class PropertyUpdateDto : PropertyCreateDto { }

// Search/filter parameters
public class PropertySearchDto
{
    public string? Keyword { get; set; }
    public int? LocationId { get; set; }
    public int? RegionId { get; set; }
    public int? CountyId { get; set; }
    public int? TownId { get; set; }
    public PropertyType? PropertyType { get; set; }
    public ListingType? ListingType { get; set; }
    public decimal? MinPrice { get; set; }
    public decimal? MaxPrice { get; set; }
    public int? MinBedrooms { get; set; }
    public int? MaxBedrooms { get; set; }
    public int? MinBathrooms { get; set; }
    public decimal? MinSize { get; set; }
    public decimal? MaxSize { get; set; }
    public Furnishing? Furnishing { get; set; }
    public PropertyCondition? Condition { get; set; }
    public PropertyStatus? Status { get; set; }
    public bool? IsFeatured { get; set; }
    public List<int>? AmenityIds { get; set; }
    public string? SortBy { get; set; } // price_asc, price_desc, newest, oldest
    public int Page { get; set; } = 1;
    public int PageSize { get; set; } = 12;
}

public class CategoryCountDto
{
    public string Category { get; set; } = string.Empty;
    public int Count { get; set; }
}

public class LocationCountDto
{
    public int LocationId { get; set; }
    public string LocationName { get; set; } = string.Empty;
    public int Count { get; set; }
}
