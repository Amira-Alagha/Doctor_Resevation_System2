// Index Page - Doctor Listing Logic

/**
 * Initialize the doctor listing page
 */
function initDoctorListing() {
  const doctorsGrid = document.getElementById('doctorsGrid');
  
  if (!doctorsGrid) {
    console.error('Doctors grid element not found');
    return;
  }

  // Clear existing content
  doctorsGrid.innerHTML = '';

  // Check if doctors data is available
  if (typeof doctors === 'undefined' || !Array.isArray(doctors)) {
    doctorsGrid.innerHTML = '<p class="empty-state">No doctors available at the moment.</p>';
    return;
  }

  // Create doctor cards
  doctors.forEach(doctor => {
    const doctorCard = createDoctorCard(doctor);
    doctorsGrid.appendChild(doctorCard);
  });
}

/**
 * Create a doctor card element
 * @param {Object} doctor - Doctor object with id, name, specialization, experience
 * @returns {HTMLElement} Doctor card element
 */
function createDoctorCard(doctor) {
  const card = document.createElement('article');
  card.className = 'doctor-card';
  card.setAttribute('role', 'listitem');
  card.setAttribute('aria-label', `Doctor ${doctor.name}, ${doctor.specialization}`);

  const name = document.createElement('h3');
  name.className = 'doctor-name';
  name.textContent = doctor.name;

  const specialization = document.createElement('p');
  specialization.className = 'doctor-specialization';
  specialization.textContent = doctor.specialization;

  const experience = document.createElement('p');
  experience.className = 'doctor-experience';
  experience.textContent = `Experience: ${doctor.experience}`;

  const bookButton = document.createElement('a');
  bookButton.href = `book.html?doctorId=${doctor.id}`;
  bookButton.className = 'btn btn-primary';
  bookButton.textContent = 'Book Appointment';
  bookButton.setAttribute('aria-label', `Book appointment with ${doctor.name}`);

  card.appendChild(name);
  card.appendChild(specialization);
  card.appendChild(experience);
  card.appendChild(bookButton);

  return card;
}

// Initialize page when DOM is loaded
document.addEventListener('DOMContentLoaded', initDoctorListing);
