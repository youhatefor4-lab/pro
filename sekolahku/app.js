const namaSekolah = "SMA 1 Ingin Jaya";

const programs = [
  {
    name: "Kelas Bahasa",
    description: "Asah komunikasi, literasi, dan wawasan lintas budaya."
  },
  {
    name: "Kelas Science",
    description: "Jelajahi sains melalui rasa ingin tahu dan eksperimen."
  },
  {
    name: "Kelas Lingkungan Hidup",
    description: "Belajar merawat alam dan merancang aksi berkelanjutan."
  }
];

document.title = `Sekolahku | ${namaSekolah}`;
document.querySelector("#school-name").textContent = namaSekolah;
document.querySelector("#school-name-card").textContent = namaSekolah;
document.querySelector("#footer-school-name").textContent = namaSekolah;

const programList = document.querySelector("#program-list");
const programChoice = document.querySelector("#program-choice");

programs.forEach((program, index) => {
  const card = document.createElement("article");
  card.className = "program-card";

  const number = document.createElement("span");
  number.className = "program-number";
  number.textContent = `0${index + 1}`;

  const title = document.createElement("h3");
  title.textContent = program.name;

  const description = document.createElement("p");
  description.textContent = program.description;

  card.append(number, title, description);
  programList.append(card);

  const option = document.createElement("option");
  option.value = program.name;
  option.textContent = program.name;
  programChoice.append(option);
});

const form = document.querySelector("#registration-form");
const formMessage = document.querySelector("#form-message");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!form.reportValidity()) {
    return;
  }

  const formData = new FormData(form);
  const studentName = formData.get("studentName").trim();
  const selectedProgram = formData.get("program");
  formMessage.textContent = `Terima kasih, ${studentName}. Formulir minat untuk ${selectedProgram} berhasil dicoba. Demo ini tidak mengirim atau menyimpan data.`;
  form.reset();
});
