// Book Appointment Page - Calendar and Booking Logic

let selectedDoctor = null;
let currentDate = new Date();
let selectedDate = null;
let selectedTimeSlot = null;

/**
 * Initialize the booking page
 */
function initBookingPage() {
  // Get doctor ID from URL parameters
  const urlParams = new URLSearchParams(window.location.search);
  const doctorId = parseInt(urlParams.get('doctorId'));

  if (!doctorId || typeof doctors === 'undefined') {
    showError('Invalid doctor selection. Please go back and select a doctor.');
    return;
  }

  // Find the selected doctor
  selectedDoctor = doctors.find(doc => doc.id === doctorId);

  if (!selectedDoctor) {
    showError('Doctor not found. Please go back and select a doctor.');
    return;
  }

  // Display doctor details
  displayDoctorDetails();

  // Initialize calendar
  renderCalendar();

  // Set up event listeners
  setupEventListeners();
}

/**
 * Display doctor details on the page
 */
function displayDoctorDetails() {
  const doctorDetailsContainer = document.getElementById('doctorDetails');

  if (!doctorDetailsContainer) return;

  doctorDetailsContainer.innerHTML = `
    <h2>${selectedDoctor.name}</h2>
    <p class="doctor-specialization">${selectedDoctor.specialization}</p>
    <p class="doctor-experience">Experience: ${selectedDoctor.experience}</p>
  `;
}

/**
 * Setup event listeners for calendar navigation and booking
 */
function setupEventListeners() {
  const prevMonthBtn = document.getElementById('prevMonth');
  const nextMonthBtn = document.getElementById('nextMonth');
  const confirmBtn = document.getElementById('confirmBtn');

  if (prevMonthBtn) {
    prevMonthBtn.addEventListener('click', () => {
      currentDate.setMonth(currentDate.getMonth() - 1);
      renderCalendar();
    });
  }

  if (nextMonthBtn) {
    nextMonthBtn.addEventListener('click', () => {
      currentDate.setMonth(currentDate.getMonth() + 1);
      renderCalendar();
    });
  }

  if (confirmBtn) {
    confirmBtn.addEventListener('click', handleConfirmBooking);
  }
}

/**
 * Render the calendar for the current month
 */
function renderCalendar() {
  const calendarGrid = document.getElementById('calendarGrid');
  const monthYearDisplay = document.getElementById('monthYear');

  if (!calendarGrid || !monthYearDisplay) return;

  // Update month/year display
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  monthYearDisplay.textContent = `${monthNames[currentDate.getMonth()]} ${currentDate.getFullYear()}`;

  // Clear existing calendar
  calendarGrid.innerHTML = '';

  // Add day headers
  const dayHeaders = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  dayHeaders.forEach(day => {
    const header = document.createElement('div');
    header.className = 'calendar-day-header';
    header.textContent = day;
    header.setAttribute('role', 'columnheader');
    calendarGrid.appendChild(header);
  });

  // Get first day of month and number of days
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const daysInMonth = lastDay.getDate();
  const startingDayOfWeek = firstDay.getDay();

  // Get today's date for comparison
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // Add empty cells for days before the first day of the month
  for (let i = 0; i < startingDayOfWeek; i++) {
    const emptyCell = document.createElement('div');
    emptyCell.className = 'calendar-day';
    emptyCell.setAttribute('aria-hidden', 'true');
    calendarGrid.appendChild(emptyCell);
  }

  // Add cells for each day of the month
  for (let day = 1; day <= daysInMonth; day++) {
    const dayCell = document.createElement('button');
    dayCell.className = 'calendar-day';
    dayCell.textContent = day;
    dayCell.setAttribute('type', 'button');
    dayCell.setAttribute('aria-label', `Select date ${monthNames[month]} ${day}, ${year}`);

    const cellDate = new Date(year, month, day);
    cellDate.setHours(0, 0, 0, 0);

    // Disable past dates
    if (cellDate < today) {
      dayCell.classList.add('disabled');
      dayCell.setAttribute('aria-disabled', 'true');
    } else {
      // Add click event listener
      dayCell.addEventListener('click', () => handleDateSelection(cellDate));
      dayCell.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleDateSelection(cellDate);
        }
      });
    }

    // Highlight selected date
    if (selectedDate && 
        cellDate.getTime() === selectedDate.getTime()) {
      dayCell.classList.add('selected');
      dayCell.setAttribute('aria-pressed', 'true');
    }

    calendarGrid.appendChild(dayCell);
  }
}

/**
 * Handle date selection
 * @param {Date} date - Selected date
 */
function handleDateSelection(date) {
  selectedDate = new Date(date);
  selectedTimeSlot = null; // Reset time slot selection
  renderCalendar();
  renderTimeSlots();
  clearMessages();
}

/**
 * Render available time slots for the selected date
 */
