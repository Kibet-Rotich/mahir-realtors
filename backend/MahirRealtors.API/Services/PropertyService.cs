using MahirRealtors.API.Data;
using MahirRealtors.API.DTOs;
using MahirRealtors.API.Helpers;
using MahirRealtors.API.Mappings;
using MahirRealtors.API.Models;
using Microsoft.EntityFrameworkCore;

namespace MahirRealtors.API.Services;

public class PropertyService : IPropertyService
{
    private readonly AppDbContext _db;

    public PropertyService(AppDbContext db) => _db = db;

    public async Task<PaginatedList<PropertyListDto>> GetAllAsync(PropertySearchDto f)
    {
        var query = _db.Properties
            .Include(p => p.Location)
            .Include(p => p.Agent)
            .Include(p => p.Images)
            .Include(p => p.Amenities)
            .AsQueryable();

        // ── Keyword search ──
        if (!string.IsNullOrWhiteSpace(f.Keyword))
        {
            var kw = f.Keyword.ToLower();
            query = query.Where(p =>
                p.Title.ToLower().Contains(kw) ||
                p.Description.ToLower().Contains(kw) ||
                (p.Address != null && p.Address.ToLower().Contains(kw)));
        }

        // ── Location cascade: check if the property's location is the given
        //    ID or any descendant of it ──
        if (f.LocationId.HasValue)
        {
            var locationIds = await GetLocationAndDescendantIds(f.LocationId.Value);
            query = query.Where(p => locationIds.Contains(p.LocationId));
        }
        else
        {
            if (f.RegionId.HasValue)
            {
                var ids = await GetLocationAndDescendantIds(f.RegionId.Value);
                query = query.Where(p => ids.Contains(p.LocationId));
            }
            if (f.CountyId.HasValue)
            {
                var ids = await GetLocationAndDescendantIds(f.CountyId.Value);
                query = query.Where(p => ids.Contains(p.LocationId));
            }
            if (f.TownId.HasValue)
            {
                var ids = await GetLocationAndDescendantIds(f.TownId.Value);
                query = query.Where(p => ids.Contains(p.LocationId));
            }
        }

        // ── Property type & listing type ──
        if (f.PropertyType.HasValue)
            query = query.Where(p => p.PropertyType == f.PropertyType.Value);

        if (f.ListingType.HasValue)
            query = query.Where(p => p.ListingType == f.ListingType.Value);

        // ── Price range ──
        if (f.MinPrice.HasValue)
            query = query.Where(p => p.Price >= f.MinPrice.Value);
        if (f.MaxPrice.HasValue)
            query = query.Where(p => p.Price <= f.MaxPrice.Value);

        // ── Bedrooms ──
        if (f.MinBedrooms.HasValue)
            query = query.Where(p => p.Bedrooms >= f.MinBedrooms.Value);
        if (f.MaxBedrooms.HasValue)
            query = query.Where(p => p.Bedrooms <= f.MaxBedrooms.Value);

        // ── Bathrooms ──
        if (f.MinBathrooms.HasValue)
            query = query.Where(p => p.Bathrooms >= f.MinBathrooms.Value);

        // ── Size ──
        if (f.MinSize.HasValue)
            query = query.Where(p => p.SizeInSqm >= f.MinSize.Value);
        if (f.MaxSize.HasValue)
            query = query.Where(p => p.SizeInSqm <= f.MaxSize.Value);

        // ── Furnishing ──
        if (f.Furnishing.HasValue)
            query = query.Where(p => p.Furnishing == f.Furnishing.Value);

        // ── Condition ──
        if (f.Condition.HasValue)
            query = query.Where(p => p.Condition == f.Condition.Value);

        // ── Status (default to Active for public) ──
        if (f.Status.HasValue)
            query = query.Where(p => p.Status == f.Status.Value);
        else
            query = query.Where(p => p.Status == PropertyStatus.Active);

        // ── Featured ──
        if (f.IsFeatured.HasValue)
            query = query.Where(p => p.IsFeatured == f.IsFeatured.Value);

        // ── Amenities ──
        if (f.AmenityIds is { Count: > 0 })
        {
            foreach (var amenityId in f.AmenityIds)
            {
                query = query.Where(p => p.Amenities.Any(pa => pa.AmenityId == amenityId));
            }
        }

        // ── Sorting ──
        query = f.SortBy?.ToLower() switch
        {
            "price_asc" => query.OrderBy(p => p.Price),
            "price_desc" => query.OrderByDescending(p => p.Price),
            "oldest" => query.OrderBy(p => p.CreatedAt),
            _ => query.OrderByDescending(p => p.CreatedAt), // newest first
        };

        var page = Math.Max(1, f.Page);
        var pageSize = Math.Clamp(f.PageSize, 1, 50);

        var totalCount = await query.CountAsync();
        var items = await query
            .Skip((page - 1) * pageSize)
            .Take(pageSize)
            .Select(p => p.ToListDto())
            .ToListAsync();

        return new PaginatedList<PropertyListDto>(items, totalCount, page, pageSize);
    }

    public async Task<PropertyDto?> GetByIdAsync(int id)
    {
        var property = await FullQuery().FirstOrDefaultAsync(p => p.Id == id);
        return property?.ToDto();
    }

    public async Task<PropertyDto?> GetBySlugAsync(string slug)
    {
        var property = await FullQuery().FirstOrDefaultAsync(p => p.Slug == slug);
        return property?.ToDto();
    }

