using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using MediatR;
using Tasky.Domain.TaskAggregate;
using Microsoft.EntityFrameworkCore;
using Tasky.Application.Tasks;
using Tasky.Application.Tasks.Commands;
using Tasky.Application.Tasks.Queries;

namespace Tasky.Application.Tasks.Handlers
{
    public class CreateTaskCommandHandler : IRequestHandler<CreateTaskCommand, TaskDto>
    {
        private readonly IAppDbContext _context;
        public CreateTaskCommandHandler(IAppDbContext context)
        {
            _context = context;
        }
        public async Task<TaskDto> Handle(CreateTaskCommand request, CancellationToken cancellationToken)
        {
            var entity = new Tasky.Domain.TaskAggregate.Task(
                Guid.NewGuid(),
                request.Request.Title!,
                request.Request.Description!,
                Enum.Parse<Tasky.Domain.TaskAggregate.TaskStatus>(request.Request.Status!),
                DateTime.UtcNow
            );
            _context.Tasks.Add(entity);
            await _context.SaveChangesAsync(cancellationToken);
            // Raise domain event (simplified)
            // ...
            return new TaskDto
            {
                Id = entity.Id,
                Title = entity.Title,
                Description = entity.Description,
                Status = entity.Status.ToString(),
                CreatedAt = entity.CreatedAt.ToString("o")
            };
        }
    }

    public class UpdateTaskStatusCommandHandler : IRequestHandler<UpdateTaskStatusCommand, TaskDto>
    {
        private readonly IAppDbContext _context;
        public UpdateTaskStatusCommandHandler(IAppDbContext context)
        {
            _context = context;
        }
        public async Task<TaskDto> Handle(UpdateTaskStatusCommand request, CancellationToken cancellationToken)
        {
            var entity = await _context.Tasks.FindAsync(new object[] { request.Request.Id }, cancellationToken);
            if (entity == null) throw new Exception("Task not found");
            entity.UpdateStatus(Enum.Parse<Tasky.Domain.TaskAggregate.TaskStatus>(request.Request.Status!));
            await _context.SaveChangesAsync(cancellationToken);
            return new TaskDto
            {
                Id = entity.Id,
                Title = entity.Title,
                Description = entity.Description,
                Status = entity.Status.ToString(),
                CreatedAt = entity.CreatedAt.ToString("o")
            };
        }
    }

    public class DeleteTaskCommandHandler : IRequestHandler<DeleteTaskCommand, Unit>
    {
        private readonly IAppDbContext _context;
        public DeleteTaskCommandHandler(IAppDbContext context)
        {
            _context = context;
        }
        public async Task<Unit> Handle(DeleteTaskCommand request, CancellationToken cancellationToken)
        {
            var entity = await _context.Tasks.FindAsync(new object[] { request.Id }, cancellationToken);
            if (entity == null) throw new Exception("Task not found");
            _context.Tasks.Remove(entity);
            await _context.SaveChangesAsync(cancellationToken);
            return Unit.Value;
        }
    }

    public class GetTasksQueryHandler : IRequestHandler<GetTasksQuery, List<TaskDto>>
    {
        private readonly IAppDbContext _context;
        public GetTasksQueryHandler(IAppDbContext context)
        {
            _context = context;
        }
        public async Task<List<TaskDto>> Handle(GetTasksQuery request, CancellationToken cancellationToken)
        {
            var query = _context.Tasks.AsQueryable();
            if (!string.IsNullOrWhiteSpace(request.Status))
            {
                if (Enum.TryParse<Tasky.Domain.TaskAggregate.TaskStatus>(request.Status, out var status))
                {
                    query = query.Where(t => t.Status == status);
                }
            }
            if (!string.IsNullOrWhiteSpace(request.Q))
            {
                query = query.Where(t => t.Title.Contains(request.Q) || t.Description.Contains(request.Q));
            }
            var result = await query
                .Select(entity => new TaskDto
                {
                    Id = entity.Id,
                    Title = entity.Title,
                    Description = entity.Description,
                    Status = entity.Status.ToString(),
                    CreatedAt = entity.CreatedAt.ToString("o")
                })
                .ToListAsync(cancellationToken);
            return result;
        }
    }
}
