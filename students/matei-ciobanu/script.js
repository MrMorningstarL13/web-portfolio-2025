// ==============================
// 1) JSON-ul personal (hardcoded)
// ==============================
const studentData = {
  personalInfo: {
    firstName: "Matei",
    lastName: "Ciobanu",
    email: "ciobanu.matei03@gmail.com",
    phone: "+40 771 256 626",
    birthDate: "2003-03-16",
    socials: {
      github: "https://github.com/ciobanumatei03",
      email: "mailto:ciobanu.matei03@gmail.com",
      linkedin:
        "https://www.linkedin.com/search/results/all/?keywords=Matei%20Ciobanu", // placeholder
    },
  },
  education: {
    university: "BUES",
    faculty: "CSIE - eBusiness",
    year: 1,
    group: "1113",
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
      link: "https://github.com/ciobanumatei03/project1",
    },
    {
      title: "Calculator JavaScript",
      description: "Calculator funcțional cu operații matematice",
      technologies: ["HTML", "CSS", "JavaScript"],
      link: "https://github.com/ciobanumatei03/project2",
    },
  ],
  avatar:
    "https://ui-avatars.com/api/?name=Matei+Ciobanu&size=200&background=random",
};

function createPersonalPage() {
  const app = document.getElementById("app");

  const container = document.createElement("div");
  container.className = "container";
  app.appendChild(container);

  const header = document.createElement("header");
  header.className = "hero card";

  const avatar = document.createElement("img");
  avatar.src = studentData.avatar;
  avatar.alt = `${studentData.personalInfo.firstName} ${studentData.personalInfo.lastName}`;
  avatar.className = "avatar";

  const name = document.createElement("h1");
  name.textContent = `${studentData.personalInfo.firstName} ${studentData.personalInfo.lastName}`;

  const role = document.createElement("p");
  role.className = "role";
  role.textContent = "Student @ CSIE – eBusiness";

  header.appendChild(avatar);
  header.appendChild(name);
  header.appendChild(role);
  container.appendChild(header);

  const infoEduSection = document.createElement("section");
  infoEduSection.className = "section";

  const infoEduGrid = document.createElement("div");
  infoEduGrid.className = "grid cols-2";
  infoEduSection.appendChild(infoEduGrid);

  const personalCard = document.createElement("div");
  personalCard.className = "card";

  const personalTitle = document.createElement("h2");
  personalTitle.textContent = "Informații personale";
  personalCard.appendChild(personalTitle);

  const infoList = document.createElement("ul");
  infoList.className = "info-list";

  infoList.innerHTML = `
    <li class="info-item"><span class="label">Nume</span><span>${studentData.personalInfo.firstName} ${studentData.personalInfo.lastName}</span></li>
    <li class="info-item"><span class="label">Email</span><a href="${studentData.personalInfo.socials.email}">${studentData.personalInfo.email}</a></li>
    <li class="info-item"><span class="label">Telefon</span><span>${studentData.personalInfo.phone}</span></li>
    <li class="info-item"><span class="label">Data nașterii</span><span>${studentData.personalInfo.birthDate}</span></li>
  `;
  personalCard.appendChild(infoList);

  const educationCard = document.createElement("div");
  educationCard.className = "card education";

  const eduTitle = document.createElement("h2");
  eduTitle.textContent = "Educație";
  educationCard.appendChild(eduTitle);

  const eduWrap = document.createElement("div");

  const pUni = document.createElement("p");
  pUni.textContent = `Universitate: ${studentData.education.university}`;

  const pFac = document.createElement("p");
  pFac.textContent = `Facultate: ${studentData.education.faculty}`;

  const pYear = document.createElement("p");
  pYear.textContent = `An studiu: ${studentData.education.year}`;

  const pGroup = document.createElement("p");
  pGroup.textContent = `Grupa: ${studentData.education.group}`;

  eduWrap.appendChild(pUni);
  eduWrap.appendChild(pFac);
  eduWrap.appendChild(pYear);
  eduWrap.appendChild(pGroup);
  educationCard.appendChild(eduWrap);

  infoEduGrid.appendChild(personalCard);
  infoEduGrid.appendChild(educationCard);
  container.appendChild(infoEduSection);

  const skillsSection = document.createElement("section");
  skillsSection.className = "section";

  const skillsCard = document.createElement("div");
  skillsCard.className = "card";

  const skillsTitle = document.createElement("h2");
  skillsTitle.textContent = "Competențe (hover pentru procent)";
  skillsCard.appendChild(skillsTitle);

  studentData.skills.forEach((skill) => {
    const skillWrap = document.createElement("div");
    skillWrap.className = "skill";

    const row = document.createElement("div");
    row.className = "row";

    const sName = document.createElement("strong");
    sName.textContent = skill.name;

    const badge = document.createElement("span");
    badge.className = "badge";
    badge.textContent = skill.category;

    row.appendChild(sName);
    row.appendChild(badge);

    const bar = document.createElement("div");
    bar.className = "bar";

    const fill = document.createElement("div");
    fill.className = "fill";
    fill.style.width = "0%";

    skillWrap.addEventListener("mouseenter", () => {
      fill.style.width = `${skill.level}%`;
      fill.title = `${skill.name}: ${skill.level}%`;
    });
    skillWrap.addEventListener("mouseleave", () => {
      fill.style.width = "0%";
      fill.removeAttribute("title");
    });

    bar.appendChild(fill);
    skillWrap.appendChild(row);
    skillWrap.appendChild(bar);

    skillsCard.appendChild(skillWrap);
  });

  skillsSection.appendChild(skillsCard);
  container.appendChild(skillsSection);

  const projectsSection = document.createElement("section");
  projectsSection.className = "section";

  const projectsTitle = document.createElement("h2");
  projectsTitle.textContent = "Proiecte";
  projectsSection.appendChild(projectsTitle);

  const projectsGrid = document.createElement("div");
  projectsGrid.className = "grid cols-3 projects";

  for (const project of studentData.projects) {
    const article = document.createElement("article");
    article.className = "card project";

    const h3 = document.createElement("h3");
    h3.textContent = project.title;

    const desc = document.createElement("p");
    desc.textContent = project.description;

    const techs = document.createElement("div");
    techs.className = "tags";
    project.technologies.forEach((t) => {
      const tag = document.createElement("span");
      tag.className = "tag";
      tag.textContent = t;
      techs.appendChild(tag);
    });

    const link = document.createElement("a");
    link.href = project.link;
    link.textContent = "Vezi pe GitHub";
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    article.addEventListener("click", () => {
      window.open(project.link, "_blank", "noopener,noreferrer");
    });

    article.appendChild(h3);
    article.appendChild(desc);
    article.appendChild(techs);
    article.appendChild(link);
    projectsGrid.appendChild(article);
  }

  projectsSection.appendChild(projectsGrid);
  container.appendChild(projectsSection);

  const footer = document.createElement("footer");
  const fWrap = document.createElement("div");
  fWrap.className = "container";

  const small = document.createElement("small");
  small.textContent = `© ${new Date().getFullYear()} ${
    studentData.personalInfo.firstName
  } ${studentData.personalInfo.lastName}`;

  const socials = document.createElement("div");
  socials.className = "socials";

  const gh = document.createElement("a");
  gh.href = studentData.personalInfo.socials.github;
  gh.textContent = "GitHub";
  gh.target = "_blank";
  gh.rel = "noopener noreferrer";

  const mail = document.createElement("a");
  mail.href = studentData.personalInfo.socials.email;
  mail.textContent = "Email";

  const li = document.createElement("a");
  li.href = studentData.personalInfo.socials.linkedin;
  li.textContent = "LinkedIn";
  li.target = "_blank";
  li.rel = "noopener noreferrer";

  socials.appendChild(gh);
  socials.appendChild(mail);
  socials.appendChild(li);

  fWrap.appendChild(small);
  fWrap.appendChild(socials);
  footer.appendChild(fWrap);
  container.appendChild(footer);
}

document.addEventListener("DOMContentLoaded", createPersonalPage);
