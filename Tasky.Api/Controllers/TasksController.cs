using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using MediatR;
using Microsoft.AspNetCore.Mvc;
using Tasky.Application.Tasks;
using Tasky.Application.Tasks.Commands;
using Tasky.Application.Tasks.Queries;

namespace Tasky.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class TasksController : ControllerBase
    {
        private readonly IMediator _mediator;
        public TasksController(IMediator mediator)
        {
            _mediator = mediator;
        }

        /// <summary>
        /// Get all tasks, optionally filter by status or search query.
        /// </summary>
        [HttpGet]
        public async Task<ActionResult<List<TaskDto>>> Get([FromQuery] string status = null, [FromQuery] string q = null)
        {
            var result = await _mediator.Send(new GetTasksQuery(status, q));
            return Ok(result);
        }

        /// <summary>
        /// Create a new task.
        /// </summary>
        [HttpPost]
        public async Task<ActionResult<TaskDto>> Post([FromBody] CreateTaskRequest request)
        {
            var result = await _mediator.Send(new CreateTaskCommand(request));
            return CreatedAtAction(nameof(Get), new { id = result.Id }, result);
        }

        /// <summary>
        /// Update a task's status.
        /// </summary>
        [HttpPut("{id}/status")]
        public async Task<ActionResult<TaskDto>> UpdateStatus(Guid id, [FromBody] UpdateTaskStatusRequest request)
        {
            if (id != request.Id) return BadRequest();
            var result = await _mediator.Send(new UpdateTaskStatusCommand(request));
            return Ok(result);
        }

        /// <summary>
        /// Delete a task.
        /// </summary>
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(Guid id)
        {
            await _mediator.Send(new DeleteTaskCommand(id));
            return NoContent();
        }
    }
}
