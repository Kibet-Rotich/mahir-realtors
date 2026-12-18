using MahirRealtors.API.DTOs;
using MahirRealtors.API.Helpers;

namespace MahirRealtors.API.Services;

public interface IEnquiryService
{
    Task<EnquiryDto> CreateAsync(EnquiryCreateDto dto);
    Task<PaginatedList<EnquiryDto>> GetAllAsync(int page = 1, int pageSize = 20);
    Task<EnquiryDto?> GetByIdAsync(int id);
    Task<EnquiryDto?> UpdateStatusAsync(int id, EnquiryStatusUpdateDto dto);
    Task<List<EnquiryDto>> GetByPropertyAsync(int propertyId);
    Task<List<EnquiryDto>> GetByAgentAsync(int agentId);
}
