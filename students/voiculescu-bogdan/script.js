// script.js - începe cu JSON-ul personal
const studentData = {
  personalInfo: {
    firstName: "Bogdan",
    lastName: "Voiculescu",
    email: "bogdan@csie.ase.ro",
    phone: "+40 111 222 333",
    birthDate: "2003-08-21",
  },
  education: {
    university: "BUES",
    faculty: "CSIE - eBusiness",
    year: 1,
    group: "1115",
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
    "https://ui-avatars.com/api/?name=Bogdan+Voiculescu&size=200&background=random",
};

function createPersonalPage() {
  const app = document.getElementById("app");

  // Header Avatar + Nume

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

  // Sectiune Personal Information

  const personalInformationSection = document.createElement("section");
  personalInformationSection.className = "personalInformation";

  const {
    firstName: prenume,
    lastName: nume,
    email: email,
    phone: telefon,
    birthDate: dataNastere,
  } = studentData.personalInfo;

  const firstNameParagraph = document.createElement("p");
  firstNameParagraph.textContent = prenume;

  const lastNameParagraph = document.createElement("p");
  lastNameParagraph.textContent = nume;

  const emailParagraph = document.createElement("p");
  emailParagraph.textContent = email;

  const phoneParagraph = document.createElement("p");
  phoneParagraph.textContent = telefon;

  const birthDateParagraph = document.createElement("p");
  birthDateParagraph.textContent = dataNastere;

  personalInformationSection.appendChild(firstNameParagraph);
  personalInformationSection.appendChild(lastNameParagraph);
  personalInformationSection.appendChild(emailParagraph);
  personalInformationSection.appendChild(phoneParagraph);
  personalInformationSection.appendChild(birthDateParagraph);
  app.appendChild(personalInformationSection);

  // Sectiune educatie

  const educationSection = document.createElement("section");
  educationSection.className = "education";

  const university = document.createElement("p");
  university.textContent = studentData.education.university;

  const faculty = document.createElement("p");
  faculty.textContent = studentData.education.faculty;

  const year = document.createElement("p");
  year.textContent = studentData.education.year;

  const group = document.createElement("p");
  group.textContent = studentData.education.group;

  educationSection.appendChild(university);
  educationSection.appendChild(faculty);
  educationSection.appendChild(year);
  educationSection.appendChild(group);
  app.appendChild(educationSection);

  // Sectiune skills

  const skillsSection = document.createElement("section");
  skillsSection.className = "skills";

  const progressHtmlLabel = document.createElement("label");
  progressHtmlLabel.textContent = studentData.skills[0].name;
  const progressHtml = document.createElement("progress");
  progressHtml.id = "progressHtml";
  progressHtmlLabel.htmlFor = progressHtml.id;
  progressHtml.value = studentData.skills[0].level;
  progressHtml.max = 100;

  const progressCssLabel = document.createElement("label");
  progressCssLabel.textContent = studentData.skills[1].name;
  const progressCss = document.createElement("progress");
  progressCss.id = "progressCss";
  progressCssLabel.htmlFor = progressCss.id;
  progressCss.value = studentData.skills[1].level;
  progressCss.max = 100;

  const progressJavascriptLabel = document.createElement("label");
  progressJavascriptLabel.textContent = studentData.skills[2].name;
  const progressJavascript = document.createElement("progress");
  progressJavascript.id = "progressJavascript";
  progressJavascriptLabel.htmlFor = progressJavascript.id;
  progressJavascript.value = studentData.skills[2].level;
  progressJavascript.max = 100;

  const progressPythonLabel = document.createElement("label");
  progressPythonLabel.textContent = studentData.skills[3].name;
  const progressPython = document.createElement("progress");
  progressPython.id = "progressPython";
  progressPythonLabel.htmlFor = progressPython.id;
  progressPython.value = studentData.skills[3].level;
  progressPython.max = 100;

  skillsSection.appendChild(progressHtmlLabel);
  skillsSection.appendChild(progressHtml);
  skillsSection.appendChild(progressCssLabel);
  skillsSection.appendChild(progressCss);
  skillsSection.appendChild(progressJavascriptLabel);
  skillsSection.appendChild(progressJavascript);
  skillsSection.appendChild(progressPythonLabel);
  skillsSection.appendChild(progressPython);
  app.appendChild(skillsSection);

  // Sectiune proiecte

  const projectsSection = document.createElement("section");
  projectsSection.className = "projects";

  studentData.projects.forEach((project) => {
    const proiect = document.createElement("div");
    proiect.className = "single-project";
    proiect.innerHTML = `
      <p>${project.title}</p>
      <p>${project.description}</p>
      <p>${project.technologies}</p>
      <p>${project.link}</p>
    `;

    projectsSection.appendChild(proiect);
  });

  app.appendChild(projectsSection);

  // Footer link-uri sociale

  const footer = document.createElement("footer");
  footer.className = "footer";
  footer.classList.add("basic");

  footer.innerHTML = `
    <a href="https://www.instagram.com/"><img src="https://img.icons8.com/?size=50&id=32292&format=png&color=000000" alt="Instagram" /></a>
    <a href="https://www.facebook.com/" ><img src="https://img.icons8.com/?size=50&id=118468&format=png&color=000000" alt="Facebook" /></a>
    <a href="https://www.linkedin.com/" ><img src="https://img.icons8.com/?size=50&id=447&format=png&color=000000" alt="Linkedin" /></a>
    <a href="https://github.com/" ><img src="https://img.icons8.com/?size=50&id=v551nqGeHhGn&format=png&color=000000" alt="Github" /></a>
  `;

  app.appendChild(footer);
}

document.addEventListener("DOMContentLoaded", () => {
  createPersonalPage();

  const app = document.getElementById("app");
  const buton = document.getElementById("salut");
  const salut = document.createElement("p");
  salut.textContent = "Salut";

  buton.addEventListener("click", () => {
    app.appendChild(salut);
  });
});
