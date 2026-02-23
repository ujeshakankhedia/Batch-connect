// ===== Batch Connect Script =====

const main = document.getElementById('mainContent');
let appointments = [];

renderHomePage();

document.addEventListener('click', function(e){
  if(e.target.closest('#facultyConnect')) renderFacultyPage();
  if(e.target.closest('#dashboardBtn')) renderHomePage();
  if(e.target.closest('#resourcesBtn')) renderResourcesPage();
  if(e.target.closest('#profileBtn')) renderProfilePage();
});

function renderHomePage(){
  main.innerHTML = `
    <div class="cards">
      <div class="card"><h4>Foundation Subjects</h4><div>4</div></div>
      <div class="card"><h4>Assignments Due</h4><div>3</div></div>
      <div class="card"><h4>Upcoming Events</h4><div>5</div></div>
      <div class="card faculty-card" id="facultyConnect">
        <h4>Faculty Connect</h4>
        <div>Schedule a Meeting</div>
      </div>
    </div>
  `;
}

function renderFacultyPage(){
  main.innerHTML = `
    <div class="card" style="padding:30px; max-width:700px; margin:auto;">
      <h2>Faculty Connect – Book Appointment</h2>
      <input type="date" id="appointmentDate">
      <input type="time" id="appointmentTime">
      <button id="requestBtn">Request Appointment</button>
      <div id="appointmentList"></div>
    </div>
  `;

  document.getElementById('requestBtn').addEventListener('click', function(){
    const date = document.getElementById('appointmentDate').value;
    const time = document.getElementById('appointmentTime').value;
    if(!date || !time) return alert('Fill all fields');
    appointments.push({date,time});
    renderAppointmentList();
  });

  renderAppointmentList();
}

function renderAppointmentList(){
  const container = document.getElementById('appointmentList');
  if(!container) return;
  container.innerHTML = appointments.map((a,i)=>`
    <div>
      ${a.date} | ${a.time}
      <button onclick="cancelAppointment(${i})">Cancel</button>
    </div>
  `).join('');
}

function cancelAppointment(i){
  appointments.splice(i,1);
  renderAppointmentList();
}

function renderResourcesPage(){
  main.innerHTML = "<h2>Resources Section</h2>";
}

function renderProfilePage(){
  main.innerHTML = "<h2>Profile Section</h2>";
}
