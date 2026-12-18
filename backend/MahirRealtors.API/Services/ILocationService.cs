using MahirRealtors.API.DTOs;
using MahirRealtors.API.Models;

namespace MahirRealtors.API.Services;

public interface ILocationService
{
    Task<List<LocationDto>> GetAllAsync();
    Task<List<LocationTreeDto>> GetTreeAsync();
    Task<List<LocationDto>> GetByTypeAsync(LocationType type);
    Task<List<LocationDto>> GetChildrenAsync(int parentId);
    Task<LocationDto?> GetBySlugAsync(string slug);
    Task<LocationDto> CreateAsync(LocationCreateDto dto);
    Task<LocationDto?> UpdateAsync(int id, LocationUpdateDto dto);
    Task<bool> DeleteAsync(int id);
}
