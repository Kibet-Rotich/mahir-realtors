using MahirRealtors.API.Data;
using MahirRealtors.API.DTOs;
using MahirRealtors.API.Helpers;
using MahirRealtors.API.Mappings;
using MahirRealtors.API.Models;
using Microsoft.EntityFrameworkCore;

namespace MahirRealtors.API.Services;

public class PropertySubmissionService : IPropertySubmissionService
{
    private readonly AppDbContext _db;
    private readonly IPropertyService _propertyService;

    public PropertySubmissionService(AppDbContext db, IPropertyService propertyService)
    {
        _db = db;
        _propertyService = propertyService;
    }

    public async Task<PropertySubmissionDto> CreateAsync(PropertySubmissionCreateDto dto)
    {
        var entity = dto.ToEntity();
        _db.PropertySubmissions.Add(entity);
        await _db.SaveChangesAsync();
        return entity.ToDto();
    }

    public async Task<PaginatedList<PropertySubmissionDto>> GetAllAsync(int page = 1, int pageSize = 20)
    {
        var query = _db.PropertySubmissions
            .OrderByDescending(ps => ps.CreatedAt)
            .AsQueryable();

        var totalCount = await query.CountAsync();
        var items = await query
            .Skip((page - 1) * pageSize)
            .Take(pageSize)
            .Select(ps => ps.ToDto())
            .ToListAsync();

        return new PaginatedList<PropertySubmissionDto>(items, totalCount, page, pageSize);
    }

    public async Task<PropertySubmissionDto?> GetByIdAsync(int id)
    {
        var entity = await _db.PropertySubmissions.FindAsync(id);
        return entity?.ToDto();
    }

    public async Task<PropertySubmissionDto?> UpdateStatusAsync(int id, SubmissionStatusUpdateDto dto)
    {
        var entity = await _db.PropertySubmissions.FindAsync(id);
        if (entity == null) return null;

        entity.Status = dto.Status;
        entity.AdminNotes = dto.AdminNotes;
        entity.ReviewedAt = DateTime.UtcNow;

        await _db.SaveChangesAsync();
        return entity.ToDto();
    }

    /// <summary>
    /// Approves a submission and creates a draft Property from it.
    /// Admin must provide the agentId and locationId since the submission only has free-text location.
    /// </summary>
    public async Task<PropertyDto?> ApproveAsync(int id, int agentId, int locationId)
    {
        var submission = await _db.PropertySubmissions.FindAsync(id);
        if (submission == null) return null;

        submission.Status = SubmissionStatus.Approved;
        submission.ReviewedAt = DateTime.UtcNow;

        var propertyDto = new PropertyCreateDto
        {
            Title = submission.PropertyTitle,
            Description = submission.PropertyDescription ?? string.Empty,
            Price = submission.Price ?? 0,
            PropertyType = submission.PropertyType,
            ListingType = submission.ListingType,
            Bedrooms = submission.Bedrooms,
            Bathrooms = submission.Bathrooms,
            SizeInSqm = submission.SizeInSqm,
            Status = PropertyStatus.Draft,
            LocationId = locationId,
            AgentId = agentId,
        };

        var property = await _propertyService.CreateAsync(propertyDto);

        await _db.SaveChangesAsync();
        return property;
    }
}
