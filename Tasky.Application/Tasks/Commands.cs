using System;
using MediatR;
using Tasky.Application.Tasks;


namespace Tasky.Application.Tasks.Commands
{
    public record CreateTaskCommand(CreateTaskRequest Request) : IRequest<TaskDto>;
    public record UpdateTaskStatusCommand(UpdateTaskStatusRequest Request) : IRequest<TaskDto>;
    public record DeleteTaskCommand(Guid Id) : IRequest<Unit>;
}
