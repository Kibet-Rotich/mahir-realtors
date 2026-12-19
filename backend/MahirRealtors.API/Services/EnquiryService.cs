using MahirRealtors.API.Data;
using MahirRealtors.API.DTOs;
using MahirRealtors.API.Helpers;
using MahirRealtors.API.Mappings;
using Microsoft.EntityFrameworkCore;

namespace MahirRealtors.API.Services;

public class EnquiryService : IEnquiryService
{
    private readonly AppDbContext _db;

    public EnquiryService(AppDbContext db) => _db = db;

    public async Task<EnquiryDto> CreateAsync(EnquiryCreateDto dto)
    {
        var entity = dto.ToEntity();

        // Auto-assign to the property's agent if enquiry is about a property
        if (entity.PropertyId.HasValue)
        {
            var property = await _db.Properties.FindAsync(entity.PropertyId.Value);
            if (property != null)
            {
                entity.AgentId = property.AgentId;
            }
        }

        _db.Enquiries.Add(entity);
        await _db.SaveChangesAsync();

        return (await FullQuery().FirstAsync(e => e.Id == entity.Id)).ToDto();
    }

    public async Task<PaginatedList<EnquiryDto>> GetAllAsync(int page = 1, int pageSize = 20)
    {
        var query = FullQuery().OrderByDescending(e => e.CreatedAt);

        var totalCount = await query.CountAsync();
        var items = await query
            .Skip((page - 1) * pageSize)
            .Take(pageSize)
            .Select(e => e.ToDto())
            .ToListAsync();

        return new PaginatedList<EnquiryDto>(items, totalCount, page, pageSize);
    }

    public async Task<EnquiryDto?> GetByIdAsync(int id)
    {
        var enquiry = await FullQuery().FirstOrDefaultAsync(e => e.Id == id);
        return enquiry?.ToDto();
    }

    public async Task<EnquiryDto?> UpdateStatusAsync(int id, EnquiryStatusUpdateDto dto)
    {
        var entity = await _db.Enquiries.FindAsync(id);
        if (entity == null) return null;

        entity.Status = dto.Status;
        if (dto.AgentId.HasValue)
            entity.AgentId = dto.AgentId.Value;

        await _db.SaveChangesAsync();

        return (await FullQuery().FirstAsync(e => e.Id == id)).ToDto();
    }

    public async Task<List<EnquiryDto>> GetByPropertyAsync(int propertyId)
    {
        return await FullQuery()
            .Where(e => e.PropertyId == propertyId)
            .OrderByDescending(e => e.CreatedAt)
            .Select(e => e.ToDto())
            .ToListAsync();
    }

    public async Task<List<EnquiryDto>> GetByAgentAsync(int agentId)
    {
        return await FullQuery()
            .Where(e => e.AgentId == agentId)
            .OrderByDescending(e => e.CreatedAt)
            .Select(e => e.ToDto())
            .ToListAsync();
    }

    private IQueryable<Models.Enquiry> FullQuery() => _db.Enquiries
        .Include(e => e.Property)
        .Include(e => e.Agent);
}
