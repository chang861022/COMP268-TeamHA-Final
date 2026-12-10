using WWI.WebAPI.Data.DTOs;
using WWI.WebAPI.Repositories.Interfaces;
using WWI.WebAPI.Services.Interfaces;

namespace WWI.WebAPI.Services
{
    // Provides business logic for stock item operations.
    public class StockItemService : IStockItemService
    {
        private readonly IStockItemRepository _stockItemRepo;
        private readonly ILogger<StockItemService> _logger;

        public StockItemService(
            IStockItemRepository repo,
            ILogger<StockItemService> logger)
        {
            _stockItemRepo = repo;
            _logger = logger;
        }

        // Retrieves low-inventory items and maps them to DTOs.
        public async Task<List<LowInventoryAlertDTO>> GetLowInventoryAlertsAsync()
        {
            var items = await _stockItemRepo.GetLowInventoryItemsAsync();

            return items.Select(item => new LowInventoryAlertDTO
            {
                StockItemId = item.StockItemId,
                StockItemName = item.StockItemName,
                QuantityOnHand = item.StockItemHolding!.QuantityOnHand,
                ReorderLevel = item.StockItemHolding!.ReorderLevel
            }).ToList();
        }
    }
}