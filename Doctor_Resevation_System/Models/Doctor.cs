namespace Doctor_Resevation_System.Models
{
    public class Doctor
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public string Specialization { get; set; }
        public string Email { get; set; }
        public string PhoneNumber { get; set; }
        public string Address { get; set; }
        public string Availability { get; set; }
        public decimal ConsultationFee { get; set; }
        public string ProfilePicture { get; set; }
        public int Experience { get; set; }
        public ICollection<Appointment> Appointments { get; set; }
        public ICollection<DoctorSchedule> DoctorSchedules { get; set; }
     = new List<DoctorSchedule>();
    }
}
