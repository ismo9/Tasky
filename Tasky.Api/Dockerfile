FROM mcr.microsoft.com/dotnet/aspnet:9.0 AS base
WORKDIR /app
EXPOSE 8080

FROM mcr.microsoft.com/dotnet/sdk:9.0 AS build
WORKDIR /src
COPY ["Tasky.Api/Tasky.Api.csproj", "Tasky.Api/"]
COPY ["Tasky.Application/Tasky.Application.csproj", "Tasky.Application/"]
COPY ["Tasky.Infrastructure/Tasky.Infrastructure.csproj", "Tasky.Infrastructure/"]
COPY ["Tasky.Domain/Tasky.Domain.csproj", "Tasky.Domain/"]
RUN dotnet restore "Tasky.Api/Tasky.Api.csproj"
COPY . .
WORKDIR "/src/Tasky.Api"
RUN dotnet build "Tasky.Api.csproj" -c Release -o /app/build
RUN dotnet publish "Tasky.Api.csproj" -c Release -o /app/publish

FROM base AS final
WORKDIR /app
COPY --from=build /app/publish .
ENTRYPOINT ["dotnet", "Tasky.Api.dll"]