function renderTimeSlots() {
  const timeSlotsContainer = document.getElementById('timeSlotsContainer');

  if (!timeSlotsContainer) return;

  if (!selectedDate) {
    timeSlotsContainer.innerHTML = '<p class="empty-state">Please select a date to view available time slots.</p>';
    return;
  }

  // Get booked appointments for this doctor and date
  const bookedSlots = getBookedSlots(selectedDoctor.id, formatDate(selectedDate));

  // Get available slots from doctor data
  const availableSlots = selectedDoctor.availableSlots;

  // Create time slot groups
  let html = '';

  // Morning slots
  if (availableSlots.morning && availableSlots.morning.length > 0) {
    html += createTimeSlotGroup('Morning', availableSlots.morning, bookedSlots);
  }

  // Afternoon slots
  if (availableSlots.afternoon && availableSlots.afternoon.length > 0) {
    html += createTimeSlotGroup('Afternoon', availableSlots.afternoon, bookedSlots);
  }

  // Evening slots
  if (availableSlots.evening && availableSlots.evening.length > 0) {
    html += createTimeSlotGroup('Evening', availableSlots.evening, bookedSlots);
  }

  if (!html) {
    html = '<p class="empty-state">No time slots available for this date.</p>';
  }

  timeSlotsContainer.innerHTML = html;

  // Add event listeners to time slots
  const timeSlotButtons = timeSlotsContainer.querySelectorAll('.time-slot:not(.disabled)');
  timeSlotButtons.forEach(button => {
    button.addEventListener('click', () => {
      const time = button.getAttribute('data-time');
      handleTimeSlotSelection(time);
    });
    button.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const time = button.getAttribute('data-time');
        handleTimeSlotSelection(time);
      }
    });
  });
}

/**
 * Create HTML for a time slot group
 * @param {string} groupName - Name of the time slot group (Morning, Afternoon, Evening)
 * @param {Array<string>} slots - Array of time slot strings
 * @param {Array<string>} bookedSlots - Array of already booked time slots
 * @returns {string} HTML string
 */
function createTimeSlotGroup(groupName, slots, bookedSlots) {
  let html = `<div class="time-slot-group">
    <h4 class="time-slot-group-title">${groupName}</h4>
    <div class="time-slots-grid" role="group" aria-label="${groupName} time slots">`;

  slots.forEach(slot => {
    const isBooked = bookedSlots.includes(slot);
    const isSelected = selectedTimeSlot === slot;
    const classes = ['time-slot'];
    
    if (isBooked) {
      classes.push('disabled');
    }
    if (isSelected) {
      classes.push('selected');
    }

    html += `
      <button 
        class="${classes.join(' ')}"
        data-time="${slot}"
        ${isBooked ? 'aria-disabled="true"' : ''}
        ${isSelected ? 'aria-pressed="true"' : ''}
        aria-label="${isBooked ? 'Booked' : `Select ${slot}`}"
        ${isBooked ? 'disabled' : ''}
      >
        ${slot}
      </button>
    `;
  });

  html += '</div></div>';
  return html;
}

/**
 * Handle time slot selection
 * @param {string} time - Selected time slot
 */
function handleTimeSlotSelection(time) {
  selectedTimeSlot = time;
  renderTimeSlots();
  clearMessages();
}

/**
 * Get booked time slots for a specific doctor and date
 * @param {number} doctorId - Doctor ID
 * @param {string} date - Date string in YYYY-MM-DD format
 * @returns {Array<string>} Array of booked time slots
 */
function getBookedSlots(doctorId, date) {
  try {
    const appointments = JSON.parse(localStorage.getItem('appointments') || '[]');
    return appointments
      .filter(apt => 
        apt.doctorId === doctorId && 
        apt.date === date && 
        apt.status !== 'Cancelled'
      )
      .map(apt => apt.timeSlot);
  } catch (error) {
    console.error('Error reading appointments from localStorage:', error);
    return [];
  }
}

/**
 * Handle confirm booking button click
 */
function handleConfirmBooking() {
  // Validate selections
  if (!selectedDate) {
    showError('Please select a date for your appointment.');
    return;
  }

  if (!selectedTimeSlot) {
    showError('Please select a time slot for your appointment.');
    return;
  }

  // Check if slot is still available
  const bookedSlots = getBookedSlots(selectedDoctor.id, formatDate(selectedDate));
  if (bookedSlots.includes(selectedTimeSlot)) {
    showError('This time slot has already been booked. Please select another time.');
    renderTimeSlots();
    return;
  }

  // Create appointment object
  const appointment = {
    id: generateAppointmentId(),
    doctorId: selectedDoctor.id,
    doctorName: selectedDoctor.name,
    doctorSpecialization: selectedDoctor.specialization,
    date: formatDate(selectedDate),
    timeSlot: selectedTimeSlot,
    status: 'Confirmed',
    createdAt: new Date().toISOString()
  };

  // Save to localStorage
  try {
    const appointments = JSON.parse(localStorage.getItem('appointments') || '[]');
    appointments.push(appointment);
    localStorage.setItem('appointments', JSON.stringify(appointments));

    // Show success message
    showSuccess('Appointment booked successfully! Redirecting to history...');

    // Redirect to history page after 2 seconds
    setTimeout(() => {
      window.location.href = 'history.html';
    }, 2000);
  } catch (error) {
    console.error('Error saving appointment:', error);
    showError('Failed to save appointment. Please try again.');
  }
}

/**
 * Generate a unique appointment ID
 * @returns {string} Unique appointment ID
 */
function generateAppointmentId() {
  return `apt-${Date.now()}-${Math.random().toString(36).substring(2, 11)}`;
}

/**
 * Format date to YYYY-MM-DD string
 * @param {Date} date - Date object
 * @returns {string} Formatted date string
 */
function formatDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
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
}

/**
 * Clear all messages
 */
function clearMessages() {
  const messageContainer = document.getElementById('messageContainer');
  if (messageContainer) {
    messageContainer.innerHTML = '';
  }
}

// Initialize page when DOM is loaded
document.addEventListener('DOMContentLoaded', initBookingPage);
