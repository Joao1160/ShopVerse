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
        public DbSet<Product> Products { get; set; }
        public DbSet<Order> Orders { get; set; }
        public DbSet<OrderItem> OrderItems { get; set; }

        public DbSet<Favorite> Favorites { get; set; }

        public DbSet<Review> Reviews { get; set; }

        public DbSet<UserPermission> UserPermissions { get; set; }

        public DbSet<RevokedToken> RevokedTokens { get; set; }

        public DbSet<Notification> Notifications { get; set; }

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

            modelBuilder.Entity<Product>(entity =>
            {
                entity.ToTable("products");

                // Save enum as string in MySQL ("Pending", not "0")
                entity.Property(p => p.Status).HasConversion<string>().HasMaxLength(20);

                // Relationship: A User (Vendor) can have many Products
                entity.HasOne(p => p.User)
                      .WithMany() // We didn't add ICollection<Product> to User.cs to keep it simple
                      .HasForeignKey(p => p.UserId)
                      .OnDelete(DeleteBehavior.Cascade); // If Vendor deleted, delete their products
            });



            modelBuilder.Entity<UserPermission>(entity =>
            {
                entity.ToTable("user_permissions");

                entity.HasIndex(up => new { up.UserId, up.PermissionName }).IsUnique();

                entity.HasOne(up => up.User)
                      .WithMany(u => u.UserPermissions)
                      .HasForeignKey(up => up.UserId)
                      .OnDelete(DeleteBehavior.Cascade);
            });
        }
    }

}
