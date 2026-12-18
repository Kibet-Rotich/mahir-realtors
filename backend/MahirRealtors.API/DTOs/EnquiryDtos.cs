using MahirRealtors.API.Models;

namespace MahirRealtors.API.DTOs;

public class EnquiryDto
{
    public int Id { get; set; }
    public string FullName { get; set; } = string.Empty;
    public string? Email { get; set; }
    public string Phone { get; set; } = string.Empty;
    public string? Message { get; set; }
    public string EnquiryType { get; set; } = string.Empty;
    public int? PropertyId { get; set; }
    public string? PropertyTitle { get; set; }
    public DateTime? PreferredDate { get; set; }
    public string? PreferredTime { get; set; }
    public string Status { get; set; } = string.Empty;
    public int? AgentId { get; set; }
    public string? AgentName { get; set; }
    public DateTime CreatedAt { get; set; }
}

public class EnquiryCreateDto
{
    public string FullName { get; set; } = string.Empty;
    public string? Email { get; set; }
    public string Phone { get; set; } = string.Empty;
    public string? Message { get; set; }
    public EnquiryType EnquiryType { get; set; } = EnquiryType.General;
    public int? PropertyId { get; set; }
    public DateTime? PreferredDate { get; set; }
    public string? PreferredTime { get; set; }
}

public class EnquiryStatusUpdateDto
{
    public EnquiryStatus Status { get; set; }
    public int? AgentId { get; set; }
}
