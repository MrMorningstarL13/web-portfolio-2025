// script.js - începe cu JSON-ul personal
// 1. JSON-ul studentData (vezi mai sus)
const studentData = {
  personalInfo: {
    firstName: "Ana",
    lastName: "Dobritoiu",
    email: "emailpersonalana@csie.ase.ro",
    phone: "0711 056 294",
    birthDate: "2003-06-06"
  },
  education: {
    university: "ASE",
    faculty: "CSIE - eBusiness",
    year: 1,
    group: "1113"
  },
  skills: [
    { name: "HTML", level: 80, category: "Frontend" },
    { name: "CSS", level: 75, category: "Frontend" },
    { name: "JavaScript", level: 70, category: "Frontend" },
    { name: "Python", level: 60, category: "Backend" },
    { name: "SQL", level: 80, category: "Database" }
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
    },
    {
      title: "Gestiune angajati",
      description: "Program care gestioneaza turele angajatilor per saptamana",
      technologies: ["HTML", "CSS", "JavaScript"],
      link: "https://github.com/username/project2"
    }
  ],
  avatar: "https://ui-avatars.com/api/?name=Ana+Dobritoiu&size=200&background=random",
  socials: [
    {
        platform: "Instagram",
        link: "instagram.com/ana"
    },
    {
        platform: "LinkedIn",
        link: "linkedin.com/ana"
    }
  ]
};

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
  //sectiune info personale
  const personalSectionTitle = document.createElement('h2');
personalSectionTitle.textContent = "Personal info";
app.appendChild(personalSectionTitle);
  const personalInfo = document.createElement('section');
personalInfo.textContent =  "Email: " + studentData.personalInfo.email + ", phone: " + studentData.personalInfo.phone + ", birth date: " + studentData.personalInfo.birthDate;
app.appendChild(personalInfo);

  //sectiune educatie
  const educationSectionTitle = document.createElement('h2');
educationSectionTitle.textContent = "Education";
app.appendChild(educationSectionTitle);
  const education = document.createElement('section');
  education.textContent = "University: " + studentData.education.university + ", faculty: " + studentData.education.faculty + ", year: " + studentData.education.year + ", group: " + studentData.education.group;
  app.appendChild(education);

  //sectiune skills
  const skillsSectionTitle = document.createElement('h2');
skillsSectionTitle.textContent = "Skills";
app.appendChild(skillsSectionTitle);
  const skillsSection = document.createElement('section');

  for(let i = 0; i < studentData.skills.length; i++) {
    let skillName = studentData.skills[i].name;
    let skillLevel = studentData.skills[i].level;
    let skillCategory = studentData.skills[i].category;
    
    let skillLabel = document.createElement('label');
    skillLabel.textContent = skillName;
    let skillProgress = document.createElement('progress');
    skillProgress.value = skillLevel;
    skillProgress.max = 100;

    let nextLine = document.createElement('br');

    skillsSection.appendChild(skillLabel);
    skillsSection.appendChild(skillProgress);
    skillsSection.appendChild(nextLine);
}

app.appendChild(skillsSection);

//sectiune proiecte
const projectsSectionTitle = document.createElement('h2');
projectsSectionTitle.textContent = "Projects";
app.appendChild(projectsSectionTitle);
const projectsSection = document.createElement('section');
for(let i = 0; i < studentData.projects.length; i++) {
    let projectCard = document.createElement('div');

    let title = document.createElement('h2');
    title.textContent = studentData.projects[i].title;

    let description = document.createElement('h3');
    description.textContent = studentData.projects[i].description;

    let technologies = document.createElement('h4');
    technologies.textContent = "Technologies: ";
    for(let j = 0; j < studentData.projects[i].technologies.length; j++) {
        technologies.textContent += studentData.projects[i].technologies[j] + " ";
    }

    let link = document.createElement('h4');
    link.textContent = studentData.projects[i].link;

    projectCard.appendChild(title);
    projectCard.appendChild(description);
    projectCard.appendChild(technologies);
    projectCard.appendChild(link);

    projectsSection.appendChild(projectCard);
}

app.appendChild(projectsSection);

//sectiune linkuri sociale
const socialSectionTitle = document.createElement('h2');
socialSectionTitle.textContent = "Social links";
app.appendChild(socialSectionTitle);
const socialSection = document.createElement('footer');
for(let i = 0; i < studentData.socials.length; i++) {
    let social = document.createElement("h3");
    social.textContent = "Platform: " + studentData.socials[i].platform;
    social.textContent = "Link: " + studentData.socials[i].link;

    socialSection.appendChild(social);
}

app.appendChild(socialSection);

}

// 3. Apelează funcția când DOM-ul este gata
document.addEventListener('DOMContentLoaded', createPersonalPage);