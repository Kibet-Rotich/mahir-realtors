using MahirRealtors.API.Data;
using MahirRealtors.API.DTOs;
using MahirRealtors.API.Helpers;
using MahirRealtors.API.Mappings;
using MahirRealtors.API.Models;
using Microsoft.EntityFrameworkCore;

namespace MahirRealtors.API.Services;

public class LocationService : ILocationService
{
    private readonly AppDbContext _db;

    public LocationService(AppDbContext db) => _db = db;

    public async Task<List<LocationDto>> GetAllAsync()
    {
        return await _db.Locations
            .Include(l => l.Parent)
            .Include(l => l.Properties)
            .Where(l => l.IsActive)
            .OrderBy(l => l.LocationType)
            .ThenBy(l => l.Name)
            .Select(l => l.ToDto())
            .ToListAsync();
    }

    public async Task<List<LocationTreeDto>> GetTreeAsync()
    {
        // Load all active locations into memory for tree building
        var all = await _db.Locations
            .Where(l => l.IsActive)
            .Include(l => l.Children)
            .ToListAsync();

        // Build tree from roots (regions — no parent)
        var roots = all
            .Where(l => l.ParentId == null)
            .OrderBy(l => l.Name)
            .Select(l => BuildTree(l, all))
            .ToList();

        return roots;
    }

    public async Task<List<LocationDto>> GetByTypeAsync(LocationType type)
    {
        return await _db.Locations
            .Include(l => l.Parent)
            .Include(l => l.Properties)
            .Where(l => l.IsActive && l.LocationType == type)
            .OrderBy(l => l.Name)
            .Select(l => l.ToDto())
            .ToListAsync();
    }

    public async Task<List<LocationDto>> GetChildrenAsync(int parentId)
    {
        return await _db.Locations
            .Include(l => l.Parent)
            .Include(l => l.Properties)
            .Where(l => l.IsActive && l.ParentId == parentId)
            .OrderBy(l => l.Name)
            .Select(l => l.ToDto())
            .ToListAsync();
    }

    public async Task<LocationDto?> GetBySlugAsync(string slug)
    {
        var location = await _db.Locations
            .Include(l => l.Parent)
            .Include(l => l.Properties)
            .FirstOrDefaultAsync(l => l.Slug == slug);

        return location?.ToDto();
    }

    public async Task<LocationDto> CreateAsync(LocationCreateDto dto)
    {
        var entity = dto.ToEntity();

        // Ensure unique slug
        var baseSlug = entity.Slug;
        var counter = 1;
        while (await _db.Locations.AnyAsync(l => l.Slug == entity.Slug))
        {
            entity.Slug = $"{baseSlug}-{counter++}";
        }

        _db.Locations.Add(entity);
        await _db.SaveChangesAsync();

        return (await _db.Locations
            .Include(l => l.Parent)
            .Include(l => l.Properties)
            .FirstAsync(l => l.Id == entity.Id)).ToDto();
    }

    public async Task<LocationDto?> UpdateAsync(int id, LocationUpdateDto dto)
    {
        var entity = await _db.Locations.FindAsync(id);
        if (entity == null) return null;

        entity.Name = dto.Name;
        entity.Slug = SlugHelper.GenerateSlug(dto.Name);
        entity.Description = dto.Description;
        entity.LocationType = dto.LocationType;
        entity.ParentId = dto.ParentId;
        entity.IsActive = dto.IsActive;

        var baseSlug = entity.Slug;
        var counter = 1;
        while (await _db.Locations.AnyAsync(l => l.Slug == entity.Slug && l.Id != id))
        {
            entity.Slug = $"{baseSlug}-{counter++}";
        }

        await _db.SaveChangesAsync();

        return (await _db.Locations
            .Include(l => l.Parent)
            .Include(l => l.Properties)
            .FirstAsync(l => l.Id == id)).ToDto();
    }

    public async Task<bool> DeleteAsync(int id)
    {
        var entity = await _db.Locations
            .Include(l => l.Children)
            .Include(l => l.Properties)
            .FirstOrDefaultAsync(l => l.Id == id);

        if (entity == null) return false;

        // Don't delete if it has children or properties
        if (entity.Children.Count > 0 || entity.Properties.Count > 0)
            return false;

        _db.Locations.Remove(entity);
        await _db.SaveChangesAsync();
        return true;
    }

    private static LocationTreeDto BuildTree(Location location, List<Location> all)
    {
        var children = all
            .Where(l => l.ParentId == location.Id && l.IsActive)
            .OrderBy(l => l.Name)
            .Select(child => BuildTree(child, all))
            .ToList();

        return new LocationTreeDto
        {
            Id = location.Id,
            Name = location.Name,
            Slug = location.Slug,
            LocationType = location.LocationType.ToString(),
            Children = children,
        };
    }
}
