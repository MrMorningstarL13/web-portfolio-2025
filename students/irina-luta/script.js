// script.js - începe cu JSON-ul personal
const studentData = {
  personalInfo: {
    firstName: "Irina",
    lastName: "Luta",
    email: "irina.luta@csie.ase.ro",
    phone: "+40 012 999 247",
    birthDate: "2004-01-25",
  },
  education: {
    university: "BUES",
    faculty: "CSIE - eBusiness",
    year: 1,
    group: "1234A",
  },
  skills: [
    { name: "HTML", level: 80, category: "Frontend" },
    { name: "CSS", level: 75, category: "Frontend" },
    { name: "JavaScript", level: 70, category: "Frontend" },
    { name: "Python", level: 60, category: "Backend" },
  ],
  projects: [
    {
      title: "Primul meu website",
      description: "Un website personal creat cu HTML și CSS",
      technologies: ["HTML", "CSS"],
      link: "https://github.com/username/project1",
    },
    {
      title: "Calculator JavaScript",
      description: "Calculator funcțional cu operații matematice",
      technologies: ["HTML", "CSS", "JavaScript"],
      link: "https://github.com/username/project2",
    },
  ],
  avatar:
    "https://www.shutterstock.com/image-illustration/red-ginger-cartoon-girl-curly-260nw-1573930678.jpg",
};

// 1. JSON-ul studentData (vezi mai sus)

// 2. Funcție pentru crearea structurii paginii
function createPersonalPage() {
  const app = document.getElementById("app");

  // Creează elementele DOM dinamic:
  // - Header cu avatar și nume
  const header = document.createElement("header");
  header.className = "hero";

  const avatar = document.createElement("img");
  avatar.src = studentData.avatar;
  avatar.alt = `${studentData.personalInfo.firstName} ${studentData.personalInfo.lastName}`;
  avatar.className = "avatar";

  const name = document.createElement("h1");
  name.textContent = `${studentData.personalInfo.firstName} ${studentData.personalInfo.lastName}`;

  header.appendChild(avatar);
  header.appendChild(name);
  app.appendChild(header);
  // - Secțiune informații personale
  const personalInformationHeading = document.createElement("h1");
  personalInformationHeading.textContent = "Informatii Personale";

  app.appendChild(personalInformationHeading);

  const email = document.createElement("div");
  email.textContent = `${studentData.personalInfo.email}`;

  const phone = document.createElement("div");
  phone.textContent = `${studentData.personalInfo.phone}`;

  const birthDate = document.createElement("div");
  birthDate.textContent = `${studentData.personalInfo.birthDate}`;

  app.appendChild(email);
  app.appendChild(phone);
  app.appendChild(birthDate);

  // - Secțiune educație
  const educationHeading = document.createElement("h1");
  educationHeading.textContent = "Educatie";

  app.appendChild(educationHeading);

  const university = document.createElement("div");
  university.textContent = `${studentData.education.university}`;

  const faculty = document.createElement("div");
  faculty.textContent = `${studentData.education.faculty}`;

  const year = document.createElement("div");
  year.textContent = `${studentData.education.year}`;

  const group = document.createElement("div");
  group.textContent = `${studentData.education.group}`;

  app.appendChild(university);
  app.appendChild(faculty);
  app.appendChild(year);
  app.appendChild(group);


  // - Secțiune skills (cu bare de progres)
const skills = document.createElement("div");

app.appendChild(skills);

for(let i=0;i<=studentData.skills.length;i++) {
    const skillName = document.createElement("div");
    skillName.textContent = `${studentData.skills[i].name}`;
    skills.appendChild(skillName);

    const progressBarContainer = document.createElement("div");
    progressBarContainer.className = "progress-bar-container";
    skills.appendChild(progressBarContainer);

    const skillLevel = document.createElement("div");
    skillLevel.textContent = `${studentData.skills[i].level}%`;
    skillLevel.className = `skill-level`
    skillLevel.style.width = `${studentData.skills[i].level}%`;
    progressBarContainer.appendChild(skillLevel);

    const skillCategory = document.createElement("div");
    skillCategory.textContent = `${studentData.skills[i].category}`;
    skills.appendChild(skillCategory);

}

  // - Secțiune proiecte (carduri)
  // - Footer cu link-uri sociale

  // Exemplu pentru header:

  // ... continuă cu restul secțiunilor
}

// 3. Apelează funcția când DOM-ul este gata
document.addEventListener("DOMContentLoaded", createPersonalPage);
