using MahirRealtors.API.DTOs;

namespace MahirRealtors.API.Services;

public interface IAgentService
{
    Task<List<AgentDto>> GetAllAsync();
    Task<AgentDto?> GetByIdAsync(int id);
    Task<AgentDto> CreateAsync(AgentCreateDto dto);
    Task<AgentDto?> UpdateAsync(int id, AgentUpdateDto dto);
    Task<bool> DeleteAsync(int id);
}
