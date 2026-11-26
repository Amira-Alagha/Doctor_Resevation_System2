using Microsoft.EntityFrameworkCore;
using Doctor_Resevation_System.Models;
namespace Doctor_Resevation_System.DataAccess 

{
    public class ApplicationDbContext : DbContext
    {
    public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options) : base(options)
    {
    }
    public ApplicationDbContext()
        {
        }

        public DbSet<Doctor> Doctors { get; set; }
    public DbSet<Appointment> Appointments { get; set; }
        public DbSet<DoctorSchedule> DoctorSchedules { get; set; }

        override protected void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
        {
            if (!optionsBuilder.IsConfigured)
            {
                optionsBuilder.UseSqlServer("Server=.;Database=DoctorReservationDB;Trusted_Connection=True;trustServerCertificate=true");
            }
        }
        override protected void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);
           

            modelBuilder.Entity<Doctor>(entity =>
            {
                entity.HasKey(d => d.Id);

                entity.Property(d => d.Name)
                    .HasColumnType("nvarchar(100)")
                    .IsRequired();
                entity.Property(d => d.Specialization)
                    .HasColumnType("nvarchar(100)")
                    .IsRequired();
                entity.Property(d => d.Email)
                    .HasColumnType("nvarchar(255)")
                    .IsRequired();
                entity.Property(d => d.PhoneNumber)
                    .HasColumnType("nvarchar(20)")
                    .IsRequired();
                entity.Property(d => d.Address)
                    .HasColumnType("nvarchar(250)")
                    .IsRequired();
                entity.Property(d => d.Availability)
                    .HasColumnType("nvarchar(100)")
                    .IsRequired();
                entity.Property(d => d.ConsultationFee)
                    .HasColumnType("decimal(18,2)")
                    .IsRequired();
                entity.Property(d => d.ProfilePicture)
                    .HasColumnType("nvarchar(500)")
                    .IsRequired();
            });

            modelBuilder.Entity<Appointment>(entity =>
            {
                entity.HasKey(a => a.Id);

                entity.Property(a => a.PatientName)
                    .HasColumnType("nvarchar(100)")
                    .IsRequired();
                entity.Property(a => a.PatientEmail)
                    .HasColumnType("nvarchar(255)")
                    .IsRequired();
                entity.Property(a => a.PatientPhoneNumber)
                    .HasColumnType("nvarchar(20)")
                    .IsRequired();
                entity.Property(a => a.AppointmentDate)
                    .HasColumnType("datetime2")
                    .IsRequired();
                entity.Property(a => a.Notes)
                    .HasColumnType("nvarchar(1000)");
                entity.Property(a => a.Status)
                    .HasColumnType("int")
                    .IsRequired();
                entity.Property(a => a.DoctorId)
                    .HasColumnType("int")
                    .IsRequired();
            });

            modelBuilder.Entity<Appointment>()
                .HasOne(a => a.Doctor)
                .WithMany(d => d.Appointments)
                .HasForeignKey(a => a.DoctorId);
        }
    }
}