    public async Task<List<PropertyListDto>> GetFeaturedAsync(int count = 8)
    {
        return await _db.Properties
            .Include(p => p.Location)
            .Include(p => p.Agent)
            .Include(p => p.Images)
            .Where(p => p.IsFeatured && p.Status == PropertyStatus.Active)
            .OrderByDescending(p => p.CreatedAt)
            .Take(count)
            .Select(p => p.ToListDto())
            .ToListAsync();
    }

    public async Task<List<PropertyListDto>> GetRelatedAsync(int propertyId, int count = 4)
    {
        var property = await _db.Properties.FindAsync(propertyId);
        if (property == null) return new();

        // Related: same location or same type, excluding current
        return await _db.Properties
            .Include(p => p.Location)
            .Include(p => p.Agent)
            .Include(p => p.Images)
            .Where(p => p.Id != propertyId &&
                        p.Status == PropertyStatus.Active &&
                        (p.LocationId == property.LocationId || p.PropertyType == property.PropertyType))
            .OrderByDescending(p => p.LocationId == property.LocationId ? 1 : 0)
            .ThenByDescending(p => p.CreatedAt)
            .Take(count)
            .Select(p => p.ToListDto())
            .ToListAsync();
    }

    public async Task<List<PropertyListDto>> GetByAgentAsync(int agentId)
    {
        return await _db.Properties
            .Include(p => p.Location)
            .Include(p => p.Agent)
            .Include(p => p.Images)
            .Where(p => p.AgentId == agentId)
            .OrderByDescending(p => p.CreatedAt)
            .Select(p => p.ToListDto())
            .ToListAsync();
    }

    public async Task<PropertyDto> CreateAsync(PropertyCreateDto dto)
    {
        var entity = dto.ToEntity();

        // Ensure unique slug
        var baseSlug = entity.Slug;
        var counter = 1;
        while (await _db.Properties.AnyAsync(p => p.Slug == entity.Slug))
        {
            entity.Slug = $"{baseSlug}-{counter++}";
        }

        _db.Properties.Add(entity);

        // Add amenities
        foreach (var amenityId in dto.AmenityIds)
        {
            entity.Amenities.Add(new PropertyAmenity { AmenityId = amenityId });
        }

        await _db.SaveChangesAsync();

        return (await GetByIdAsync(entity.Id))!;
    }

    public async Task<PropertyDto?> UpdateAsync(int id, PropertyUpdateDto dto)
    {
        var entity = await _db.Properties
            .Include(p => p.Amenities)
            .FirstOrDefaultAsync(p => p.Id == id);

        if (entity == null) return null;

        entity.UpdateFrom(dto);

        // Ensure unique slug (excluding self)
        var baseSlug = entity.Slug;
        var counter = 1;
        while (await _db.Properties.AnyAsync(p => p.Slug == entity.Slug && p.Id != id))
        {
            entity.Slug = $"{baseSlug}-{counter++}";
        }

        // Update amenities
        entity.Amenities.Clear();
        foreach (var amenityId in dto.AmenityIds)
        {
            entity.Amenities.Add(new PropertyAmenity { PropertyId = id, AmenityId = amenityId });
        }

        await _db.SaveChangesAsync();
        return (await GetByIdAsync(id))!;
    }

    public async Task<bool> DeleteAsync(int id)
    {
        var entity = await _db.Properties.FindAsync(id);
        if (entity == null) return false;

        _db.Properties.Remove(entity);
        await _db.SaveChangesAsync();
        return true;
    }

    public async Task<List<LocationCountDto>> GetCountByLocationAsync()
    {
        return await _db.Properties
            .Where(p => p.Status == PropertyStatus.Active)
            .GroupBy(p => new { p.LocationId, p.Location.Name })
            .Select(g => new LocationCountDto
            {
                LocationId = g.Key.LocationId,
                LocationName = g.Key.Name,
                Count = g.Count()
            })
            .OrderByDescending(x => x.Count)
            .ToListAsync();
    }

    public async Task<List<CategoryCountDto>> GetCountByCategoryAsync()
    {
        return await _db.Properties
            .Where(p => p.Status == PropertyStatus.Active)
            .GroupBy(p => p.PropertyType)
            .Select(g => new CategoryCountDto
            {
                Category = g.Key.ToString(),
                Count = g.Count()
            })
            .OrderByDescending(x => x.Count)
            .ToListAsync();
    }

    // ── Helpers ──

    private IQueryable<Property> FullQuery() => _db.Properties
        .Include(p => p.Location).ThenInclude(l => l.Parent)
        .Include(p => p.Agent)
        .Include(p => p.Images)
        .Include(p => p.Amenities).ThenInclude(pa => pa.Amenity);

    /// <summary>
    /// Gets the given location ID plus all descendant location IDs (recursive).
    /// Used for cascading location search — searching "Nairobi Region" also finds
    /// properties in Nairobi County, Kilimani, Westlands, etc.
    /// </summary>
    private async Task<List<int>> GetLocationAndDescendantIds(int locationId)
    {
        var allLocations = await _db.Locations
            .Select(l => new { l.Id, l.ParentId })
            .ToListAsync();

        var result = new List<int> { locationId };
        var queue = new Queue<int>();
        queue.Enqueue(locationId);

        while (queue.Count > 0)
        {
            var current = queue.Dequeue();
            var children = allLocations.Where(l => l.ParentId == current).Select(l => l.Id);
            foreach (var childId in children)
            {
                result.Add(childId);
                queue.Enqueue(childId);
            }
        }

        return result;
    }
}
