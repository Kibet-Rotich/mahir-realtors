# Mahir Realtors — Deployment Guide

Deploy the frontend on **Vercel** (free) and the backend on **Render** (free tier).

---

## 1. Frontend — Vercel (Free)

Vercel is made by the Next.js team. Zero config, instant deploys.

### Steps

1. Push your frontend code to GitHub (the `frontend/` folder needs its own repo, or use a monorepo)

2. Go to [vercel.com](https://vercel.com) and sign in with GitHub

3. Click **"Add New" → "Project"**

4. Import your GitHub repo

5. Configure:
   - **Framework Preset**: Next.js (auto-detected)
   - **Root Directory**: `frontend` (if monorepo) or leave blank (if separate repo)
   - **Environment Variables**:
     ```
     NEXT_PUBLIC_API_URL = https://your-backend.onrender.com/api
     ```

6. Click **Deploy**

That's it. Vercel gives you a URL like `mahir-realtors.vercel.app`.

### Custom Domain (Optional)
- In Vercel dashboard → Settings → Domains
- Add your domain and update DNS as instructed


---

## 2. Backend API — Render (Free Tier)

### Prerequisites
- A `Dockerfile` in the backend folder (created below)
- A cloud database (see Section 3)

### Create the Dockerfile

Create `backend/Dockerfile`:

```dockerfile
FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src
COPY MahirRealtors.API/MahirRealtors.API.csproj MahirRealtors.API/
RUN dotnet restore MahirRealtors.API/MahirRealtors.API.csproj
COPY . .
WORKDIR /src/MahirRealtors.API
RUN dotnet publish -c Release -o /app/publish

FROM mcr.microsoft.com/dotnet/aspnet:10.0
WORKDIR /app
COPY --from=build /app/publish .
EXPOSE 8080
ENV ASPNETCORE_URLS=http://+:8080
ENTRYPOINT ["dotnet", "MahirRealtors.API.dll"]
```

### Deploy to Render

1. Push your backend code to GitHub

2. Go to [render.com](https://render.com) and sign in

3. Click **"New" → "Web Service"**

4. Connect your GitHub repo

5. Configure:
   - **Name**: `mahir-realtors-api`
   - **Region**: Choose closest to Kenya (Frankfurt or Singapore)
   - **Runtime**: Docker
   - **Docker Context Directory**: `backend` (if monorepo)
   - **Instance Type**: Free
   - **Environment Variables**:
     ```
     ConnectionStrings__DefaultConnection = <your-cloud-db-connection-string>
     Jwt__Key = YourSuperSecretKeyThatIsAtLeast32CharactersLong!
     Jwt__Issuer = MahirRealtorsAPI
     Jwt__Audience = MahirRealtorsClient
     ASPNETCORE_ENVIRONMENT = Production
     ```

6. Click **Create Web Service**

Your API will be at `https://mahir-realtors-api.onrender.com`

> **Note**: Free tier spins down after 15 min of inactivity. First request after sleep takes ~30 seconds. Fine for a demo.


---

## 3. Database Options

SQL Server isn't free in the cloud. Pick one:

### Option A: Azure SQL Database (Free Tier) — Recommended

Microsoft offers a free Azure SQL database (100K vCore seconds/month, 32GB storage).

1. Go to [portal.azure.com](https://portal.azure.com)
2. Create a **SQL Database**
3. Choose **Free offer** (available once per subscription)
4. Server: Create new, choose a region
5. Authentication: SQL authentication (set username/password)
6. After creation, go to **Networking** → Allow Azure services
7. Connection string format:
   ```
   Server=tcp:yourserver.database.windows.net,1433;Database=MahirRealtorsDb;User ID=yourusername;Password=yourpassword;Encrypt=True;TrustServerCertificate=False;
   ```

### Option B: Switch to SQLite (Simplest for Demo)

No external database needed — data lives in the container. Downside: data resets on each deploy.

1. In `MahirRealtors.API.csproj`, add:
   ```xml
   <PackageReference Include="Microsoft.EntityFrameworkCore.Sqlite" Version="9.0.0" />
   ```

2. In `Program.cs`, change:
   ```csharp
   // Replace this:
   builder.Services.AddDbContext<AppDbContext>(options =>
       options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));

   // With this:
   builder.Services.AddDbContext<AppDbContext>(options =>
       options.UseSqlite("Data Source=mahirrealtors.db"));
   ```

3. Create a new migration:
   ```bash
   dotnet ef migrations add SwitchToSqlite
   dotnet ef database update
   ```

### Option C: Use PostgreSQL on Render (Free, requires code change)

Render offers free PostgreSQL. Requires switching EF Core provider.

1. Add `Npgsql.EntityFrameworkCore.PostgreSQL` package
2. Change `UseSqlServer()` to `UseNpgsql()`
3. Create new migrations
4. Render gives you the connection string automatically


---

## 4. CORS Configuration

Update `Program.cs` to allow your Vercel domain:

```csharp
builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(policy =>
    {
        policy.WithOrigins(
            "http://localhost:3000",
            "https://your-app.vercel.app",  // Add your Vercel URL
            "https://yourdomain.co.ke"       // Add custom domain if any
        )
        .AllowAnyHeader()
        .AllowAnyMethod();
    });
});
```


---

## 5. Quick Deploy Checklist

- [ ] Push frontend to GitHub
- [ ] Push backend to GitHub
- [ ] Create cloud database (Azure SQL free tier)
- [ ] Deploy backend on Render with connection string
- [ ] Test backend: `https://your-api.onrender.com/api/properties`
- [ ] Deploy frontend on Vercel with `NEXT_PUBLIC_API_URL`
- [ ] Test frontend loads and shows properties
- [ ] Update CORS in backend to allow Vercel domain
- [ ] Redeploy backend


---

## Estimated Costs

| Service | Plan | Cost |
|---------|------|------|
| Vercel (Frontend) | Hobby | Free |
| Render (Backend) | Free | Free |
| Azure SQL | Free tier | Free (100K vCores/month) |
| **Total** | | **$0/month** |

For production, upgrade Render to Starter ($7/mo) to avoid cold starts, and Azure SQL to Basic ($5/mo) for reliability.
