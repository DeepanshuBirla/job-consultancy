// Sample job data
const jobData = [
    { title: "Software Engineer", company: "Tech Solutions Inc.", location: "New York, NY" },
    { title: "Product Manager", company: "Innovate Co.", location: "San Francisco, CA" },
    { title: "UX Designer", company: "Creative Minds", location: "Remote" },
];

// Function to display featured jobs
function displayJobs() {
    const jobList = document.getElementById('job-list');
    jobList.innerHTML = ''; // Clear any existing content

    jobData.forEach(job => {
        const jobCard = document.createElement('div');
        jobCard.classList.add('job-card');
        jobCard.innerHTML = `
            <h4>${job.title}</h4>
            <p>${job.company}</p>
            <p>${job.location}</p>
        `;
        jobList.appendChild(jobCard);
    });
}

// Function to toggle contact forms
function showForm(type) {
    const jobSeekerForm = document.getElementById('job-seeker-form');
    const employerForm = document.getElementById('employer-form');
    const contactSection = document.getElementById('contact');

    if (type === 'job-seeker') {
        jobSeekerForm.classList.remove('hidden');
        employerForm.classList.add('hidden');
    } else {
        jobSeekerForm.classList.add('hidden');
        employerForm.classList.remove('hidden');
    }

    // Scroll to the contact section
    contactSection.scrollIntoView({ behavior: 'smooth' });
}

// Add event listeners for form submissions
document.querySelectorAll('.contact-form').forEach(form => {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you for your submission!');
        form.reset();
    });
});

// Initialize the page
document.addEventListener('DOMContentLoaded', () => {
    displayJobs();
});