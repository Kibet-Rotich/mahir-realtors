using System.ComponentModel.DataAnnotations;

namespace MahirRealtors.API.Models;

public class PropertyImage
{
    public int Id { get; set; }

    public int PropertyId { get; set; }
    public Property Property { get; set; } = null!;

    [Required, MaxLength(500)]
    public string Url { get; set; } = string.Empty;

    [MaxLength(500)]
    public string? ThumbnailUrl { get; set; }

    [MaxLength(200)]
    public string? AltText { get; set; }

    public int DisplayOrder { get; set; }
    public bool IsPrimary { get; set; }
}
