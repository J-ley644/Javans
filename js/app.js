const jobs = [];
const form = document.getElementById('jobForm');
const jobList = document.getElementById('jobList');
const jobsCount = document.getElementById('jobsCount');

function renderJobs() {
  jobList.innerHTML = '';
  jobsCount.textContent = `${jobs.length} ${jobs.length === 1 ? 'job' : 'jobs'}`;

  if (jobs.length === 0) {
    const emptyItem = document.createElement('li');
    emptyItem.className = 'empty-state';
    emptyItem.textContent = 'No jobs posted yet.';
    jobList.appendChild(emptyItem);
    return;
  }

  jobs.forEach((job, index) => {
    const item = document.createElement('li');
    item.className = 'job-card';
    item.innerHTML = `
      <div>
        <h3>${job.title}</h3>
        <p><strong>${job.company}</strong> • ${job.location}</p>
        <p>${job.description}</p>
        <small>Salary: ${job.salary} • Type: ${job.type} • Deadline: ${job.deadline || 'Open'}</small>
      </div>
      <div class="job-actions">
        <button type="button" class="secondary" data-index="${index}">Delete</button>
      </div>
    `;
    jobList.appendChild(item);
  });
}

function addJob(event) {
  event.preventDefault();

  const company = document.getElementById('company').value.trim();
  const title = document.getElementById('jobTitle').value.trim();
  const description = document.getElementById('description').value.trim();
  const location = document.getElementById('location').value.trim();
  const salary = document.getElementById('salary').value.trim();
  const type = document.getElementById('employmentType').value;
  const deadline = document.getElementById('deadline').value;
  const qualification = document.getElementById('qualification').value.trim();

  if (!company || !title || !description || !location || !salary) {
    alert('Please fill in the required fields.');
    return;
  }

  jobs.push({
    company,
    title,
    description,
    location,
    salary,
    type,
    deadline,
    qualification,
  });

  form.reset();
  renderJobs();
}

function deleteJob(index) {
  jobs.splice(index, 1);
  renderJobs();
}

form.addEventListener('submit', addJob);
jobList.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-index]');
  if (!button) return;
  deleteJob(Number(button.dataset.index));
});

renderJobs();
