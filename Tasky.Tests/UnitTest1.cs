

using System.Threading;
using System.Threading.Tasks;
using Xunit;
using Moq;
using Tasky.Application.Tasks.Commands;
using Tasky.Application.Tasks;
using Tasky.Application;
using TaskyDomainTask = Tasky.Domain.TaskAggregate.Task;
using Tasky.Application.Tasks.Handlers;

namespace Tasky.Tests
{
    public class CreateTaskCommandHandlerTests
    {
        [Fact]
        public async Task Handle_ShouldCreateTask()
        {
            // Arrange
            var mockDb = new Mock<IAppDbContext>();
            var tasks = new List<Tasky.Domain.TaskAggregate.Task>();
            var mockSet = new Mock<Microsoft.EntityFrameworkCore.DbSet<Tasky.Domain.TaskAggregate.Task>>();
            mockDb.Setup(m => m.Tasks).Returns(mockSet.Object);
            mockDb.Setup(m => m.SaveChangesAsync(It.IsAny<CancellationToken>())).ReturnsAsync(1);

            var handler = new CreateTaskCommandHandler(mockDb.Object);
            var request = new CreateTaskCommand(new CreateTaskRequest
            {
                Title = "Test",
                Description = "Test Desc",
                Status = "Pending"
            });

            // Act
            var result = await handler.Handle(request, CancellationToken.None);

            // Assert
            Assert.Equal("Test", result.Title);
            Assert.Equal("Test Desc", result.Description);
            Assert.Equal("Pending", result.Status);
        }
    }
}
