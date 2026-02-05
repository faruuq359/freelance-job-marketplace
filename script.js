// 1. DATA SOURCE: Liiska shaqooyinka (Arrays & Objects)
const jobs = [
    { id: 1, title: "Web Developer", company: "SomTech", loc: "Remote", pay: "$600" },
    { id: 2, title: "UI/UX Designer", company: "Creative Co", loc: "Mogadishu", pay: "$450" },
    { id: 3, title: "Content Creator", company: "Global Ads", loc: "Hargeisa", pay: "$300" },
    { id: 4, title: "Data Analyst", company: "DataWise", loc: "Remote", pay: "$700" }
];

// 2. DOM MANIPULATION: Soo bandhigista shaqooyinka si dynamic ah
function renderJobs(data) {
    const jobList = document.getElementById('job-list');
    if (!jobList) return; // Kaliya shaqee haddii bogga uu yaallo 'job-list'

    jobList.innerHTML = ""; // Nadiifi bogga ka hor intaan xog cusub lagu shubin

    data.forEach(job => {
        const card = document.createElement('div');
        card.className = 'job-card';
        card.innerHTML = `
            <h3>${job.title}</h3>
            <p><strong>Company:</strong> ${job.company}</p>
            <p><strong>Location:</strong> ${job.loc} | <strong>Salary:</strong> ${job.pay}</p>
            <button class="btn" onclick="apply('${job.title}')">Apply Now</button>
        `;
        jobList.appendChild(card);
    });
}

// 3. EVENT HANDLING: Search Filter (Ciyaarista xogta isagoon boggu reload noqon)
const searchInput = document.getElementById('search-input');
if (searchInput) {
    searchInput.addEventListener('input', (e) => {
        const value = e.target.value.toLowerCase();
        const filtered = jobs.filter(j => j.title.toLowerCase().includes(value));
        renderJobs(filtered);
    });
}

// 4. VALIDATION & CLEAR INPUT: Shaqada Post-Job
function handleJobPost(event) {
    event.preventDefault(); // Jooji in boggu reload noqdo
    
    const title = document.getElementById('job-title');
    const salary = document.getElementById('job-salary');
    const feedback = document.getElementById('feedback');

    // Hubinta (Validation)
    if (title.value.trim() === "" || salary.value.trim() === "") {
        feedback.textContent = "Error: Fadlan buuxi dhammaan meelaha bannaan!";
        feedback.style.color = "red";
    } else {
        feedback.textContent = "Success: Shaqada si guul ah ayaa loo soo dhigay!";
        feedback.style.color = "green";
        
        // Tirtiridda xogta (Clear Inputs)
        title.value = "";
        salary.value = "";
    }
}

// 5. CONTACT FORM LOGIC: Tirtiridda fariinta marka la diro
function dirFariinta() {
    const emailInput = document.getElementById('contact-email');
    const messageInput = document.getElementById('contact-message');
    const feedbackArea = document.getElementById('contact-feedback');

    if (!emailInput || !messageInput) return;

    // Validation fudud
    if (emailInput.value === "" || messageInput.value === "") {
        feedbackArea.textContent = "Fadlan fariinta qor ka hor intaanad dirin!";
        feedbackArea.style.color = "red";
        return;
    }

    // Tirtiridda xogta (Clear inputs)
    emailInput.value = ""; 
    messageInput.value = "";

    // Feedback u muuqda isticmaalaha
    feedbackArea.textContent = "Waad ku mahadsantahay! Fariintaada waa la diray, sanduuqiina waa la nadiifiyay.";
    feedbackArea.style.color = "green";
}

// Alert fudud oo ah Application-ka
function apply(title) {
    alert("Waad ku mahadsantahay codsigaaga shaqada: " + title);
}

// Marka boggu wada loogamo (Initial Load)
document.addEventListener('DOMContentLoaded', () => {
    renderJobs(jobs);
});