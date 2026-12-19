using MahirRealtors.API.DTOs;
using MahirRealtors.API.Helpers;

namespace MahirRealtors.API.Services;

public interface IBlogService
{
    Task<PaginatedList<BlogPostListDto>> GetPublishedAsync(int page = 1, int pageSize = 10);
    Task<BlogPostDto?> GetByIdAsync(int id);
    Task<BlogPostDto?> GetBySlugAsync(string slug);
    Task<PaginatedList<BlogPostListDto>> GetByCategoryAsync(string category, int page = 1, int pageSize = 10);
    Task<BlogPostDto> CreateAsync(BlogPostCreateDto dto, string authorId);
    Task<BlogPostDto?> UpdateAsync(int id, BlogPostUpdateDto dto);
    Task<bool> DeleteAsync(int id);
}
