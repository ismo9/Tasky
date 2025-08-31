using System;
using System.Collections.Generic;
using MediatR;
using Tasky.Application.Tasks;

namespace Tasky.Application.Tasks.Queries
{
    public record GetTasksQuery(string? Status = null, string? Q = null) : IRequest<List<TaskDto>>;
}
