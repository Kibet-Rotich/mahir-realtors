using MahirRealtors.API.Models;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;

namespace MahirRealtors.API.Data;

public class AppDbContext : IdentityDbContext<ApplicationUser>
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<Property> Properties => Set<Property>();
    public DbSet<Location> Locations => Set<Location>();
    public DbSet<PropertyImage> PropertyImages => Set<PropertyImage>();
    public DbSet<Amenity> Amenities => Set<Amenity>();
    public DbSet<PropertyAmenity> PropertyAmenities => Set<PropertyAmenity>();
    public DbSet<Agent> Agents => Set<Agent>();
    public DbSet<Enquiry> Enquiries => Set<Enquiry>();
    public DbSet<PropertySubmission> PropertySubmissions => Set<PropertySubmission>();
    public DbSet<BlogPost> BlogPosts => Set<BlogPost>();
    public DbSet<SiteSettings> SiteSettings => Set<SiteSettings>();

    protected override void OnModelCreating(ModelBuilder builder)
    {
        base.OnModelCreating(builder);

        var isSqlite = Database.ProviderName?.Contains("Sqlite", StringComparison.OrdinalIgnoreCase) == true;

        // Property
        builder.Entity<Property>(e =>
        {
            e.HasIndex(p => p.Slug).IsUnique();
            e.HasIndex(p => p.Status);
            e.HasIndex(p => p.PropertyType);
            e.HasIndex(p => p.ListingType);
            e.HasIndex(p => p.Price);
            e.HasIndex(p => p.IsFeatured);
            if (!isSqlite)
            {
                e.Property(p => p.Price).HasColumnType("decimal(18,2)");
                e.Property(p => p.SizeInSqm).HasColumnType("decimal(18,2)");
                e.Property(p => p.SizeInAcres).HasColumnType("decimal(18,4)");
            }

            e.HasOne(p => p.Location)
                .WithMany(l => l.Properties)
                .HasForeignKey(p => p.LocationId)
                .OnDelete(DeleteBehavior.Restrict);

            e.HasOne(p => p.Agent)
                .WithMany(a => a.Properties)
                .HasForeignKey(p => p.AgentId)
                .OnDelete(DeleteBehavior.Restrict);
        });

        // Location — self-referencing hierarchy
        builder.Entity<Location>(e =>
        {
            e.HasIndex(l => l.Slug).IsUnique();
            e.HasIndex(l => l.LocationType);

            e.HasOne(l => l.Parent)
                .WithMany(l => l.Children)
                .HasForeignKey(l => l.ParentId)
                .OnDelete(DeleteBehavior.Restrict);
        });

        // PropertyImage
        builder.Entity<PropertyImage>(e =>
        {
            e.HasOne(pi => pi.Property)
                .WithMany(p => p.Images)
                .HasForeignKey(pi => pi.PropertyId)
                .OnDelete(DeleteBehavior.Cascade);
        });

        // PropertyAmenity — composite key
        builder.Entity<PropertyAmenity>(e =>
        {
            e.HasKey(pa => new { pa.PropertyId, pa.AmenityId });

            e.HasOne(pa => pa.Property)
                .WithMany(p => p.Amenities)
                .HasForeignKey(pa => pa.PropertyId)
                .OnDelete(DeleteBehavior.Cascade);

            e.HasOne(pa => pa.Amenity)
                .WithMany(a => a.Properties)
                .HasForeignKey(pa => pa.AmenityId)
                .OnDelete(DeleteBehavior.Cascade);
        });

        // Agent
        builder.Entity<Agent>(e =>
        {
            e.HasOne(a => a.User)
                .WithOne()
                .HasForeignKey<Agent>(a => a.UserId)
                .OnDelete(DeleteBehavior.SetNull);
        });

        // Enquiry
        builder.Entity<Enquiry>(e =>
        {
            e.HasIndex(eq => eq.Status);

            e.HasOne(eq => eq.Property)
                .WithMany()
                .HasForeignKey(eq => eq.PropertyId)
                .OnDelete(DeleteBehavior.SetNull);

            e.HasOne(eq => eq.Agent)
                .WithMany(a => a.Enquiries)
                .HasForeignKey(eq => eq.AgentId)
                .OnDelete(DeleteBehavior.SetNull);
        });

        // BlogPost
        builder.Entity<BlogPost>(e =>
        {
            e.HasIndex(b => b.Slug).IsUnique();
            e.HasIndex(b => b.IsPublished);

            e.HasOne(b => b.Author)
                .WithMany()
                .HasForeignKey(b => b.AuthorId)
                .OnDelete(DeleteBehavior.SetNull);
        });

        // PropertySubmission
        builder.Entity<PropertySubmission>(e =>
        {
            e.HasIndex(ps => ps.Status);
            if (!isSqlite)
            {
                e.Property(ps => ps.Price).HasColumnType("decimal(18,2)");
                e.Property(ps => ps.SizeInSqm).HasColumnType("decimal(18,2)");
            }
        });

        SeedData(builder);
    }

    private static void SeedData(ModelBuilder builder)
    {
        // ── Regions (IDs 1–8) ──
        var regions = new List<Location>
        {
            new() { Id = 1, Name = "Nairobi", Slug = "nairobi", LocationType = LocationType.Region, IsActive = true },
            new() { Id = 2, Name = "Central", Slug = "central", LocationType = LocationType.Region, IsActive = true },
            new() { Id = 3, Name = "Coast", Slug = "coast", LocationType = LocationType.Region, IsActive = true },
            new() { Id = 4, Name = "Eastern", Slug = "eastern", LocationType = LocationType.Region, IsActive = true },
            new() { Id = 5, Name = "North Eastern", Slug = "north-eastern", LocationType = LocationType.Region, IsActive = true },
            new() { Id = 6, Name = "Nyanza", Slug = "nyanza", LocationType = LocationType.Region, IsActive = true },
            new() { Id = 7, Name = "Rift Valley", Slug = "rift-valley", LocationType = LocationType.Region, IsActive = true },
            new() { Id = 8, Name = "Western", Slug = "western", LocationType = LocationType.Region, IsActive = true },
        };

        // ── Counties (IDs 100–146) ──
        var counties = new List<Location>
        {
            // Nairobi Region
            new() { Id = 100, Name = "Nairobi County", Slug = "nairobi-county", LocationType = LocationType.County, ParentId = 1, IsActive = true },

            // Central Region
            new() { Id = 101, Name = "Kiambu", Slug = "kiambu", LocationType = LocationType.County, ParentId = 2, IsActive = true },
            new() { Id = 102, Name = "Kirinyaga", Slug = "kirinyaga", LocationType = LocationType.County, ParentId = 2, IsActive = true },
            new() { Id = 103, Name = "Murang'a", Slug = "muranga", LocationType = LocationType.County, ParentId = 2, IsActive = true },
            new() { Id = 104, Name = "Nyandarua", Slug = "nyandarua", LocationType = LocationType.County, ParentId = 2, IsActive = true },
            new() { Id = 105, Name = "Nyeri", Slug = "nyeri", LocationType = LocationType.County, ParentId = 2, IsActive = true },

            // Coast Region
            new() { Id = 106, Name = "Kilifi", Slug = "kilifi", LocationType = LocationType.County, ParentId = 3, IsActive = true },
            new() { Id = 107, Name = "Kwale", Slug = "kwale", LocationType = LocationType.County, ParentId = 3, IsActive = true },
            new() { Id = 108, Name = "Lamu", Slug = "lamu", LocationType = LocationType.County, ParentId = 3, IsActive = true },
            new() { Id = 109, Name = "Mombasa", Slug = "mombasa", LocationType = LocationType.County, ParentId = 3, IsActive = true },
            new() { Id = 110, Name = "Taita-Taveta", Slug = "taita-taveta", LocationType = LocationType.County, ParentId = 3, IsActive = true },
            new() { Id = 111, Name = "Tana River", Slug = "tana-river", LocationType = LocationType.County, ParentId = 3, IsActive = true },

            // Eastern Region
            new() { Id = 112, Name = "Embu", Slug = "embu", LocationType = LocationType.County, ParentId = 4, IsActive = true },
            new() { Id = 113, Name = "Isiolo", Slug = "isiolo", LocationType = LocationType.County, ParentId = 4, IsActive = true },
            new() { Id = 114, Name = "Kitui", Slug = "kitui", LocationType = LocationType.County, ParentId = 4, IsActive = true },
            new() { Id = 115, Name = "Machakos", Slug = "machakos", LocationType = LocationType.County, ParentId = 4, IsActive = true },
            new() { Id = 116, Name = "Makueni", Slug = "makueni", LocationType = LocationType.County, ParentId = 4, IsActive = true },
            new() { Id = 117, Name = "Marsabit", Slug = "marsabit", LocationType = LocationType.County, ParentId = 4, IsActive = true },
            new() { Id = 118, Name = "Meru", Slug = "meru", LocationType = LocationType.County, ParentId = 4, IsActive = true },
            new() { Id = 119, Name = "Tharaka-Nithi", Slug = "tharaka-nithi", LocationType = LocationType.County, ParentId = 4, IsActive = true },

            // North Eastern Region
            new() { Id = 120, Name = "Garissa", Slug = "garissa", LocationType = LocationType.County, ParentId = 5, IsActive = true },
            new() { Id = 121, Name = "Mandera", Slug = "mandera", LocationType = LocationType.County, ParentId = 5, IsActive = true },
            new() { Id = 122, Name = "Wajir", Slug = "wajir", LocationType = LocationType.County, ParentId = 5, IsActive = true },

            // Nyanza Region
            new() { Id = 123, Name = "Homa Bay", Slug = "homa-bay", LocationType = LocationType.County, ParentId = 6, IsActive = true },
            new() { Id = 124, Name = "Kisii", Slug = "kisii", LocationType = LocationType.County, ParentId = 6, IsActive = true },
            new() { Id = 125, Name = "Kisumu", Slug = "kisumu", LocationType = LocationType.County, ParentId = 6, IsActive = true },
            new() { Id = 126, Name = "Migori", Slug = "migori", LocationType = LocationType.County, ParentId = 6, IsActive = true },
            new() { Id = 127, Name = "Nyamira", Slug = "nyamira", LocationType = LocationType.County, ParentId = 6, IsActive = true },
            new() { Id = 128, Name = "Siaya", Slug = "siaya", LocationType = LocationType.County, ParentId = 6, IsActive = true },

            // Rift Valley Region
            new() { Id = 129, Name = "Baringo", Slug = "baringo", LocationType = LocationType.County, ParentId = 7, IsActive = true },
            new() { Id = 130, Name = "Bomet", Slug = "bomet", LocationType = LocationType.County, ParentId = 7, IsActive = true },
            new() { Id = 131, Name = "Elgeyo-Marakwet", Slug = "elgeyo-marakwet", LocationType = LocationType.County, ParentId = 7, IsActive = true },
            new() { Id = 132, Name = "Kajiado", Slug = "kajiado", LocationType = LocationType.County, ParentId = 7, IsActive = true },
            new() { Id = 133, Name = "Kericho", Slug = "kericho", LocationType = LocationType.County, ParentId = 7, IsActive = true },
            new() { Id = 134, Name = "Laikipia", Slug = "laikipia", LocationType = LocationType.County, ParentId = 7, IsActive = true },
            new() { Id = 135, Name = "Nakuru", Slug = "nakuru", LocationType = LocationType.County, ParentId = 7, IsActive = true },
            new() { Id = 136, Name = "Nandi", Slug = "nandi", LocationType = LocationType.County, ParentId = 7, IsActive = true },
            new() { Id = 137, Name = "Narok", Slug = "narok", LocationType = LocationType.County, ParentId = 7, IsActive = true },
            new() { Id = 138, Name = "Samburu", Slug = "samburu", LocationType = LocationType.County, ParentId = 7, IsActive = true },
            new() { Id = 139, Name = "Trans-Nzoia", Slug = "trans-nzoia", LocationType = LocationType.County, ParentId = 7, IsActive = true },
            new() { Id = 140, Name = "Turkana", Slug = "turkana", LocationType = LocationType.County, ParentId = 7, IsActive = true },
            new() { Id = 141, Name = "Uasin Gishu", Slug = "uasin-gishu", LocationType = LocationType.County, ParentId = 7, IsActive = true },
            new() { Id = 142, Name = "West Pokot", Slug = "west-pokot", LocationType = LocationType.County, ParentId = 7, IsActive = true },

            // Western Region
            new() { Id = 143, Name = "Bungoma", Slug = "bungoma", LocationType = LocationType.County, ParentId = 8, IsActive = true },
            new() { Id = 144, Name = "Busia", Slug = "busia", LocationType = LocationType.County, ParentId = 8, IsActive = true },
            new() { Id = 145, Name = "Kakamega", Slug = "kakamega", LocationType = LocationType.County, ParentId = 8, IsActive = true },
            new() { Id = 146, Name = "Vihiga", Slug = "vihiga", LocationType = LocationType.County, ParentId = 8, IsActive = true },
        };

        // ── Sample Towns under Nairobi County ──
        var towns = new List<Location>
        {
            new() { Id = 200, Name = "Kilimani", Slug = "kilimani", LocationType = LocationType.Town, ParentId = 100, IsActive = true },
            new() { Id = 201, Name = "Westlands", Slug = "westlands", LocationType = LocationType.Town, ParentId = 100, IsActive = true },
            new() { Id = 202, Name = "Karen", Slug = "karen", LocationType = LocationType.Town, ParentId = 100, IsActive = true },
            new() { Id = 203, Name = "Runda", Slug = "runda", LocationType = LocationType.Town, ParentId = 100, IsActive = true },
            new() { Id = 204, Name = "Lavington", Slug = "lavington", LocationType = LocationType.Town, ParentId = 100, IsActive = true },
            new() { Id = 205, Name = "Kileleshwa", Slug = "kileleshwa", LocationType = LocationType.Town, ParentId = 100, IsActive = true },
            new() { Id = 206, Name = "Langata", Slug = "langata", LocationType = LocationType.Town, ParentId = 100, IsActive = true },
            new() { Id = 207, Name = "Parklands", Slug = "parklands", LocationType = LocationType.Town, ParentId = 100, IsActive = true },
        };

        builder.Entity<Location>().HasData(regions);
        builder.Entity<Location>().HasData(counties);
        builder.Entity<Location>().HasData(towns);

        // ── Amenities ──
        builder.Entity<Amenity>().HasData(
            new Amenity { Id = 1, Name = "Swimming Pool", Icon = "pool", Category = "Recreation" },
            new Amenity { Id = 2, Name = "Gym", Icon = "dumbbell", Category = "Recreation" },
            new Amenity { Id = 3, Name = "Parking", Icon = "car", Category = "Facilities" },
            new Amenity { Id = 4, Name = "24/7 Security", Icon = "shield", Category = "Security" },
            new Amenity { Id = 5, Name = "CCTV", Icon = "camera", Category = "Security" },
            new Amenity { Id = 6, Name = "Security Guard", Icon = "user-shield", Category = "Security" },
            new Amenity { Id = 7, Name = "Garden", Icon = "tree", Category = "Outdoor" },
            new Amenity { Id = 8, Name = "Elevator", Icon = "arrow-up", Category = "Facilities" },
            new Amenity { Id = 9, Name = "Balcony", Icon = "home", Category = "Outdoor" },
            new Amenity { Id = 10, Name = "Rooftop", Icon = "building", Category = "Outdoor" },
            new Amenity { Id = 11, Name = "Generator", Icon = "bolt", Category = "Utilities" },
            new Amenity { Id = 12, Name = "Borehole", Icon = "droplet", Category = "Utilities" },
            new Amenity { Id = 13, Name = "Solar", Icon = "sun", Category = "Utilities" },
            new Amenity { Id = 14, Name = "Fiber Internet", Icon = "wifi", Category = "Utilities" },
            new Amenity { Id = 15, Name = "Air Conditioning", Icon = "snowflake", Category = "Comfort" },
            new Amenity { Id = 16, Name = "Servant Quarters", Icon = "door-open", Category = "Facilities" },
            new Amenity { Id = 17, Name = "Walk-in Closet", Icon = "shirt", Category = "Comfort" },
            new Amenity { Id = 18, Name = "En-suite", Icon = "bath", Category = "Comfort" },
            new Amenity { Id = 19, Name = "Pet Friendly", Icon = "paw", Category = "Lifestyle" },
            new Amenity { Id = 20, Name = "Wheelchair Accessible", Icon = "wheelchair", Category = "Accessibility" },
            new Amenity { Id = 21, Name = "Children's Play Area", Icon = "child", Category = "Recreation" },
            new Amenity { Id = 22, Name = "Clubhouse", Icon = "users", Category = "Recreation" }
        );

        // ── Default Site Settings ──
        builder.Entity<SiteSettings>().HasData(new SiteSettings
        {
            Id = 1,
            CompanyName = "Mahir Realtors",
            CompanyPhone = "+254 700 000000",
            CompanyEmail = "info@mahirrealtors.co.ke",
            CompanyAddress = "Nairobi, Kenya",
            WhatsAppNumber = "+254700000000",
            MissionStatement = "Your one-stop property platform across Kenya. We connect buyers, sellers, and renters with their perfect property.",
            AboutText = "Mahir Realtors is a comprehensive real estate marketplace serving the Kenyan property market. We cover property sales, rentals, Airbnb accommodation, land, commercial properties, and property management across all 47 counties."
        });
    }
}
