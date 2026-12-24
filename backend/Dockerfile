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
