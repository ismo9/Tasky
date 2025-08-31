using System;

namespace Tasky.Domain
{
	public class Class1
	{

	}
}

namespace Tasky.Domain.TaskAggregate
{
	public enum TaskStatus
	{
		Pending,
		InProgress,
		Completed
	}

	public class Task
	{
		public Guid Id { get; private set; }
		public string Title { get; private set; }
		public string Description { get; private set; }
		public TaskStatus Status { get; private set; }
		public DateTime CreatedAt { get; private set; }

		// For EF Core
		private Task() { }

		public Task(Guid id, string title, string description, TaskStatus status, DateTime createdAt)
		{
			Id = id;
			Title = title;
			Description = description;
			Status = status;
			CreatedAt = createdAt;
		}

		public void UpdateStatus(TaskStatus status)
		{
			Status = status;
		}
	}

	// Domain Event
	public class TaskCreatedEvent : MediatR.INotification
	{
		public Guid TaskId { get; }
		public string Title { get; }
		public DateTime CreatedAt { get; }

		public TaskCreatedEvent(Guid taskId, string title, DateTime createdAt)
		{
			TaskId = taskId;
			Title = title;
			CreatedAt = createdAt;
		}
	}
}
