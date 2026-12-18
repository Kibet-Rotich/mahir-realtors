using MahirRealtors.API.DTOs;
using MahirRealtors.API.Helpers;
using MahirRealtors.API.Models;

namespace MahirRealtors.API.Mappings;

public static class MappingExtensions
{
    // ── Property ──

    public static PropertyDto ToDto(this Property p) => new()
    {
        Id = p.Id,
        Title = p.Title,
        Slug = p.Slug,
        Description = p.Description,
        Price = p.Price,
        Currency = p.Currency,
        PropertyType = p.PropertyType.ToString(),
        ListingType = p.ListingType.ToString(),
        Bedrooms = p.Bedrooms,
        Bathrooms = p.Bathrooms,
        SizeInSqm = p.SizeInSqm,
        SizeInAcres = p.SizeInAcres,
        YearBuilt = p.YearBuilt,
        Parking = p.Parking,
        FloorNumber = p.FloorNumber,
        Furnishing = p.Furnishing.ToString(),
        Status = p.Status.ToString(),
        Condition = p.Condition.ToString(),
        IsFeatured = p.IsFeatured,
        IsVerified = p.IsVerified,
        Address = p.Address,
        Latitude = p.Latitude,
        Longitude = p.Longitude,
        Location = p.Location?.ToDto() ?? new LocationDto(),
        Agent = p.Agent?.ToDto() ?? new AgentDto(),
        Images = p.Images.Select(i => i.ToDto()).OrderBy(i => i.DisplayOrder).ToList(),
        Amenities = p.Amenities.Select(pa => pa.Amenity.ToDto()).ToList(),
        CreatedAt = p.CreatedAt,
        UpdatedAt = p.UpdatedAt,
    };

    public static PropertyListDto ToListDto(this Property p) => new()
    {
        Id = p.Id,
        Title = p.Title,
        Slug = p.Slug,
        Price = p.Price,
        Currency = p.Currency,
        PropertyType = p.PropertyType.ToString(),
        ListingType = p.ListingType.ToString(),
        Bedrooms = p.Bedrooms,
        Bathrooms = p.Bathrooms,
        SizeInSqm = p.SizeInSqm,
        SizeInAcres = p.SizeInAcres,
        Furnishing = p.Furnishing.ToString(),
        Status = p.Status.ToString(),
        IsFeatured = p.IsFeatured,
        PrimaryImageUrl = p.Images.FirstOrDefault(i => i.IsPrimary)?.Url ?? p.Images.FirstOrDefault()?.Url,
        LocationName = p.Location?.Name ?? string.Empty,
        Address = p.Address,
        AgentName = p.Agent?.FullName ?? string.Empty,
        CreatedAt = p.CreatedAt,
    };

    public static Property ToEntity(this PropertyCreateDto dto) => new()
    {
        Title = dto.Title,
        Slug = SlugHelper.GenerateSlug(dto.Title),
        Description = dto.Description,
        Price = dto.Price,
        Currency = dto.Currency,
        PropertyType = dto.PropertyType,
        ListingType = dto.ListingType,
        Bedrooms = dto.Bedrooms,
        Bathrooms = dto.Bathrooms,
        SizeInSqm = dto.SizeInSqm,
        SizeInAcres = dto.SizeInAcres,
        YearBuilt = dto.YearBuilt,
        Parking = dto.Parking,
        FloorNumber = dto.FloorNumber,
        Furnishing = dto.Furnishing,
        Status = dto.Status,
        Condition = dto.Condition,
        IsFeatured = dto.IsFeatured,
        Address = dto.Address,
        Latitude = dto.Latitude,
        Longitude = dto.Longitude,
        LocationId = dto.LocationId,
        AgentId = dto.AgentId,
    };

    public static void UpdateFrom(this Property entity, PropertyUpdateDto dto)
    {
        entity.Title = dto.Title;
        entity.Slug = SlugHelper.GenerateSlug(dto.Title);
        entity.Description = dto.Description;
        entity.Price = dto.Price;
        entity.Currency = dto.Currency;
        entity.PropertyType = dto.PropertyType;
        entity.ListingType = dto.ListingType;
        entity.Bedrooms = dto.Bedrooms;
        entity.Bathrooms = dto.Bathrooms;
        entity.SizeInSqm = dto.SizeInSqm;
        entity.SizeInAcres = dto.SizeInAcres;
        entity.YearBuilt = dto.YearBuilt;
        entity.Parking = dto.Parking;
        entity.FloorNumber = dto.FloorNumber;
        entity.Furnishing = dto.Furnishing;
        entity.Status = dto.Status;
        entity.Condition = dto.Condition;
        entity.IsFeatured = dto.IsFeatured;
        entity.Address = dto.Address;
        entity.Latitude = dto.Latitude;
        entity.Longitude = dto.Longitude;
        entity.LocationId = dto.LocationId;
        entity.AgentId = dto.AgentId;
        entity.UpdatedAt = DateTime.UtcNow;
    }

