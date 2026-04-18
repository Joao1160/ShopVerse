using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;
using VendorHub.Models;

namespace VendorHub.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {
        }
        public DbSet<User> Users { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // Configure User table
            modelBuilder.Entity<User>(entity =>
            {
                // Table name in MySQL
                entity.ToTable("users");

                // Email must be unique
                entity.HasIndex(u => u.Email).IsUnique();

                // Store Role as string in MySQL (more readable)
                entity.Property(u => u.Role)
                      .HasConversion<string>()
                      .HasMaxLength(20);

                // Store CreatedAt as UTC
                entity.Property(u => u.CreatedAt)
                      .HasDefaultValueSql("CURRENT_TIMESTAMP");
            });
        }
    }

}
