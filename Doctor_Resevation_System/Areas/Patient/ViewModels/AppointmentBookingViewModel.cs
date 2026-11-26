using System.ComponentModel.DataAnnotations;

namespace Doctor_Resevation_System.Areas.Patient.ViewModels
{
    public class AppointmentBookingViewModel
    {
        
            public int DoctorId { get; set; }

            public int DoctorScheduleId { get; set; }

            public string? DoctorName { get; set; }

            public DateTime AppointmentDate { get; set; }

            public decimal ConsultationFee { get; set; }

            [Required(ErrorMessage = "Please enter your name")]
            [StringLength(100)]
            public string PatientName { get; set; }

            [Required(ErrorMessage = "Please enter your email")]
            [EmailAddress]
            public string PatientEmail { get; set; }

            [Required(ErrorMessage = "Please enter your phone number")]
            [Phone]
            public string PatientPhoneNumber { get; set; }

            [StringLength(1000)]
            public string? Notes { get; set; }
        }
}
