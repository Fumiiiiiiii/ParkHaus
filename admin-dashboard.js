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
if (logoutBtn) logoutBtn.addEventListener('click', () => window.location.href = "index.html");

const adminBookingsTbody = document.getElementById('adminBookings');
const userListEl = document.getElementById('userList');
const totalBookingsAdmin = document.getElementById('totalBookingsAdmin');
const totalUsersEl = document.getElementById('totalUsers');

function loadBookings(){
  const bookings = JSON.parse(localStorage.getItem('bookings')) || [];
  if (adminBookingsTbody) adminBookingsTbody.innerHTML = bookings.map((b,i)=>`
    <tr>
      <td>${b.username}</td>
      <td>${b.plate}</td>
      <td>${b.vehicle}</td>
      <td>${b.contact}</td>
      <td>
        <select class="status-select" data-index="${i}">
          <option value="Occupied" ${b.status==='Occupied'?'selected':''}>Occupied</option>
          <option value="Reserved" ${b.status==='Reserved'?'selected':''}>Reserved</option>
          <option value="Available" ${b.status==='Available'?'selected':''}>Available</option>
        </select>
      </td>
      <td><button class="delete-btn" data-index="${i}">Delete</button></td>
    </tr>
  `).join('');
  if (totalBookingsAdmin) totalBookingsAdmin.textContent = bookings.length;
  const users = [...new Set(bookings.map(b=>b.username))];
  if (userListEl) userListEl.innerHTML = users.map(u=>`<li>${u}</li>`).join('');
  if (totalUsersEl) totalUsersEl.textContent = users.length;
  attachAdminControls();
}

function attachAdminControls(){
  document.querySelectorAll('.delete-btn').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const idx = parseInt(btn.getAttribute('data-index'),10);
      let all = JSON.parse(localStorage.getItem('bookings')) || [];
      all.splice(idx,1);
      localStorage.setItem('bookings', JSON.stringify(all));
      loadBookings();
      window.dispatchEvent(new Event('storage'));
    });
  });
  document.querySelectorAll('.status-select').forEach(sel=>{
    sel.addEventListener('change', ()=> {
      const idx = parseInt(sel.getAttribute('data-index'),10);
      let all = JSON.parse(localStorage.getItem('bookings')) || [];
      if (all[idx]) { all[idx].status = sel.value; localStorage.setItem('bookings', JSON.stringify(all)); }
    });
  });
}

const saveStatusBtn = document.getElementById('saveStatusBtn');
if (saveStatusBtn) saveStatusBtn.addEventListener('click', ()=>{
  const selects = document.querySelectorAll('.status-select');
  let all = JSON.parse(localStorage.getItem('bookings')) || [];
  selects.forEach(s => {
    const i = parseInt(s.getAttribute('data-index'),10);
    if (all[i]) all[i].status = s.value;
  });
  localStorage.setItem('bookings', JSON.stringify(all));
  window.dispatchEvent(new Event('storage'));
  loadBookings();
});

document.getElementById('slotForm').addEventListener('submit', e=>{
  e.preventDefault();
  const total = parseInt(document.getElementById('totalSlotsInput').value,10) || 50;
  const reserved = parseInt(document.getElementById('reservedLimitInput').value,10) || 0;
  localStorage.setItem('TOTAL_SLOTS', total);
  localStorage.setItem('RESERVED_LIMIT', reserved);
  window.dispatchEvent(new Event('storage'));
  alert('Slot settings updated');
});

const addUserForm = document.getElementById('addUserForm');
if (addUserForm) addUserForm.addEventListener('submit', e=>{
  e.preventDefault();
  const u = document.getElementById('newUsername').value.trim();
  const p = document.getElementById('newPassword').value.trim();
  if (!u || !p) { alert('fill fields'); return; }
  let users = JSON.parse(localStorage.getItem('users')) || [];
  if (users.some(x=>x.username===u)) { alert('user exists'); return; }
  users.push({ username: u, password: p });
  localStorage.setItem('users', JSON.stringify(users));
  document.getElementById('newUsername').value=''; document.getElementById('newPassword').value='';
  renderUserManagement();
  alert('User added');
});

function renderUserManagement(){
  const users = JSON.parse(localStorage.getItem('users')) || [];
  const ul = document.getElementById('userManagementList');
  if(ul) ul.innerHTML = users.map((u,i)=>`<li>${u.username} <button class="del-user" data-i="${i}">Remove</button></li>`).join('');
  document.querySelectorAll('.del-user').forEach(b=>{
    b.addEventListener('click', ()=> {
      const i = parseInt(b.getAttribute('data-i'),10);
      let users = JSON.parse(localStorage.getItem('users')) || [];
      users.splice(i,1);
      localStorage.setItem('users', JSON.stringify(users));
      renderUserManagement();
    });
  });
}

window.addEventListener('storage', ()=>{ loadBookings(); renderUserManagement(); });
loadBookings();
renderUserManagement();
setInterval(loadBookings,1000);
