using System.ComponentModel.DataAnnotations;

namespace MahirRealtors.API.Models;

public class Enquiry
{
    public int Id { get; set; }

    [Required, MaxLength(200)]
    public string FullName { get; set; } = string.Empty;

    [MaxLength(200)]
    public string? Email { get; set; }

    [Required, MaxLength(20)]
    public string Phone { get; set; } = string.Empty;

    public string? Message { get; set; }

    public EnquiryType EnquiryType { get; set; } = EnquiryType.General;

    public int? PropertyId { get; set; }
    public Property? Property { get; set; }

    public DateTime? PreferredDate { get; set; }

    [MaxLength(50)]
    public string? PreferredTime { get; set; }

    public EnquiryStatus Status { get; set; } = EnquiryStatus.New;

    public int? AgentId { get; set; }
    public Agent? Agent { get; set; }

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}
