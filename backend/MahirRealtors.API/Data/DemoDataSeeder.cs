using MahirRealtors.API.Models;
using Microsoft.EntityFrameworkCore;

namespace MahirRealtors.API.Data;

public static class DemoDataSeeder
{
    public static async Task SeedDemoDataAsync(AppDbContext db)
    {
        if (await db.Agents.AnyAsync()) return;

        var agents = new List<Agent>
        {
            new() { FirstName = "James", LastName = "Kamau", Email = "james.kamau@mahirrealtors.co.ke", Phone = "+254 712 345678", WhatsAppNumber = "+254712345678", Bio = "James has over 12 years of experience in Nairobi's prime residential market. He specialises in luxury apartments and villas in Kilimani, Westlands, and Karen.", PhotoUrl = "/images/agents/agent-1.jpg", Title = "Senior Property Consultant", AreasServed = "Kilimani, Westlands, Karen, Lavington", Specialities = "Luxury Apartments, Villas, Penthouses" },
            new() { FirstName = "Grace", LastName = "Wanjiku", Email = "grace.wanjiku@mahirrealtors.co.ke", Phone = "+254 722 987654", WhatsAppNumber = "+254722987654", Bio = "Grace is Mahir Realtors' top-performing agent. With a background in architecture, she provides clients with unique insights into property value and design quality.", PhotoUrl = "/images/agents/agent-2.jpg", Title = "Principal Agent", AreasServed = "Runda, Muthaiga, Kileleshwa, Parklands", Specialities = "High-End Residential, Developments" },
            new() { FirstName = "David", LastName = "Ochieng", Email = "david.ochieng@mahirrealtors.co.ke", Phone = "+254 733 456789", WhatsAppNumber = "+254733456789", Bio = "David covers the coastal property market with deep knowledge of Mombasa, Diani, and Malindi. He handles residential sales, holiday homes, and Airbnb investments.", PhotoUrl = "/images/agents/agent-3.jpg", Title = "Coast Region Manager", AreasServed = "Nyali, Diani, Malindi, Bamburi", Specialities = "Beach Properties, Airbnb, Hotels" },
            new() { FirstName = "Amina", LastName = "Hassan", Email = "amina.hassan@mahirrealtors.co.ke", Phone = "+254 745 112233", WhatsAppNumber = "+254745112233", Bio = "Amina specialises in commercial properties and land across Nairobi and its satellite towns. She has closed over KES 2B in transactions.", PhotoUrl = "/images/agents/agent-4.jpg", Title = "Commercial Property Specialist", AreasServed = "Westlands, Upper Hill, Kitengela, Thika", Specialities = "Commercial, Land, Industrial" },
            new() { FirstName = "Peter", LastName = "Mwangi", Email = "peter.mwangi@mahirrealtors.co.ke", Phone = "+254 701 334455", WhatsAppNumber = "+254701334455", Bio = "Peter focuses on affordable housing and suburban developments in Kiambu County and the greater Nairobi metro area.", PhotoUrl = "/images/agents/agent-5.jpg", Title = "Residential Sales Agent", AreasServed = "Ruaka, Ruiru, Juja, Thika, Syokimau", Specialities = "Affordable Housing, Townhouses, Land" },
            new() { FirstName = "Lucy", LastName = "Chebet", Email = "lucy.chebet@mahirrealtors.co.ke", Phone = "+254 718 667788", WhatsAppNumber = "+254718667788", Bio = "Lucy manages the Rift Valley portfolio including Nakuru, Naivasha, and Eldoret. She is experienced in agricultural land and farm properties.", PhotoUrl = "/images/agents/agent-6.jpg", Title = "Rift Valley Agent", AreasServed = "Nakuru, Naivasha, Eldoret, Nanyuki", Specialities = "Farms, Agricultural Land, Residential" },
        };
        db.Agents.AddRange(agents);
        await db.SaveChangesAsync();

        // Extra towns
        var extraTowns = new (string Name, string Slug, int ParentId)[]
        {
            ("Nyali", "nyali", 109), ("Diani", "diani", 107), ("Malindi", "malindi", 106), ("Bamburi", "bamburi", 109),
            ("Thika", "thika", 101), ("Ruaka", "ruaka", 101), ("Ruiru", "ruiru", 101), ("Juja", "juja", 101),
            ("Nakuru Town", "nakuru-town", 135), ("Naivasha", "naivasha", 135),
            ("Kitengela", "kitengela", 132), ("Ongata Rongai", "ongata-rongai", 132), ("Ngong", "ngong", 132),
            ("Kisumu Town", "kisumu-town", 125), ("Eldoret", "eldoret", 141),
            ("Syokimau", "syokimau", 115), ("Athi River", "athi-river", 115),
        };

        foreach (var t in extraTowns)
        {
            if (!await db.Locations.AnyAsync(l => l.Slug == t.Slug))
                db.Locations.Add(new Location { Name = t.Name, Slug = t.Slug, LocationType = LocationType.Town, ParentId = t.ParentId, IsActive = true });
        }
        await db.SaveChangesAsync();

        var loc = await db.Locations.ToDictionaryAsync(l => l.Slug, l => l.Id);
        int L(string slug) => loc.ContainsKey(slug) ? loc[slug] : loc["kilimani"];

        var a1 = agents[0].Id; var a2 = agents[1].Id; var a3 = agents[2].Id;
        var a4 = agents[3].Id; var a5 = agents[4].Id; var a6 = agents[5].Id;

        var properties = new List<Property>
        {
            new() { Title = "Modern 3-Bedroom Apartment in Kilimani with City Views", Slug = "modern-3-bed-apartment-kilimani", Description = "Stunning contemporary apartment in the heart of Kilimani with panoramic city views. This beautifully finished unit features an open-plan living area, modern kitchen with granite countertops, master en-suite with walk-in closet, and a spacious balcony.", Price = 18500000, PropertyType = PropertyType.Apartment, ListingType = ListingType.Sale, Bedrooms = 3, Bathrooms = 2, SizeInSqm = 150, YearBuilt = 2023, Parking = 2, FloorNumber = 8, Furnishing = Furnishing.Furnished, Status = PropertyStatus.Active, Condition = PropertyCondition.New, IsFeatured = true, IsVerified = true, Address = "Argwings Kodhek Road, Kilimani", Latitude = -1.2921, Longitude = 36.7846, LocationId = L("kilimani"), AgentId = a1 },
            new() { Title = "Elegant 5-Bedroom Villa on Half Acre in Karen", Slug = "elegant-5-bed-villa-karen", Description = "Magnificent family home set on a lush half-acre garden in the prestigious Karen neighbourhood. Features include a grand foyer, formal living and dining rooms, family room with fireplace, gourmet kitchen, home office, and a master suite with private terrace.", Price = 85000000, PropertyType = PropertyType.Villa, ListingType = ListingType.Sale, Bedrooms = 5, Bathrooms = 4, SizeInSqm = 450, SizeInAcres = 0.5m, YearBuilt = 2021, Parking = 3, Furnishing = Furnishing.Furnished, Status = PropertyStatus.Active, Condition = PropertyCondition.Resale, IsFeatured = true, IsVerified = true, Address = "Karen Road, Karen", Latitude = -1.3188, Longitude = 36.7117, LocationId = L("karen"), AgentId = a2 },
            new() { Title = "Beachfront 2-Bedroom Apartment in Nyali", Slug = "beachfront-2-bed-nyali", Description = "Wake up to the sound of the Indian Ocean in this gorgeous beachfront apartment. Direct beach access, open-plan living with floor-to-ceiling windows, fully fitted kitchen, and a large balcony overlooking the ocean.", Price = 15000000, PropertyType = PropertyType.Apartment, ListingType = ListingType.Sale, Bedrooms = 2, Bathrooms = 2, SizeInSqm = 120, YearBuilt = 2022, Parking = 1, FloorNumber = 5, Furnishing = Furnishing.Furnished, Status = PropertyStatus.Active, Condition = PropertyCondition.Resale, IsFeatured = true, IsVerified = true, Address = "Links Road, Nyali, Mombasa", Latitude = -4.0338, Longitude = 39.6983, LocationId = L("nyali"), AgentId = a3 },
            new() { Title = "Fully Furnished Studio Apartment in Westlands", Slug = "furnished-studio-westlands", Description = "Stylish and fully furnished studio apartment ideal for young professionals. Features a modern kitchenette, smart TV, high-speed fiber internet, and access to a co-working lounge.", Price = 45000, PropertyType = PropertyType.Studio, ListingType = ListingType.Rent, Bedrooms = 1, Bathrooms = 1, SizeInSqm = 35, YearBuilt = 2024, FloorNumber = 12, Furnishing = Furnishing.Furnished, Status = PropertyStatus.Active, Condition = PropertyCondition.Resale, LocationId = L("westlands"), AgentId = a1 },
            new() { Title = "Luxury Penthouse with Rooftop Jacuzzi - Kilimani", Slug = "luxury-penthouse-kilimani", Description = "Exclusive penthouse living at its finest. This duplex penthouse features 3 bedrooms, a private rooftop terrace with jacuzzi, indoor-outdoor entertainment space, chef's kitchen, and breathtaking 360-degree city views.", Price = 25000, PropertyType = PropertyType.Penthouse, ListingType = ListingType.Airbnb, Bedrooms = 3, Bathrooms = 3, SizeInSqm = 250, YearBuilt = 2024, Parking = 2, FloorNumber = 15, Furnishing = Furnishing.Furnished, Status = PropertyStatus.Active, Condition = PropertyCondition.Resale, IsFeatured = true, IsVerified = true, Address = "Lenana Road, Kilimani", Latitude = -1.2878, Longitude = 36.7854, LocationId = L("kilimani"), AgentId = a1 },
            new() { Title = "4-Bedroom Townhouse in Ruaka with DSQ", Slug = "townhouse-4-bed-ruaka", Description = "Brand new 4-bedroom townhouse in a gated community in Ruaka. Each unit sits on its own title with a small garden.", Price = 16500000, PropertyType = PropertyType.Townhouse, ListingType = ListingType.Sale, Bedrooms = 4, Bathrooms = 4, SizeInSqm = 220, YearBuilt = 2025, Parking = 2, Furnishing = Furnishing.SemiFurnished, Status = PropertyStatus.Active, Condition = PropertyCondition.New, Address = "Ruaka, Kiambu", LocationId = L("ruaka"), AgentId = a5 },
            new() { Title = "Prime Office Space in Westlands - 2,500 sqft", Slug = "prime-office-westlands", Description = "Modern open-plan office space on Waiyaki Way with excellent natural lighting. Features a reception area, 4 partitioned offices, boardroom, kitchenette, and server room.", Price = 250000, PropertyType = PropertyType.Commercial, ListingType = ListingType.Rent, SizeInSqm = 232, YearBuilt = 2020, Parking = 5, FloorNumber = 6, Furnishing = Furnishing.NotApplicable, Status = PropertyStatus.Active, Condition = PropertyCondition.Resale, Address = "Waiyaki Way, Westlands", LocationId = L("westlands"), AgentId = a4 },
            new() { Title = "Prime 1/4 Acre Plot in Kitengela - Ready Title", Slug = "quarter-acre-kitengela", Description = "Well-located quarter-acre plot in Kitengela, 500m from the tarmac road. Ready title deed available. Ideal for residential development.", Price = 3500000, PropertyType = PropertyType.Land, ListingType = ListingType.Sale, SizeInAcres = 0.25m, Furnishing = Furnishing.NotApplicable, Status = PropertyStatus.Active, Condition = PropertyCondition.Resale, Address = "Kitengela, Kajiado", LocationId = L("kitengela"), AgentId = a4 },
            new() { Title = "Tropical 4-Bedroom Villa with Pool - Diani Beach", Slug = "tropical-villa-diani-beach", Description = "Escape to paradise in this stunning Swahili-style villa just 200m from Diani Beach. Features 4 spacious bedrooms, an infinity pool, outdoor dining pavilion, and lush tropical gardens.", Price = 35000, PropertyType = PropertyType.Villa, ListingType = ListingType.Airbnb, Bedrooms = 4, Bathrooms = 4, SizeInSqm = 350, SizeInAcres = 0.75m, YearBuilt = 2019, Parking = 2, Furnishing = Furnishing.Furnished, Status = PropertyStatus.Active, Condition = PropertyCondition.Resale, IsFeatured = true, IsVerified = true, Address = "Diani Beach Road, Kwale", LocationId = L("diani"), AgentId = a3 },
            new() { Title = "10-Acre Farm with Farmhouse - Naivasha", Slug = "farm-10-acres-naivasha", Description = "Productive 10-acre farm near Lake Naivasha with a 3-bedroom farmhouse, borehole, irrigation system, and greenhouse.", Price = 45000000, PropertyType = PropertyType.Farm, ListingType = ListingType.Sale, Bedrooms = 3, Bathrooms = 2, SizeInSqm = 180, SizeInAcres = 10.0m, YearBuilt = 2010, Parking = 2, Furnishing = Furnishing.NotApplicable, Status = PropertyStatus.Active, Condition = PropertyCondition.Resale, IsFeatured = true, Address = "South Lake Road, Naivasha", LocationId = L("naivasha"), AgentId = a6 },
            new() { Title = "Spacious 2-Bedroom Apartment for Rent - Kileleshwa", Slug = "spacious-2-bed-rent-kileleshwa", Description = "Bright and airy 2-bedroom apartment in a quiet Kileleshwa neighbourhood with large living room, modern kitchen, master en-suite, and balcony.", Price = 75000, PropertyType = PropertyType.Apartment, ListingType = ListingType.Rent, Bedrooms = 2, Bathrooms = 2, SizeInSqm = 100, YearBuilt = 2018, Parking = 1, FloorNumber = 3, Furnishing = Furnishing.SemiFurnished, Status = PropertyStatus.Active, Condition = PropertyCondition.Resale, Address = "Othaya Road, Kileleshwa", LocationId = L("kileleshwa"), AgentId = a2 },
            new() { Title = "Prestigious 6-Bedroom Mansion on 1 Acre - Runda", Slug = "prestigious-mansion-runda", Description = "An architectural masterpiece in Runda's most exclusive enclave. This 6-bedroom mansion features imported Italian marble floors, a wine cellar, home theatre, infinity pool, and tennis court.", Price = 250000000, PropertyType = PropertyType.Mansion, ListingType = ListingType.Sale, Bedrooms = 6, Bathrooms = 7, SizeInSqm = 800, SizeInAcres = 1.0m, YearBuilt = 2022, Parking = 4, Furnishing = Furnishing.Furnished, Status = PropertyStatus.Active, Condition = PropertyCondition.Resale, IsFeatured = true, IsVerified = true, Address = "Runda Drive, Runda", LocationId = L("runda"), AgentId = a2 },
            new() { Title = "3-Bedroom Bungalow with Garden - Ngong", Slug = "bungalow-3-bed-ngong", Description = "Charming 3-bedroom bungalow in a serene Ngong estate with a spacious living room, all bedrooms en-suite, and a large garden.", Price = 12000000, PropertyType = PropertyType.Bungalow, ListingType = ListingType.Sale, Bedrooms = 3, Bathrooms = 3, SizeInSqm = 160, SizeInAcres = 0.125m, YearBuilt = 2017, Parking = 1, Furnishing = Furnishing.NotApplicable, Status = PropertyStatus.Active, Condition = PropertyCondition.Resale, Address = "Ngong Town, Kajiado", LocationId = L("ngong"), AgentId = a5 },
            new() { Title = "Boutique Beach Hotel with 20 Rooms - Malindi", Slug = "boutique-hotel-malindi", Description = "Turnkey boutique hotel on the Malindi beachfront. 20 fully furnished rooms, restaurant, bar, conference room, pool, and spa. Currently at 65% occupancy.", Price = 180000000, PropertyType = PropertyType.Hotel, ListingType = ListingType.Sale, Bedrooms = 20, Bathrooms = 20, SizeInSqm = 1500, SizeInAcres = 1.5m, YearBuilt = 2015, Parking = 10, Furnishing = Furnishing.NotApplicable, Status = PropertyStatus.Active, Condition = PropertyCondition.Resale, IsFeatured = true, Address = "Marine Park Road, Malindi", LocationId = L("malindi"), AgentId = a3 },
            new() { Title = "Modern 3-Bedroom Duplex - Lavington", Slug = "modern-duplex-lavington", Description = "Contemporary duplex apartment in a low-rise development in Lavington with open-plan living, all en-suite bedrooms, and hardwood floors.", Price = 22000000, PropertyType = PropertyType.Duplex, ListingType = ListingType.Sale, Bedrooms = 3, Bathrooms = 3, SizeInSqm = 185, YearBuilt = 2024, Parking = 2, Furnishing = Furnishing.Furnished, Status = PropertyStatus.Active, Condition = PropertyCondition.New, Address = "James Gichuru Road, Lavington", LocationId = L("lavington"), AgentId = a1 },
            new() { Title = "1/8 Acre Plot Near JKUAT - Juja", Slug = "eighth-acre-juja", Description = "Affordable residential plot near Jomo Kenyatta University. Perfect for student hostels or residential development. Title deed ready.", Price = 1800000, PropertyType = PropertyType.Land, ListingType = ListingType.Sale, SizeInAcres = 0.125m, Furnishing = Furnishing.NotApplicable, Status = PropertyStatus.Active, Condition = PropertyCondition.Resale, Address = "Juja, Kiambu", LocationId = L("juja"), AgentId = a5 },
            new() { Title = "Modern Bedsitter for Rent - Athi River", Slug = "bedsitter-rent-athi-river", Description = "Newly built bedsitter in a secure compound in Athi River with tiled living area, kitchenette, and modern bathroom.", Price = 12000, PropertyType = PropertyType.Bedsitter, ListingType = ListingType.Rent, Bedrooms = 1, Bathrooms = 1, SizeInSqm = 25, YearBuilt = 2025, FloorNumber = 2, Furnishing = Furnishing.NotApplicable, Status = PropertyStatus.Active, Condition = PropertyCondition.New, Address = "Athi River, Machakos", LocationId = L("athi-river"), AgentId = a5 },
            new() { Title = "3-Bedroom Apartment Near SGR Station - Syokimau", Slug = "apartment-3-bed-syokimau", Description = "Affordable 3-bedroom apartment in Syokimau, just 5 minutes from the SGR station. Open-plan living, modern kitchen, master en-suite.", Price = 7500000, PropertyType = PropertyType.Apartment, ListingType = ListingType.Sale, Bedrooms = 3, Bathrooms = 2, SizeInSqm = 110, YearBuilt = 2024, Parking = 1, FloorNumber = 4, Furnishing = Furnishing.NotApplicable, Status = PropertyStatus.Active, Condition = PropertyCondition.New, Address = "Syokimau, Machakos", LocationId = L("syokimau"), AgentId = a5 },
            new() { Title = "Chic 1-Bedroom Airbnb - Parklands", Slug = "chic-airbnb-parklands", Description = "Beautifully designed 1-bedroom Airbnb in vibrant Parklands. Fully furnished with queen bed, smart TV, Netflix, fast WiFi, and self check-in.", Price = 5500, PropertyType = PropertyType.Apartment, ListingType = ListingType.Airbnb, Bedrooms = 1, Bathrooms = 1, SizeInSqm = 45, YearBuilt = 2023, Parking = 1, FloorNumber = 7, Furnishing = Furnishing.Furnished, Status = PropertyStatus.Active, Condition = PropertyCondition.Resale, Address = "Third Parklands Avenue", LocationId = L("parklands"), AgentId = a1 },
            new() { Title = "Retail Space in Upcoming Mall - Kitengela", Slug = "retail-space-kitengela", Description = "Prime 150sqm retail space in a new shopping mall in Kitengela. Ground floor with high foot traffic.", Price = 180000, PropertyType = PropertyType.Commercial, ListingType = ListingType.Rent, SizeInSqm = 150, YearBuilt = 2025, Furnishing = Furnishing.NotApplicable, Status = PropertyStatus.Active, Condition = PropertyCondition.New, Address = "Namanga Road, Kitengela", LocationId = L("kitengela"), AgentId = a4 },
            new() { Title = "Pet-Friendly 2-Bedroom Apartment - Langata", Slug = "pet-friendly-2bed-langata", Description = "Spacious ground-floor apartment in Langata with a private garden - perfect for pet owners.", Price = 65000, PropertyType = PropertyType.Apartment, ListingType = ListingType.Rent, Bedrooms = 2, Bathrooms = 2, SizeInSqm = 95, YearBuilt = 2016, Parking = 1, Furnishing = Furnishing.SemiFurnished, Status = PropertyStatus.Active, Condition = PropertyCondition.Resale, Address = "Langata South Road, Langata", LocationId = L("langata"), AgentId = a2 },
            new() { Title = "Contemporary 4-Bedroom House - Lavington", Slug = "contemporary-house-lavington", Description = "Architect-designed 4-bedroom home with double-volume living room, chef's kitchen, heated pool, and solar panels.", Price = 55000000, PropertyType = PropertyType.House, ListingType = ListingType.Sale, Bedrooms = 4, Bathrooms = 4, SizeInSqm = 320, SizeInAcres = 0.33m, YearBuilt = 2023, Parking = 2, Furnishing = Furnishing.Furnished, Status = PropertyStatus.Active, Condition = PropertyCondition.Resale, IsFeatured = true, IsVerified = true, Address = "Muthangari, Lavington", LocationId = L("lavington"), AgentId = a1 },
            new() { Title = "2-Bedroom Apartment for Rent - Eldoret CBD", Slug = "2-bed-rent-eldoret", Description = "Comfortable 2-bedroom apartment in the heart of Eldoret. Walking distance of Eldoret Town Centre and Zion Mall.", Price = 25000, PropertyType = PropertyType.Apartment, ListingType = ListingType.Rent, Bedrooms = 2, Bathrooms = 1, SizeInSqm = 80, YearBuilt = 2020, Parking = 1, FloorNumber = 3, Furnishing = Furnishing.NotApplicable, Status = PropertyStatus.Active, Condition = PropertyCondition.Resale, Address = "Uganda Road, Eldoret", LocationId = L("eldoret"), AgentId = a6 },
            new() { Title = "5-Acre Ranch with Views of Mt Kenya - Nanyuki", Slug = "5-acre-ranch-nanyuki", Description = "Breathtaking 5-acre parcel on the Laikipia plateau with unobstructed views of Mount Kenya. Natural springs and indigenous trees.", Price = 12000000, PropertyType = PropertyType.Land, ListingType = ListingType.Sale, SizeInAcres = 5.0m, Furnishing = Furnishing.NotApplicable, Status = PropertyStatus.Active, Condition = PropertyCondition.Resale, IsFeatured = true, Address = "Nanyuki, Laikipia", LocationId = L("naivasha"), AgentId = a6 },
            new() { Title = "Fully Serviced 2-Bed Holiday Apartment - Bamburi", Slug = "serviced-holiday-bamburi", Description = "Fully serviced 2-bedroom apartment just minutes from Bamburi Beach with housekeeping and pool.", Price = 8500, PropertyType = PropertyType.Apartment, ListingType = ListingType.ShortStay, Bedrooms = 2, Bathrooms = 1, SizeInSqm = 85, YearBuilt = 2021, Parking = 1, FloorNumber = 3, Furnishing = Furnishing.Furnished, Status = PropertyStatus.Active, Condition = PropertyCondition.Resale, Address = "Bamburi Beach Road, Mombasa", LocationId = L("bamburi"), AgentId = a3 },
        };

        db.Properties.AddRange(properties);
        await db.SaveChangesAsync();

        // Images
        var imgs = new List<PropertyImage>();
        string[] urls = {
            "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800",
            "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800",
            "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=800",
            "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800",
            "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800",
            "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?w=800",
            "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800",
            "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800",
            "https://images.unsplash.com/photo-1499793983394-12042d5ee8f6?w=800",
            "https://images.unsplash.com/photo-1500076656116-558758c991c1?w=800",
            "https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?w=800",
            "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800",
            "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800",
            "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800",
            "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800",
            "https://images.unsplash.com/photo-1628624747186-a941c476b7ef?w=800",
            "https://images.unsplash.com/photo-1536376072261-38c75010e6c9?w=800",
            "https://images.unsplash.com/photo-1574362848149-11496d93a7c7?w=800",
            "https://images.unsplash.com/photo-1560448075-cbc16bb4af8e?w=800",
            "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800",
            "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800",
            "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800",
            "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800",
            "https://images.unsplash.com/photo-1489493887464-892be6d1daae?w=800",
            "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800",
        };
        for (int i = 0; i < properties.Count && i < urls.Length; i++)
        {
            imgs.Add(new PropertyImage { PropertyId = properties[i].Id, Url = urls[i], ThumbnailUrl = urls[i].Replace("w=800", "w=400"), AltText = properties[i].Title, DisplayOrder = 0, IsPrimary = true });
        }
        db.PropertyImages.AddRange(imgs);

        // Amenity links
        int[][] amenityMap = {
            [1,2,3,4,5,8,9,14], [1,7,3,4,12,16,18], [1,2,4,11,9,3], [2,4,5,14,10],
            [1,2,4,3,15,14,8,17], [3,4,12,18,7], [3,4,8,11,14], [],
            [1,7,4,3,15,18], [12,13,7], [4,3,7,21], [1,2,4,5,6,7,11,12,13,16,18,17,15],
            [12,13,7,18,3], [1,4,11,15,14,3], [3,4,18,17,7], [], [],
            [4,12,3,21], [14,4,3], [], [4,3,7,19], [1,4,13,12,7,18,17,3], [], [], [1,4,3,15],
        };
        for (int i = 0; i < properties.Count && i < amenityMap.Length; i++)
        {
            foreach (var amenityId in amenityMap[i])
                db.PropertyAmenities.Add(new PropertyAmenity { PropertyId = properties[i].Id, AmenityId = amenityId });
        }
        await db.SaveChangesAsync();

        // Blog posts
        db.BlogPosts.AddRange(
            new BlogPost { Title = "Top 10 Neighbourhoods to Buy Property in Nairobi in 2027", Slug = "top-10-neighbourhoods-nairobi-2027", Excerpt = "Discover the best neighbourhoods in Nairobi for property investment in 2027.", CoverImageUrl = "https://images.unsplash.com/photo-1611348586804-61bf6c080437?w=800", Category = "Investment", Tags = "nairobi,investment,buying guide", Content = "<p>Nairobi remains the heartbeat of Kenya's property market. Kilimani, Karen, Westlands, Ruaka, and Lavington lead the way for 2027.</p>", IsPublished = true, PublishedAt = new DateTime(2026, 12, 1) },
            new BlogPost { Title = "A Complete Guide to Buying Land in Kenya", Slug = "complete-guide-buying-land-kenya", Excerpt = "Everything you need to know about buying land in Kenya.", CoverImageUrl = "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800", Category = "Guides", Tags = "land,buying guide,title deed", Content = "<p>Land is one of the most popular investments in Kenya. Learn about title deed verification, due diligence, and common red flags.</p>", IsPublished = true, PublishedAt = new DateTime(2026, 11, 20) },
            new BlogPost { Title = "Why Diani Beach is Kenya's Best Airbnb Investment", Slug = "diani-beach-airbnb-investment", Excerpt = "Discover why Diani Beach properties deliver some of the best Airbnb returns in East Africa.", CoverImageUrl = "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800", Category = "Investment", Tags = "diani,airbnb,coast", Content = "<p>Diani Beach has consistently ranked among Africa's best beaches. A well-managed 2-bedroom can generate KES 8,000-15,000 per night in peak season.</p>", IsPublished = true, PublishedAt = new DateTime(2026, 11, 10) },
            new BlogPost { Title = "Understanding Property Taxes in Kenya - 2027 Update", Slug = "property-taxes-kenya-2027", Excerpt = "A clear breakdown of stamp duty, capital gains tax, rental income tax, and land rates.", CoverImageUrl = "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800", Category = "Legal & Finance", Tags = "taxes,stamp duty", Content = "<p>Property ownership in Kenya comes with several tax obligations including stamp duty (4% urban, 2% rural), capital gains tax (5%), and rental income tax.</p>", IsPublished = true, PublishedAt = new DateTime(2026, 10, 28) },
            new BlogPost { Title = "First-Time Home Buyer? Here's How to Get a Mortgage in Kenya", Slug = "mortgage-guide-first-time-buyers-kenya", Excerpt = "A step-by-step guide to getting your first mortgage in Kenya.", CoverImageUrl = "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800", Category = "Guides", Tags = "mortgage,first-time buyer", Content = "<p>Most banks require proof of income (minimum KES 100,000/month), 6-12 months of bank statements, and a 10-20% deposit. KCB, Equity, and Stanbic are major providers.</p>", IsPublished = true, PublishedAt = new DateTime(2026, 10, 15) },
            new BlogPost { Title = "Naivasha vs Nanyuki: Where to Buy Your Country Retreat", Slug = "naivasha-vs-nanyuki-country-retreat", Excerpt = "Comparing two of Kenya's most popular countryside retreats for property buyers.", CoverImageUrl = "https://images.unsplash.com/photo-1489493887464-892be6d1daae?w=800", Category = "Lifestyle", Tags = "naivasha,nanyuki,countryside", Content = "<p>Naivasha (90km from Nairobi, KES 2-10M/acre) vs Nanyuki (200km, KES 1-8M/acre). Both offer excellent value compared to Nairobi's suburbs.</p>", IsPublished = true, PublishedAt = new DateTime(2026, 10, 5) }
        );
        await db.SaveChangesAsync();
    }
}
