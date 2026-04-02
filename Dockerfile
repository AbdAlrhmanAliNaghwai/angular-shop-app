# ── Stage 1: Build Angular ──────────────────────────────────────────
FROM node:20-alpine AS angular-build
WORKDIR /app/shop-client
COPY shop-client/package*.json ./
RUN npm install
COPY shop-client/ ./
RUN npm run build -- --configuration production

# ── Stage 2: Build ASP.NET Core ─────────────────────────────────────
FROM mcr.microsoft.com/dotnet/sdk:8.0 AS dotnet-build
WORKDIR /app/ShopApi
COPY ShopApi/*.csproj ./
RUN dotnet restore
COPY ShopApi/ ./
RUN dotnet publish -c Release -o /app/publish

# ── Stage 3: Final image ─────────────────────────────────────────────
FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS final
WORKDIR /app

# Copy published .NET app
COPY --from=dotnet-build /app/publish ./

# Copy Angular build output into wwwroot so ASP.NET Core serves it
COPY --from=angular-build /app/shop-client/dist/shop-client/browser ./wwwroot

ENV ASPNETCORE_URLS=http://+:8080
EXPOSE 8080

ENTRYPOINT ["dotnet", "ShopApi.dll"]
