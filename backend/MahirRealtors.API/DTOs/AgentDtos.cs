namespace MahirRealtors.API.DTOs;

public class AgentDto
{
    public int Id { get; set; }
    public string FirstName { get; set; } = string.Empty;
    public string LastName { get; set; } = string.Empty;
    public string FullName { get; set; } = string.Empty;
    public string? Email { get; set; }
    public string Phone { get; set; } = string.Empty;
    public string? WhatsAppNumber { get; set; }
    public string? Bio { get; set; }
    public string? PhotoUrl { get; set; }
    public string? Title { get; set; }
    public string? AreasServed { get; set; }
    public string? Specialities { get; set; }
    public bool IsActive { get; set; }
    public int PropertyCount { get; set; }
}

public class AgentCreateDto
{
    public string FirstName { get; set; } = string.Empty;
    public string LastName { get; set; } = string.Empty;
    public string? Email { get; set; }
    public string Phone { get; set; } = string.Empty;
    public string? WhatsAppNumber { get; set; }
    public string? Bio { get; set; }
    public string? PhotoUrl { get; set; }
    public string? Title { get; set; }
    public string? AreasServed { get; set; }
    public string? Specialities { get; set; }
    public bool IsActive { get; set; } = true;
}

public class AgentUpdateDto : AgentCreateDto { }
