using System.Text.RegularExpressions;

namespace MahirRealtors.API.Helpers;

public static partial class SlugHelper
{
    public static string GenerateSlug(string text)
    {
        var slug = text.ToLowerInvariant().Trim();
        slug = slug.Replace("'", "");
        slug = NonAlphaNum().Replace(slug, "-");
        slug = MultipleDashes().Replace(slug, "-");
        slug = slug.Trim('-');
        return slug;
    }

    public static string GenerateUniqueSlug(string text, Func<string, bool> slugExists)
    {
        var baseSlug = GenerateSlug(text);
        var slug = baseSlug;
        var counter = 1;

        while (slugExists(slug))
        {
            slug = $"{baseSlug}-{counter}";
            counter++;
        }

        return slug;
    }

    [GeneratedRegex(@"[^a-z0-9\s-]")]
    private static partial Regex NonAlphaNum();

    [GeneratedRegex(@"-{2,}")]
    private static partial Regex MultipleDashes();
}
