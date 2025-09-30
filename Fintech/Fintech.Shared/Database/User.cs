using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Runtime.InteropServices;
using System.Text;
using System.Text.Json.Serialization;
using System.Threading.Tasks;
using System.Transactions;

namespace Fintech.Shared.Database;
    public class User
    {
    [Key]
    [JsonPropertyName("id")]
    public Guid Id { get; set; } = Guid.NewGuid();

    [JsonPropertyName("email")]
    [Required, EmailAddress]
    public string Email { get; set; } = null!;

    [JsonPropertyName("passwordHash")]
    [Required]
    public string PasswordHash { get; set; } = null!;

    [JsonPropertyName("fullName")]
    public string? FullName { get; set; }

    [JsonPropertyName("currenceId")]
    public int CurrencyId { get; set; }

    [JsonPropertyName("currency")]
    public Currency Currency { get; set; } = null!;

    [JsonPropertyName("telegramChatId")]
    public long? TelegramChatId { get; set; }

    [JsonPropertyName("createdAt")]
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    [JsonIgnore]
    public ICollection<Category> Categories { get; set; } = new List<Category>();
    [JsonIgnore]
    public ICollection<Transaction> Transactions { get; set; } = new List<Transaction>();
    [JsonIgnore]
    public ICollection<Notification> Notifications { get; set; } = new List<Notification>();
    [JsonIgnore]
    public ICollection<Budget> Budgets { get; set; } = new List<Budget>();
    }

