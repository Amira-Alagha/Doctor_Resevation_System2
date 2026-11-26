using Doctor_Resevation_System.Areas.Patient.ViewModels;
using Doctor_Resevation_System.DataAccess;
using Doctor_Resevation_System.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Doctor_Resevation_System.Areas.Patient.Controllers
{
    [Area("Patient")]
    public class AppointmentsController : Controller
    {
        public IActionResult Index()
        {
            return View();
        }

        private readonly ApplicationDbContext dbContext = new ApplicationDbContext();

        [HttpGet]
        public IActionResult Create(int doctorId, int scheduleId)
        {
            var schedule = dbContext.DoctorSchedules
                .Include(s => s.Doctor)
                .FirstOrDefault(s =>
                    s.Id == scheduleId &&
                    s.DoctorId == doctorId);

            if (schedule == null || schedule.AppointmentDate <= DateTime.Now)
            {
                return NotFound();
            }

            bool isBooked = dbContext.Appointments.Any(a =>
                a.DoctorId == doctorId &&
                a.AppointmentDate == schedule.AppointmentDate &&
                a.Status != AppointmentStatus.Cancelled);

            if (isBooked)
            {
                return BadRequest("This appointment is already booked.");
            }

            var viewModel = new AppointmentBookingViewModel
            {
                DoctorId = schedule.DoctorId,
                DoctorScheduleId = schedule.Id,
                DoctorName = schedule.Doctor.Name,
                AppointmentDate = schedule.AppointmentDate,
                ConsultationFee = schedule.Doctor.ConsultationFee
            };

            return View(viewModel);
        }
        [HttpPost]

        public IActionResult Create(AppointmentBookingViewModel model)
        {
            // Get the real schedule from the database
            var schedule = dbContext.DoctorSchedules
                .Include(s => s.Doctor)
                .FirstOrDefault(s =>
                    s.Id == model.DoctorScheduleId &&
                    s.DoctorId == model.DoctorId);

            if (schedule == null ||
                schedule.AppointmentDate <= DateTime.Now)
            {
                return NotFound();
            }

            // Always use trusted data from the database
            model.DoctorName = schedule.Doctor.Name;
            model.AppointmentDate = schedule.AppointmentDate;
            model.ConsultationFee = schedule.Doctor.ConsultationFee;

            // Check whether another patient booked this schedule
            bool isBooked = dbContext.Appointments.Any(a =>
                a.DoctorId == schedule.DoctorId &&
                a.AppointmentDate == schedule.AppointmentDate &&
                a.Status != AppointmentStatus.Cancelled);

            if (isBooked)
            {
                ModelState.AddModelError(
                    "",
                    "Sorry, this appointment has already been booked.");

                return View(model);
            }

            if (!ModelState.IsValid)
            {
                return View(model);
            }

            var appointment = new Appointment
            {
                PatientName = model.PatientName.Trim(),
                PatientEmail = model.PatientEmail.Trim(),
                PatientPhoneNumber = model.PatientPhoneNumber.Trim(),
                AppointmentDate = schedule.AppointmentDate,
                Notes = model.Notes,
                Status = AppointmentStatus.Pending,
                DoctorId = schedule.DoctorId
            };

            dbContext.Appointments.Add(appointment);
            dbContext.SaveChanges();

            TempData["SuccessMessage"] =
                "Your appointment has been booked successfully!";

            return RedirectToAction(
                "Details",
                "Home",
                new { area = "Patient", id = schedule.DoctorId });
        }
    }
}
