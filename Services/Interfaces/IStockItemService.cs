using WWI.WebAPI.Data.DTOs;

namespace WWI.WebAPI.Services.Interfaces
{
    public interface IStockItemService
    {
        Task<List<LowInventoryAlertDTO>> GetLowInventoryAlertsAsync();
    }
}