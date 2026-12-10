using WWI.WebAPI.Models;

namespace WWI.WebAPI.Repositories.Interfaces
{
    public interface IStockItemRepository
    {
        // Retrieves products whose stock quantities
        // are below their reorder levels.
        Task<List<StockItem>> GetLowInventoryItemsAsync();
    }
}