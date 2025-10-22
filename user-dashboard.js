const sections = document.querySelectorAll('.content');
const sidebarLinks = document.querySelectorAll('.sidebar nav ul li');
sidebarLinks.forEach(link => link.addEventListener('click', () => {
  const target = link.getAttribute('data-section');
  sections.forEach(s => s.classList.remove('active'));
  if (target) document.getElementById(target).classList.add('active');
  sidebarLinks.forEach(l => l.classList.remove('active'));
  link.classList.add('active');
}));

const logoutBtn = document.getElementById('logoutBtn');
if (logoutBtn) logoutBtn.addEventListener('click', () => { localStorage.removeItem('currentUser'); window.location.href = "index.html"; });

const currentUser = localStorage.getItem('currentUser') || "user";
const usernameDisplay = document.getElementById('usernameDisplay');
const profileUsername = document.getElementById('profileUsername');
if (usernameDisplay) usernameDisplay.textContent = currentUser;
if (profileUsername) profileUsername.textContent = currentUser;

const bookingForm = document.getElementById('bookingForm');
const userBookings = document.getElementById('userBookings');
const totalBookings = document.getElementById('totalBookings');
const nextBooking = document.getElementById('nextBooking');

const availableSlotView = document.getElementById('availableSlotView');
const occupiedSlotView = document.getElementById('occupiedSlotView');
const reservedSlotView = document.getElementById('reservedSlotView');

const TOTAL_SLOTS = parseInt(localStorage.getItem('TOTAL_SLOTS') || '50', 10);
const RESERVED_LIMIT = parseInt(localStorage.getItem('RESERVED_LIMIT') || '0', 10);

function renderUserBookings(){
  const bookings = JSON.parse(localStorage.getItem('bookings')) || [];
  const list = bookings.map((b,i)=>({...b,index:i})).filter(b => b.username === currentUser);
  if (userBookings) userBookings.innerHTML = list.map(b => `
    <tr>
      <td>${b.plate}</td>
      <td>${b.vehicle}</td>
      <td>${b.contact}</td>
      <td><button class="delete-btn" data-index="${b.index}">Delete</button></td>
    </tr>
  `).join('');
  if (totalBookings) totalBookings.textContent = list.length;
  if (nextBooking) nextBooking.textContent = list.length ? `${list[0].plate} (${list[0].vehicle})` : "None";
  document.querySelectorAll('.delete-btn').forEach(btn => btn.addEventListener('click', () => {
    const delIndex = parseInt(btn.getAttribute('data-index'),10);
    let all = JSON.parse(localStorage.getItem('bookings')) || [];
    all.splice(delIndex,1);
    localStorage.setItem('bookings', JSON.stringify(all));
    renderUserBookings();
    updateSlotCounts();
  }));
}

function updateSlotCounts(){
  const bookings = JSON.parse(localStorage.getItem('bookings')) || [];
  const occupied = bookings.filter(b => b.status === 'Occupied' || !b.status).length;
  const reserved = bookings.filter(b => b.status === 'Reserved').length;
  const available = (parseInt(localStorage.getItem('TOTAL_SLOTS')||'50',10)) - occupied - reserved;
  if (availableSlotView) availableSlotView.textContent = available >= 0 ? available : 0;
  if (occupiedSlotView) occupiedSlotView.textContent = occupied;
  if (reservedSlotView) reservedSlotView.textContent = reserved;
}

if (bookingForm) bookingForm.addEventListener('submit', e => {
  e.preventDefault();
  const plate = bookingForm.elements['plate'].value.trim();
  const vehicle = bookingForm.elements['vehicle'].value.trim();
  const contact = bookingForm.elements['contact'].value.trim();
  const bookings = JSON.parse(localStorage.getItem('bookings')) || [];
  bookings.push({ username: currentUser, plate, vehicle, contact, status: 'Occupied' });
  localStorage.setItem('bookings', JSON.stringify(bookings));
  bookingForm.reset();
  renderUserBookings();
  updateSlotCounts();
});

window.addEventListener('storage', ()=>{ renderUserBookings(); updateSlotCounts(); });
renderUserBookings();
updateSlotCounts();
