using MahirRealtors.API.DTOs;
using MahirRealtors.API.Helpers;

namespace MahirRealtors.API.Services;

public interface IPropertyService
{
    Task<PaginatedList<PropertyListDto>> GetAllAsync(PropertySearchDto filters);
    Task<PropertyDto?> GetByIdAsync(int id);
    Task<PropertyDto?> GetBySlugAsync(string slug);
    Task<List<PropertyListDto>> GetFeaturedAsync(int count = 8);
    Task<List<PropertyListDto>> GetRelatedAsync(int propertyId, int count = 4);
    Task<List<PropertyListDto>> GetByAgentAsync(int agentId);
    Task<PropertyDto> CreateAsync(PropertyCreateDto dto);
    Task<PropertyDto?> UpdateAsync(int id, PropertyUpdateDto dto);
    Task<bool> DeleteAsync(int id);
    Task<List<LocationCountDto>> GetCountByLocationAsync();
    Task<List<CategoryCountDto>> GetCountByCategoryAsync();
}
