using Microsoft.AspNetCore.Mvc;
using WWI.WebAPI.Data.DTOs;
using WWI.WebAPI.Services.Interfaces;

namespace WWI.WebAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class StockItemsController : ControllerBase
    {
        private readonly IStockItemService _stockItemService;
        private readonly ILogger<StockItemsController> _logger;

        public StockItemsController(
            IStockItemService service,
            ILogger<StockItemsController> logger)
        {
            _stockItemService = service;
            _logger = logger;
        }

        // GET: api/StockItems/low-inventory-alerts
        [HttpGet("low-inventory-alerts")]
        public async Task<ActionResult<List<LowInventoryAlertDTO>>>
            GetLowInventoryAlerts()
        {
            try
            {
                var alerts = await _stockItemService
                    .GetLowInventoryAlertsAsync();

                return Ok(alerts);
            }
            catch (Exception ex)
            {
                _logger.LogError(
                    ex, "Failed to retrieve low-inventory alerts.");

                return StatusCode(
                    500, "An error occurred while retrieving inventory alerts.");
            }
        }
    }
}