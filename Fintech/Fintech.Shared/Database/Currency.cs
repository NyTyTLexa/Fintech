using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Text;
using System.Text.Json.Serialization;
using System.Threading.Tasks;

namespace Fintech.Shared.Database;

    public class Currency
    {
    [JsonPropertyName("id")]
    public int Id { get; set; }

    [JsonPropertyName("code")]
    [Required, StringLength(3)]
    public string Code { get; set; } = null!; // USD, EUR, RUB

    [JsonPropertyName("name")]
    [Required]
    public string Name { get; set; } = null!;

    [JsonPropertyName("symbol")]
    public string? Symbol { get; set; }

    [JsonIgnore]
    public ICollection<User> Users { get; set; } = new List<User>();
    [JsonIgnore]
    public ICollection<Transaction> Transactions { get; set; } = new List<Transaction>();
    }

