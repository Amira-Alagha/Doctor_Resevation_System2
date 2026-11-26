namespace Doctor_Resevation_System.Models
{
    public class Appointment
    {
        public int Id { get; set; }
        public string PatientName { get; set; }
        public string PatientEmail { get; set; }
        public string PatientPhoneNumber { get; set; }
        public DateTime AppointmentDate { get; set; }

        public string? Notes { get; set; }
        public AppointmentStatus Status { get; set; } 
        public int DoctorId { get; set; }
        public Doctor Doctor { get; set; }
      
    }
}
