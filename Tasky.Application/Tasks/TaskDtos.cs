using System;


namespace Tasky.Application.Tasks
{
    public class TaskDto
    {
        public Guid Id { get; set; }
        public string? Title { get; set; }
        public string? Description { get; set; }
        public string? Status { get; set; }
        public string? CreatedAt { get; set; }
    }

    public class CreateTaskRequest
    {
        public string? Title { get; set; }
        public string? Description { get; set; }
        public string? Status { get; set; }
    }

    public class UpdateTaskStatusRequest
    {
        public Guid Id { get; set; }
        public string? Status { get; set; }
    }
}