    // ── PropertyImage ──

    public static PropertyImageDto ToDto(this PropertyImage img) => new()
    {
        Id = img.Id,
        Url = img.Url,
        ThumbnailUrl = img.ThumbnailUrl,
        AltText = img.AltText,
        DisplayOrder = img.DisplayOrder,
        IsPrimary = img.IsPrimary,
    };

    // ── Amenity ──

    public static AmenityDto ToDto(this Amenity a) => new()
    {
        Id = a.Id,
        Name = a.Name,
        Icon = a.Icon,
        Category = a.Category,
    };

    // ── Location ──

    public static LocationDto ToDto(this Location l) => new()
    {
        Id = l.Id,
        Name = l.Name,
        Slug = l.Slug,
        Description = l.Description,
        LocationType = l.LocationType.ToString(),
        ParentId = l.ParentId,
        ParentName = l.Parent?.Name,
        IsActive = l.IsActive,
        PropertyCount = l.Properties?.Count ?? 0,
    };

    public static LocationTreeDto ToTreeDto(this Location l) => new()
    {
        Id = l.Id,
        Name = l.Name,
        Slug = l.Slug,
        LocationType = l.LocationType.ToString(),
        Children = l.Children?.Where(c => c.IsActive).Select(c => c.ToTreeDto()).ToList() ?? new(),
    };

    public static Location ToEntity(this LocationCreateDto dto) => new()
    {
        Name = dto.Name,
        Slug = SlugHelper.GenerateSlug(dto.Name),
        Description = dto.Description,
        LocationType = dto.LocationType,
        ParentId = dto.ParentId,
        IsActive = dto.IsActive,
    };

    // ── Agent ──

    public static AgentDto ToDto(this Agent a) => new()
    {
        Id = a.Id,
        FirstName = a.FirstName,
        LastName = a.LastName,
        FullName = a.FullName,
        Email = a.Email,
        Phone = a.Phone,
        WhatsAppNumber = a.WhatsAppNumber,
        Bio = a.Bio,
        PhotoUrl = a.PhotoUrl,
        Title = a.Title,
        AreasServed = a.AreasServed,
        Specialities = a.Specialities,
        IsActive = a.IsActive,
        PropertyCount = a.Properties?.Count ?? 0,
    };

    public static Agent ToEntity(this AgentCreateDto dto) => new()
    {
        FirstName = dto.FirstName,
        LastName = dto.LastName,
        Email = dto.Email,
        Phone = dto.Phone,
        WhatsAppNumber = dto.WhatsAppNumber,
        Bio = dto.Bio,
        PhotoUrl = dto.PhotoUrl,
        Title = dto.Title,
        AreasServed = dto.AreasServed,
        Specialities = dto.Specialities,
        IsActive = dto.IsActive,
    };

    public static void UpdateFrom(this Agent entity, AgentUpdateDto dto)
    {
        entity.FirstName = dto.FirstName;
        entity.LastName = dto.LastName;
        entity.Email = dto.Email;
        entity.Phone = dto.Phone;
        entity.WhatsAppNumber = dto.WhatsAppNumber;
        entity.Bio = dto.Bio;
        entity.PhotoUrl = dto.PhotoUrl;
        entity.Title = dto.Title;
        entity.AreasServed = dto.AreasServed;
        entity.Specialities = dto.Specialities;
        entity.IsActive = dto.IsActive;
    }

    // ── Enquiry ──

    public static EnquiryDto ToDto(this Enquiry e) => new()
    {
        Id = e.Id,
        FullName = e.FullName,
        Email = e.Email,
        Phone = e.Phone,
        Message = e.Message,
        EnquiryType = e.EnquiryType.ToString(),
        PropertyId = e.PropertyId,
        PropertyTitle = e.Property?.Title,
        PreferredDate = e.PreferredDate,
        PreferredTime = e.PreferredTime,
        Status = e.Status.ToString(),
        AgentId = e.AgentId,
        AgentName = e.Agent?.FullName,
        CreatedAt = e.CreatedAt,
    };

    public static Enquiry ToEntity(this EnquiryCreateDto dto) => new()
    {
        FullName = dto.FullName,
        Email = dto.Email,
        Phone = dto.Phone,
        Message = dto.Message,
        EnquiryType = dto.EnquiryType,
        PropertyId = dto.PropertyId,
        PreferredDate = dto.PreferredDate,
        PreferredTime = dto.PreferredTime,
    };

    // ── PropertySubmission ──

    public static PropertySubmissionDto ToDto(this PropertySubmission ps) => new()
    {
        Id = ps.Id,
        OwnerName = ps.OwnerName,
        OwnerEmail = ps.OwnerEmail,
        OwnerPhone = ps.OwnerPhone,
        PropertyTitle = ps.PropertyTitle,
        PropertyDescription = ps.PropertyDescription,
        PropertyType = ps.PropertyType.ToString(),
        ListingType = ps.ListingType.ToString(),
        Price = ps.Price,
        Bedrooms = ps.Bedrooms,
        Bathrooms = ps.Bathrooms,
        SizeInSqm = ps.SizeInSqm,
        LocationDescription = ps.LocationDescription,
        Status = ps.Status.ToString(),
        AdminNotes = ps.AdminNotes,
        CreatedAt = ps.CreatedAt,
        ReviewedAt = ps.ReviewedAt,
    };

