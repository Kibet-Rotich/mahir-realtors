using MahirRealtors.API.Data;
using MahirRealtors.API.DTOs;
using MahirRealtors.API.Mappings;
using Microsoft.EntityFrameworkCore;

namespace MahirRealtors.API.Services;

public class AgentService : IAgentService
{
    private readonly AppDbContext _db;

    public AgentService(AppDbContext db) => _db = db;

    public async Task<List<AgentDto>> GetAllAsync()
    {
        return await _db.Agents
            .Include(a => a.Properties)
            .Where(a => a.IsActive)
            .OrderBy(a => a.FirstName)
            .Select(a => a.ToDto())
            .ToListAsync();
    }

    public async Task<AgentDto?> GetByIdAsync(int id)
    {
        var agent = await _db.Agents
            .Include(a => a.Properties)
            .FirstOrDefaultAsync(a => a.Id == id);

        return agent?.ToDto();
    }

    public async Task<AgentDto> CreateAsync(AgentCreateDto dto)
    {
        var entity = dto.ToEntity();
        _db.Agents.Add(entity);
        await _db.SaveChangesAsync();

        return (await _db.Agents
            .Include(a => a.Properties)
            .FirstAsync(a => a.Id == entity.Id)).ToDto();
    }

    public async Task<AgentDto?> UpdateAsync(int id, AgentUpdateDto dto)
    {
        var entity = await _db.Agents.FindAsync(id);
        if (entity == null) return null;

        entity.UpdateFrom(dto);
        await _db.SaveChangesAsync();

        return (await _db.Agents
            .Include(a => a.Properties)
            .FirstAsync(a => a.Id == id)).ToDto();
    }

    public async Task<bool> DeleteAsync(int id)
    {
        var entity = await _db.Agents
            .Include(a => a.Properties)
            .FirstOrDefaultAsync(a => a.Id == id);

        if (entity == null) return false;

        // Soft delete if agent has properties
        if (entity.Properties.Count > 0)
        {
            entity.IsActive = false;
            await _db.SaveChangesAsync();
            return true;
        }

        _db.Agents.Remove(entity);
        await _db.SaveChangesAsync();
        return true;
    }
}
