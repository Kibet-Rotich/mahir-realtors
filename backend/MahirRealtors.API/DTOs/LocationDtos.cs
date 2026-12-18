using MahirRealtors.API.Models;

namespace MahirRealtors.API.DTOs;

public class LocationDto
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Slug { get; set; } = string.Empty;
    public string? Description { get; set; }
    public string LocationType { get; set; } = string.Empty;
    public int? ParentId { get; set; }
    public string? ParentName { get; set; }
    public bool IsActive { get; set; }
    public int PropertyCount { get; set; }
}

// Hierarchical tree for cascading dropdowns
public class LocationTreeDto
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Slug { get; set; } = string.Empty;
    public string LocationType { get; set; } = string.Empty;
    public List<LocationTreeDto> Children { get; set; } = new();
}

public class LocationCreateDto
{
    public string Name { get; set; } = string.Empty;
    public string? Description { get; set; }
    public LocationType LocationType { get; set; }
    public int? ParentId { get; set; }
    public bool IsActive { get; set; } = true;
}

public class LocationUpdateDto : LocationCreateDto { }
