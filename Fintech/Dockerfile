# --- Stage 1: базовый runtime ---
FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS base
WORKDIR /app
EXPOSE 80
EXPOSE 443

# --- Stage 2: build ---
FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
ARG BUILD_CONFIGURATION=Debug
WORKDIR /src

# Копируем .sln и csproj всех проектов
COPY ["Fintech.sln", "./"]
COPY ["Fintech/Fintech.csproj", "Fintech.Server/"]
COPY ["Fintech.Client/Fintech.Client.csproj", "Fintech.Client/"]
COPY ["Fintech.Shared/Fintech.Shared.csproj", "Fintech.Shared/"]

# Восстанавливаем зависимости для всего решения
RUN dotnet restore "Fintech.sln"

# Копируем весь исходный код
COPY . .

# Собираем решение
RUN dotnet build "Fintech.sln" -c $BUILD_CONFIGURATION -o /app/build

# --- Stage 3: publish ---
FROM build AS publish
ARG BUILD_CONFIGURATION=Release
RUN dotnet publish "Fintech.Server/Fintech.csproj" \
    -c $BUILD_CONFIGURATION \
    -o /app/publish \
    /p:UseAppHost=false

# --- Stage 4: final runtime ---
FROM base AS final
WORKDIR /app
COPY --from=publish /app/publish .
ENTRYPOINT ["dotnet", "Fintech.dll"]
