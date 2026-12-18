using System.ComponentModel.DataAnnotations;

namespace MahirRealtors.API.Models;

public class Agent
{
    public int Id { get; set; }

    [Required, MaxLength(100)]
    public string FirstName { get; set; } = string.Empty;

    [Required, MaxLength(100)]
    public string LastName { get; set; } = string.Empty;

    [MaxLength(200)]
    public string? Email { get; set; }

    [Required, MaxLength(20)]
    public string Phone { get; set; } = string.Empty;

    [MaxLength(20)]
    public string? WhatsAppNumber { get; set; }

    public string? Bio { get; set; }

    [MaxLength(500)]
    public string? PhotoUrl { get; set; }

    [MaxLength(100)]
    public string? Title { get; set; }

    [MaxLength(500)]
    public string? AreasServed { get; set; }

    [MaxLength(500)]
    public string? Specialities { get; set; }

    public bool IsActive { get; set; } = true;

    public string? UserId { get; set; }
    public ApplicationUser? User { get; set; }

    public List<Property> Properties { get; set; } = new();
    public List<Enquiry> Enquiries { get; set; } = new();

    public string FullName => $"{FirstName} {LastName}";
}
