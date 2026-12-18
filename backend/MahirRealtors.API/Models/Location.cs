using System.ComponentModel.DataAnnotations;

namespace MahirRealtors.API.Models;

public class Location
{
    public int Id { get; set; }

    [Required, MaxLength(200)]
    public string Name { get; set; } = string.Empty;

    [Required, MaxLength(250)]
    public string Slug { get; set; } = string.Empty;

    public string? Description { get; set; }

    public LocationType LocationType { get; set; }

    public int? ParentId { get; set; }
    public Location? Parent { get; set; }

    public List<Location> Children { get; set; } = new();
    public List<Property> Properties { get; set; } = new();

    public bool IsActive { get; set; } = true;
}
