using MahirRealtors.API.DTOs;
using MahirRealtors.API.Helpers;

namespace MahirRealtors.API.Services;

public interface IPropertySubmissionService
{
    Task<PropertySubmissionDto> CreateAsync(PropertySubmissionCreateDto dto);
    Task<PaginatedList<PropertySubmissionDto>> GetAllAsync(int page = 1, int pageSize = 20);
    Task<PropertySubmissionDto?> GetByIdAsync(int id);
    Task<PropertySubmissionDto?> UpdateStatusAsync(int id, SubmissionStatusUpdateDto dto);
    Task<PropertyDto?> ApproveAsync(int id, int agentId, int locationId);
}
