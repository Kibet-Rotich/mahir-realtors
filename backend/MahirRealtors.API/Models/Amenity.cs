using System.ComponentModel.DataAnnotations;

namespace MahirRealtors.API.Models;

public class Amenity
{
    public int Id { get; set; }

    [Required, MaxLength(100)]
    public string Name { get; set; } = string.Empty;

    [MaxLength(100)]
    public string? Icon { get; set; }

    [MaxLength(50)]
    public string Category { get; set; } = string.Empty;

    public List<PropertyAmenity> Properties { get; set; } = new();
}
