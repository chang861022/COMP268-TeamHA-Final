namespace WWI.WebAPI.Data.DTOs
{
    public class LowInventoryAlertDTO
    {
        public int StockItemId { get; set; }

        public string StockItemName { get; set; } = string.Empty;

        public int QuantityOnHand { get; set; }

        public int ReorderLevel { get; set; }
    }
}
