using Microsoft.AspNetCore.Mvc;
using System.Linq;

[ApiController]
[Route("api/[controller]")]
public class TodoController : ControllerBase
{
    private static List<TodoItem> _tasks = new List<TodoItem>();

    [HttpGet]
    public IActionResult Get()
    {
        // Sortăm: cele mai apropiate termene limită apar primele
        var sortedTasks = _tasks.OrderBy(t => t.Deadline).ToList();
        return Ok(sortedTasks);
    }

    [HttpPost]
    public IActionResult Post([FromBody] TodoItem item)
    {
        if (item == null) return BadRequest("Date invalide");

        item.Id = _tasks.Count > 0 ? _tasks.Max(t => t.Id) + 1 : 1;
        _tasks.Add(item);
        return Ok(item);
    }
}