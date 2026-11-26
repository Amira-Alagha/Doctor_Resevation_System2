using Doctor_Resevation_System.DataAccess;
using Doctor_Resevation_System.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Diagnostics;

namespace Doctor_Resevation_System.Areas.Patient.Controllers
{
    [Area("Patient")]
    public class HomeController : Controller
    {
        private readonly ApplicationDbContext dbContext = new ApplicationDbContext();
        
        public IActionResult Index()
        {
           var doctors = dbContext.Doctors.AsQueryable();
            doctors = doctors.Skip(0).Take(10); // Limit to 10 doctors for display
            return View(doctors);
        }
        public IActionResult Details(int id) 
        {
            var doctor = dbContext.Doctors.Include(d => d.DoctorSchedules).Include(d => d.Appointments).FirstOrDefault(d => d.Id == id);
            return View(doctor);
        }

        public IActionResult Privacy()
        {
            return View();
        }

        [ResponseCache(Duration = 0, Location = ResponseCacheLocation.None, NoStore = true)]
        public IActionResult Error()
        {
            return View(new ErrorViewModel { RequestId = Activity.Current?.Id ?? HttpContext.TraceIdentifier });
        }
    }
}