    public static PropertySubmission ToEntity(this PropertySubmissionCreateDto dto) => new()
    {
        OwnerName = dto.OwnerName,
        OwnerEmail = dto.OwnerEmail,
        OwnerPhone = dto.OwnerPhone,
        PropertyTitle = dto.PropertyTitle,
        PropertyDescription = dto.PropertyDescription,
        PropertyType = dto.PropertyType,
        ListingType = dto.ListingType,
        Price = dto.Price,
        Bedrooms = dto.Bedrooms,
        Bathrooms = dto.Bathrooms,
        SizeInSqm = dto.SizeInSqm,
        LocationDescription = dto.LocationDescription,
    };

    // ── BlogPost ──

    public static BlogPostDto ToDto(this BlogPost b) => new()
    {
        Id = b.Id,
        Title = b.Title,
        Slug = b.Slug,
        Content = b.Content,
        Excerpt = b.Excerpt,
        CoverImageUrl = b.CoverImageUrl,
        Category = b.Category,
        Tags = b.Tags,
        AuthorId = b.AuthorId,
        AuthorName = b.Author?.FullName,
        IsPublished = b.IsPublished,
        PublishedAt = b.PublishedAt,
        CreatedAt = b.CreatedAt,
        UpdatedAt = b.UpdatedAt,
    };

    public static BlogPostListDto ToListDto(this BlogPost b) => new()
    {
        Id = b.Id,
        Title = b.Title,
        Slug = b.Slug,
        Excerpt = b.Excerpt,
        CoverImageUrl = b.CoverImageUrl,
        Category = b.Category,
        AuthorName = b.Author?.FullName,
        PublishedAt = b.PublishedAt,
    };

    public static BlogPost ToEntity(this BlogPostCreateDto dto, string authorId) => new()
    {
        Title = dto.Title,
        Slug = SlugHelper.GenerateSlug(dto.Title),
        Content = dto.Content,
        Excerpt = dto.Excerpt,
        CoverImageUrl = dto.CoverImageUrl,
        Category = dto.Category,
        Tags = dto.Tags,
        AuthorId = authorId,
        IsPublished = dto.IsPublished,
        PublishedAt = dto.IsPublished ? DateTime.UtcNow : null,
    };

    public static void UpdateFrom(this BlogPost entity, BlogPostUpdateDto dto)
    {
        entity.Title = dto.Title;
        entity.Slug = SlugHelper.GenerateSlug(dto.Title);
        entity.Content = dto.Content;
        entity.Excerpt = dto.Excerpt;
        entity.CoverImageUrl = dto.CoverImageUrl;
        entity.Category = dto.Category;
        entity.Tags = dto.Tags;
        entity.UpdatedAt = DateTime.UtcNow;

        if (dto.IsPublished && !entity.IsPublished)
        {
            entity.PublishedAt = DateTime.UtcNow;
        }
        entity.IsPublished = dto.IsPublished;
    }

    // ── SiteSettings ──

    public static SiteSettingsDto ToDto(this SiteSettings s) => new()
    {
        CompanyName = s.CompanyName,
        CompanyPhone = s.CompanyPhone,
        CompanyEmail = s.CompanyEmail,
        CompanyAddress = s.CompanyAddress,
        WhatsAppNumber = s.WhatsAppNumber,
        FacebookUrl = s.FacebookUrl,
        InstagramUrl = s.InstagramUrl,
        TwitterUrl = s.TwitterUrl,
        TikTokUrl = s.TikTokUrl,
        AboutText = s.AboutText,
        MissionStatement = s.MissionStatement,
        LogoUrl = s.LogoUrl,
        FaviconUrl = s.FaviconUrl,
    };

    public static void UpdateFrom(this SiteSettings entity, SiteSettingsDto dto)
    {
        entity.CompanyName = dto.CompanyName;
        entity.CompanyPhone = dto.CompanyPhone;
        entity.CompanyEmail = dto.CompanyEmail;
        entity.CompanyAddress = dto.CompanyAddress;
        entity.WhatsAppNumber = dto.WhatsAppNumber;
        entity.FacebookUrl = dto.FacebookUrl;
        entity.InstagramUrl = dto.InstagramUrl;
        entity.TwitterUrl = dto.TwitterUrl;
        entity.TikTokUrl = dto.TikTokUrl;
        entity.AboutText = dto.AboutText;
        entity.MissionStatement = dto.MissionStatement;
        entity.LogoUrl = dto.LogoUrl;
        entity.FaviconUrl = dto.FaviconUrl;
    }
}
