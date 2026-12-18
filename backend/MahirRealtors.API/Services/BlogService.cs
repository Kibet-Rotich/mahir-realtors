using MahirRealtors.API.Data;
using MahirRealtors.API.DTOs;
using MahirRealtors.API.Helpers;
using MahirRealtors.API.Mappings;
using Microsoft.EntityFrameworkCore;

namespace MahirRealtors.API.Services;

public class BlogService : IBlogService
{
    private readonly AppDbContext _db;

    public BlogService(AppDbContext db) => _db = db;

    public async Task<PaginatedList<BlogPostListDto>> GetPublishedAsync(int page = 1, int pageSize = 10)
    {
        var query = _db.BlogPosts
            .Include(b => b.Author)
            .Where(b => b.IsPublished)
            .OrderByDescending(b => b.PublishedAt);

        var totalCount = await query.CountAsync();
        var items = await query
            .Skip((page - 1) * pageSize)
            .Take(pageSize)
            .Select(b => b.ToListDto())
            .ToListAsync();

        return new PaginatedList<BlogPostListDto>(items, totalCount, page, pageSize);
    }

    public async Task<BlogPostDto?> GetByIdAsync(int id)
    {
        var post = await _db.BlogPosts
            .Include(b => b.Author)
            .FirstOrDefaultAsync(b => b.Id == id);
        return post?.ToDto();
    }

    public async Task<BlogPostDto?> GetBySlugAsync(string slug)
    {
        var post = await _db.BlogPosts
            .Include(b => b.Author)
            .FirstOrDefaultAsync(b => b.Slug == slug);
        return post?.ToDto();
    }

    public async Task<PaginatedList<BlogPostListDto>> GetByCategoryAsync(string category, int page = 1, int pageSize = 10)
    {
        var query = _db.BlogPosts
            .Include(b => b.Author)
            .Where(b => b.IsPublished && b.Category != null && b.Category.ToLower() == category.ToLower())
            .OrderByDescending(b => b.PublishedAt);

        var totalCount = await query.CountAsync();
        var items = await query
            .Skip((page - 1) * pageSize)
            .Take(pageSize)
            .Select(b => b.ToListDto())
            .ToListAsync();

        return new PaginatedList<BlogPostListDto>(items, totalCount, page, pageSize);
    }

    public async Task<BlogPostDto> CreateAsync(BlogPostCreateDto dto, string authorId)
    {
        var entity = dto.ToEntity(authorId);

        // Ensure unique slug
        var baseSlug = entity.Slug;
        var counter = 1;
        while (await _db.BlogPosts.AnyAsync(b => b.Slug == entity.Slug))
        {
            entity.Slug = $"{baseSlug}-{counter++}";
        }

        _db.BlogPosts.Add(entity);
        await _db.SaveChangesAsync();

        return (await _db.BlogPosts
            .Include(b => b.Author)
            .FirstAsync(b => b.Id == entity.Id)).ToDto();
    }

    public async Task<BlogPostDto?> UpdateAsync(int id, BlogPostUpdateDto dto)
    {
        var entity = await _db.BlogPosts.FindAsync(id);
        if (entity == null) return null;

        entity.UpdateFrom(dto);

        // Ensure unique slug excluding self
        var baseSlug = entity.Slug;
        var counter = 1;
        while (await _db.BlogPosts.AnyAsync(b => b.Slug == entity.Slug && b.Id != id))
        {
            entity.Slug = $"{baseSlug}-{counter++}";
        }

        await _db.SaveChangesAsync();

        return (await _db.BlogPosts
            .Include(b => b.Author)
            .FirstAsync(b => b.Id == id)).ToDto();
    }

    public async Task<bool> DeleteAsync(int id)
    {
        var entity = await _db.BlogPosts.FindAsync(id);
        if (entity == null) return false;

        _db.BlogPosts.Remove(entity);
        await _db.SaveChangesAsync();
        return true;
    }
}
