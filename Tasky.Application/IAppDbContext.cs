using System.Threading;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;

namespace Tasky.Application
{
    public interface IAppDbContext
    {
        DbSet<Tasky.Domain.TaskAggregate.Task> Tasks { get; }
        Task<int> SaveChangesAsync(CancellationToken cancellationToken = default);
    }
}
