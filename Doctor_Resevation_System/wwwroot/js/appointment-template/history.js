// Appointment History Page - Display and Cancel Appointments

/**
 * Initialize the history page
 */
function initHistoryPage() {
  loadAppointments();
}

/**
 * Load appointments from localStorage and display them
 */
function loadAppointments() {
  const appointmentsContainer = document.getElementById('appointmentsContainer');

  if (!appointmentsContainer) return;

  try {
    const appointments = JSON.parse(localStorage.getItem('appointments') || '[]');

    if (appointments.length === 0) {
      displayEmptyState();
      return;
    }

    // Sort appointments by date (newest first)
    appointments.sort((a, b) => {
      const dateA = new Date(a.date + ' ' + a.timeSlot);
      const dateB = new Date(b.date + ' ' + b.timeSlot);
      return dateB - dateA;
    });

    displayAppointments(appointments);
  } catch (error) {
    console.error('Error loading appointments:', error);
    appointmentsContainer.innerHTML = '<p class="message message-error">Error loading appointments. Please refresh the page.</p>';
  }
}

/**
 * Display empty state when no appointments exist
 */
function displayEmptyState() {
  const appointmentsContainer = document.getElementById('appointmentsContainer');

  if (!appointmentsContainer) return;

  appointmentsContainer.innerHTML = `
    <div class="empty-state">
      <div class="empty-state-icon">📅</div>
      <h3>No Appointments Yet</h3>
      <p>You haven't booked any appointments. <a href="index.html">Book your first appointment</a> to get started.</p>
    </div>
  `;
}

/**
 * Display appointments in the container
 * @param {Array<Object>} appointments - Array of appointment objects
 */
function displayAppointments(appointments) {
  const appointmentsContainer = document.getElementById('appointmentsContainer');

  if (!appointmentsContainer) return;

  const appointmentsList = document.createElement('div');
  appointmentsList.className = 'appointments-list';
  appointmentsList.setAttribute('role', 'list');
  appointmentsList.setAttribute('aria-label', 'List of appointments');

  appointments.forEach(appointment => {
    const appointmentCard = createAppointmentCard(appointment);
    appointmentsList.appendChild(appointmentCard);
  });

  appointmentsContainer.innerHTML = '';
  appointmentsContainer.appendChild(appointmentsList);
}

/**
 * Create an appointment card element
 * @param {Object} appointment - Appointment object
 * @returns {HTMLElement} Appointment card element
 */
function createAppointmentCard(appointment) {
  const card = document.createElement('article');
  card.className = 'appointment-card';
  card.setAttribute('role', 'listitem');
  card.setAttribute('aria-label', `Appointment with ${appointment.doctorName} on ${formatDisplayDate(appointment.date)} at ${appointment.timeSlot}`);

  const header = document.createElement('div');
  header.className = 'appointment-card-header';

  const doctorName = document.createElement('h3');
  doctorName.className = 'appointment-doctor-name';
  doctorName.textContent = appointment.doctorName;

  const status = document.createElement('span');
  status.className = `appointment-status ${appointment.status.toLowerCase()}`;
  status.textContent = appointment.status;
  status.setAttribute('aria-label', `Appointment status: ${appointment.status}`);

  header.appendChild(doctorName);
  header.appendChild(status);

  const details = document.createElement('div');
  details.className = 'appointment-details';

  const specialization = document.createElement('div');
  specialization.className = 'appointment-detail-item';
  specialization.innerHTML = `<strong>Specialization:</strong> <span>${appointment.doctorSpecialization || 'N/A'}</span>`;

  const date = document.createElement('div');
  date.className = 'appointment-detail-item';
  date.innerHTML = `<strong>Date:</strong> <span>${formatDisplayDate(appointment.date)}</span>`;

  const time = document.createElement('div');
  time.className = 'appointment-detail-item';
  time.innerHTML = `<strong>Time:</strong> <span>${appointment.timeSlot}</span>`;

  details.appendChild(specialization);
  details.appendChild(date);
  details.appendChild(time);

  card.appendChild(header);
  card.appendChild(details);

  // Add cancel button if appointment is confirmed
  if (appointment.status === 'Confirmed') {
    const cancelButton = document.createElement('button');
    cancelButton.className = 'btn btn-danger mt-1';
    cancelButton.textContent = 'Cancel Appointment';
    cancelButton.setAttribute('aria-label', `Cancel appointment with ${appointment.doctorName} on ${formatDisplayDate(appointment.date)}`);
    cancelButton.addEventListener('click', () => handleCancelAppointment(appointment.id));
    cancelButton.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleCancelAppointment(appointment.id);
      }
    });
    card.appendChild(cancelButton);
  }

  return card;
}

/**
 * Handle cancel appointment action
 * @param {string} appointmentId - ID of the appointment to cancel
 */
function handleCancelAppointment(appointmentId) {
  // Confirm cancellation
  if (!confirm('Are you sure you want to cancel this appointment?')) {
    return;
  }

  try {
    const appointments = JSON.parse(localStorage.getItem('appointments') || '[]');
    const appointmentIndex = appointments.findIndex(apt => apt.id === appointmentId);

    if (appointmentIndex === -1) {
      showError('Appointment not found.');
      return;
    }

    // Update appointment status to Cancelled
    appointments[appointmentIndex].status = 'Cancelled';
    appointments[appointmentIndex].cancelledAt = new Date().toISOString();

    localStorage.setItem('appointments', JSON.stringify(appointments));

    showSuccess('Appointment cancelled successfully.');
    
    // Reload appointments to reflect the change
    setTimeout(() => {
      loadAppointments();
    }, 500);
  } catch (error) {
    console.error('Error cancelling appointment:', error);
    showError('Failed to cancel appointment. Please try again.');
  }
}

/**
 * Format date for display (e.g., "January 15, 2024")
 * @param {string} dateString - Date string in YYYY-MM-DD format
 * @returns {string} Formatted date string
 */
function formatDisplayDate(dateString) {
  try {
    const date = new Date(dateString + 'T00:00:00');
    const monthNames = [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'
    ];
    return `${monthNames[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()}`;
  } catch (error) {
    return dateString;
  }
}

/**
 * Show success message
 * @param {string} message - Success message
 */
function showSuccess(message) {
  showMessage(message, 'success');
}

/**
 * Show error message
 * @param {string} message - Error message
 */
function showError(message) {
  showMessage(message, 'error');
}

/**
 * Show a message to the user
 * @param {string} message - Message text
 * @param {string} type - Message type ('success' or 'error')
 */
function showMessage(message, type) {
  const messageContainer = document.getElementById('messageContainer');
  if (!messageContainer) return;

  const messageDiv = document.createElement('div');
  messageDiv.className = `message message-${type}`;
  messageDiv.setAttribute('role', 'alert');
  messageDiv.setAttribute('aria-live', 'polite');
  messageDiv.textContent = message;

  messageContainer.innerHTML = '';
  messageContainer.appendChild(messageDiv);

  // Scroll to message
  messageDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

  // Auto-hide success messages after 3 seconds
  if (type === 'success') {
    setTimeout(() => {
      messageDiv.remove();
    }, 3000);
  }
}

// Initialize page when DOM is loaded
document.addEventListener('DOMContentLoaded', initHistoryPage);
