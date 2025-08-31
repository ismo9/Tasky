using System.Threading;
using System.Threading.Tasks;
using MediatR;
using Microsoft.Extensions.Logging;
using Tasky.Domain.TaskAggregate;

namespace Tasky.Application.Tasks
{
    public class TaskCreatedEventHandler : INotificationHandler<TaskCreatedEvent>
    {
        private readonly ILogger<TaskCreatedEventHandler> _logger;
        public TaskCreatedEventHandler(ILogger<TaskCreatedEventHandler> logger)
        {
            _logger = logger;
        }

        public System.Threading.Tasks.Task Handle(TaskCreatedEvent notification, CancellationToken cancellationToken)
        {
            _logger.LogInformation($"Task created: {notification.TaskId} - {notification.Title} at {notification.CreatedAt:o}");
            return System.Threading.Tasks.Task.CompletedTask;
        }
    }
}
