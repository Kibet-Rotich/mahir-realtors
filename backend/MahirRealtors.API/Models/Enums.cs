namespace MahirRealtors.API.Models;

public enum PropertyType
{
    Apartment,
    House,
    Villa,
    Townhouse,
    Bungalow,
    Mansion,
    Studio,
    Bedsitter,
    Land,
    Commercial,
    Hotel,
    Farm,
    Penthouse,
    Duplex
}

public enum ListingType
{
    Sale,
    Rent,
    Airbnb,
    ShortStay
}

public enum Furnishing
{
    Furnished,
    SemiFurnished,
    Unfurnished,
    NotApplicable
}

public enum PropertyStatus
{
    Active,
    Pending,
    Sold,
    Rented,
    UnderOffer,
    Draft
}

public enum PropertyCondition
{
    New,
    Resale,
    OffPlan
}

public enum LocationType
{
    Region,
    County,
    Town,
    Neighbourhood
}

public enum EnquiryType
{
    General,
    PropertyEnquiry,
    ViewingRequest,
    CallbackRequest,
    PropertySubmission
}

public enum EnquiryStatus
{
    New,
    Read,
    Responded,
    Closed
}

public enum SubmissionStatus
{
    Submitted,
    UnderReview,
    Approved,
    Rejected
}
