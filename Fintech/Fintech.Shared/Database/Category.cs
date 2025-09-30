using Fintech.Shared.Enum;
using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Text;
using System.Text.Json.Serialization;
using System.Threading.Tasks;
using System.Transactions;

namespace Fintech.Shared.Database;

    public class Category
    {
    [JsonPropertyName("id")]
    public int Id { get; set; }

    [JsonPropertyName("userId")]
    public Guid UserId { get; set; }

    [JsonPropertyName("user")]
    public User User { get; set; } = null!;

    [JsonPropertyName("name")]
    [Required, MaxLength(100)]
    public string Name { get; set; } = null!;

    [JsonPropertyName("type")]
    public CategoryType Type { get; set; } // 0 = Expense, 1 = Income

    [JsonPropertyName("icon")]
    public string? Icon { get; set; }

    [JsonPropertyName("createdAt")]
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    [JsonIgnore]
    public ICollection<Transaction> Transactions { get; set; } = new List<Transaction>();
    }




