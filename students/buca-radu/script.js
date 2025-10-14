// script.js - începe cu JSON-ul personal
const studentData = {
    personalInfo: {
        firstName: "Radu",
        lastName: "Buca",
        email: "gdf911r@gmail.com",
        phone: "+40 123 456 789",
        birthDate: "2003-05-15"
    },
    education: {
        university: "BUES",
        faculty: "CSIE - eBusiness",
        year: 1,
        group: "1234A"
    },
    skills: [
        { name: "php", level: 80, category: "backend" },
        { name: "linux", level: 75, category: "infra" },
        { name: "SQL", level: 50, category: "DB" },
        { name: "Python", level: 80, category: "Backend" }
    ],
    projects: [
        {
            title: "Primul meu website",
            description: "Un website personal creat cu HTML și CSS",
            technologies: ["HTML", "CSS"],
            link: "https://github.com/username/project1"
        },
        {
            title: "Calculator JavaScript",
            description: "Calculator funcțional cu operații matematice",
            technologies: ["HTML", "CSS", "JavaScript"],
            link: "https://github.com/username/project2"
        }
    ],
    avatar: "https://ui-avatars.com/api/?name=Radu+Buca&size=200&background=random"
};

// 1. JSON-ul studentData (vezi mai sus)

// 2. Funcție pentru crearea structurii paginii
function createPersonalPage() {
    const app = document.getElementById('app');

    // Creează elementele DOM dinamic:
    // - Header cu avatar și nume
    // - Secțiune informații personale
    // - Secțiune educație
    // - Secțiune skills (cu bare de progres)
    // - Secțiune proiecte (carduri)
    // - Footer cu link-uri sociale

    // Exemplu pentru header:
    const header = document.createElement('header');
    header.className = 'hero';

    const avatar = document.createElement('img');
    avatar.src = studentData.avatar;
    avatar.alt = `${studentData.personalInfo.firstName} ${studentData.personalInfo.lastName}`;
    avatar.className = 'avatar';

    const name = document.createElement('h1');
    name.textContent = `${studentData.personalInfo.firstName} ${studentData.personalInfo.lastName}`;

    header.appendChild(avatar);
    header.appendChild(name);
    app.appendChild(header);

    // ... continuă cu restul secțiunilor

    // Personal Info Section
    const personalInfoSection = document.createElement('section');
    personalInfoSection.className = 'personal-info';
    const personalInfoTitle = document.createElement('h2');
    personalInfoTitle.textContent = 'Personal Info';
    personalInfoSection.appendChild(personalInfoTitle);
    const personalInfoList = document.createElement('ul');
    for (const [key, value] of Object.entries(studentData.personalInfo)) {
        const li = document.createElement('li');
        li.textContent = `${key.charAt(0).toUpperCase() + key.slice(1)}: ${value}`;
        personalInfoList.appendChild(li);
    }
    personalInfoSection.appendChild(personalInfoList);
    app.appendChild(personalInfoSection);

    //education
    const educationSection = document.createElement('section');
    educationSection.className = 'education';
    const educationTitle = document.createElement('h2');
    educationTitle.textContent = 'Education';
    educationSection.appendChild(educationTitle);
    const educationList = document.createElement('ul');
    for (const [key, value] of Object.entries(studentData.education)) {
        const li = document.createElement('li');
        li.textContent = `${key.charAt(0).toUpperCase() + key.slice(1)}: ${value}`;
        educationList.appendChild(li);
    }
    educationSection.appendChild(educationList);
    app.appendChild(educationSection);

    //skills
    const skillsSection = document.createElement('section');
    skillsSection.className = 'skills';
    const skillsTitle = document.createElement('h2');
    skillsTitle.textContent = 'Skills';
    skillsSection.appendChild(skillsTitle);
    studentData.skills.forEach(skill => {
        const skillContainer = document.createElement('div');
        skillContainer.className = 'skill-container';

        const skillName = document.createElement('span');
        skillName.textContent = skill.name;

        const skillBar = document.createElement('div');
        skillBar.className = 'skill-bar';

        const skillProgress = document.createElement('div');
        skillProgress.className = 'skill-progress';
        skillProgress.style.width = `${skill.level}%`;

        skillBar.appendChild(skillProgress);
        skillContainer.appendChild(skillName);
        skillContainer.appendChild(skillBar);
        skillsSection.appendChild(skillContainer);
    });


    app.appendChild(skillsSection);

}

// 3. Apelează funcția când DOM-ul este gata
document.addEventListener('DOMContentLoaded', createPersonalPage);