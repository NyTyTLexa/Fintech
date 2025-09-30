namespace Fintech.Models
{
    public class TransactionData
    {
        public string Description { get; set; }
        public string CategoryName { get; set; }
        public decimal Amount { get; set; }
        public string Type { get; set; }
        public DateTime TransactionDate { get; set; }
    }
}
