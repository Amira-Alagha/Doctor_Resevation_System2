namespace Doctor_Resevation_System.Models
{
    public class DoctorSchedule
    {
        
            public int Id { get; set; }

            public DateTime AppointmentDate { get; set; }

            public int DoctorId { get; set; }

            public Doctor Doctor { get; set; }
           
    }
}
