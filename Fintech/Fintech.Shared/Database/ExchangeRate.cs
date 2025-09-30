using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Text.Json.Serialization;
using System.Threading.Tasks;

namespace Fintech.Shared.Database;

    public class ExchangeRate
    {
    [JsonPropertyName("id")]
    public long Id { get; set; }

    [JsonPropertyName("baseCurrencyId")]
    public int BaseCurrencyId { get; set; }

    [JsonPropertyName("baseCurrency")]
    public Currency BaseCurrency { get; set; } = null!;

    [JsonPropertyName("targetCurrencyId")]
    public int TargetCurrencyId { get; set; }

    [JsonPropertyName("targetCurrency")]
    public Currency TargetCurrency { get; set; } = null!;

    [JsonPropertyName("rate")]
    public decimal Rate { get; set; }

    [JsonPropertyName("date")]
    public DateTime Date { get; set; }
    }
