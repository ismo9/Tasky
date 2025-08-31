
using Microsoft.EntityFrameworkCore;
using Tasky.Application;
using Tasky.Domain.TaskAggregate;

namespace Tasky.Infrastructure
{
    public class AppDbContext : DbContext, IAppDbContext
    {
    public DbSet<Tasky.Domain.TaskAggregate.Task> Tasks { get; set; }

        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<Tasky.Domain.TaskAggregate.Task>(entity =>
            {
                entity.HasKey(e => e.Id);
                entity.Property(e => e.Title).IsRequired().HasMaxLength(100);
                entity.Property(e => e.Description).IsRequired().HasMaxLength(500);
                entity.Property(e => e.Status).IsRequired();
                entity.Property(e => e.CreatedAt).IsRequired();
            });
        }
    }
}
