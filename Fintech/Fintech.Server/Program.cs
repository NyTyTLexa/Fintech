using Fintech.Client.Pages;
using Fintech.Components;
using Fintech.Shared.Database;
using Microsoft.AspNetCore.Authentication.Cookies;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Options;
var builder = WebApplication.CreateBuilder(args);

// Blazor Server
builder.Services.AddRazorPages();
builder.Services.AddServerSideBlazor();

builder.Services.AddDbContext<FintechDbContext>(options =>
    options.UseNpgsql(
        builder.Configuration.GetConnectionString("Postgres"),
        b => b.MigrationsAssembly("Fintech.Shared") // здесь указываем проект с миграциями
    ));

// Authentication
builder.Services.AddAuthentication(CookieAuthenticationDefaults.AuthenticationScheme)
    .AddCookie(options =>
    {
        options.LoginPath = "/auth.html";
        options.LogoutPath = "/api/auth/logout";
        options.ExpireTimeSpan = TimeSpan.FromDays(7);
    });

var app = builder.Build();

// Middleware
app.UseHttpsRedirection();
app.UseStaticFiles(); // Важно! Для HTML файлов

app.UseRouting();
app.UseAuthentication();
app.UseAuthorization();

// Default files (index.html будет стартовой страницей)
app.UseDefaultFiles(new DefaultFilesOptions
{
    DefaultFileNames = new List<string> { "index.html" }
});

app.MapControllers();
app.MapBlazorHub();
app.MapFallbackToFile("index.html"); 

app.Run();