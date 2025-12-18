// Dark Mode Toggle
const toggle = document.getElementById("modeToggle");
toggle.onclick = () => {
  document.body.classList.toggle("dark");
  toggle.innerText = document.body.classList.contains("dark")
    ? "Light Mode"
    : "Dark Mode";
};

// Projects Data - Filenames fixed to match your actual files
const projects = [
  {
    id: 1,
    title: "Logo Designer",
    img: "mostafa.disgn.png",
    desc: "Professional logo design made by Mostafa Ahmed."
  },
  {
    id: 2,
    title: "Geometric Spirograph",
    img: "Logo Designer.png", 
    desc: "Modern geometric line-art logo designed by Mostafa Ahmed."
  },
  {
    id: 3,
    title: "Boldmark Identity",
    img: "Copilot_20251218_013200.png", 
    desc: "Corporate branding and minimalist logo for Boldmark designed by Mostafa Ahmed."
  },
  {
    id: 4,
    title: "Complex Ornament",
    img: "Copilot_20251218_013207.png", 
    desc: "Intricate geometric pattern design using bold colors designed by Mostafa Ahmed."
  },
  {
    id: 5,
    title: "Geometric and abstract logo",
    img: "by me.png", 
    desc: "The design uses precise lines and interconnected shapes, like triangles and circles, to form a complex, abstract star tetrahedron designed by Mostafa Ahmed. "
  },
  {
    id: 6,
    title: "Geometric abstract art",
    img: "by me 2.png", 
    desc: "This design is a visual representation of mathematical curves known as hypotrochoids or epitrochoids, typically generated using a geometric drawing device or a digital algorithm designed by Mostafa Ahmed. "
  }
];

const grid = document.getElementById("projectsGrid");

// Create Project Cards
projects.forEach(p => {
  const div = document.createElement("div");
  div.className = "project fade-in";
  div.innerHTML = `
    <img src="${p.img}" alt="${p.title}">
    <h3>${p.title}</h3>
    <p>${p.desc}</p>
  `;
  div.onclick = () => openModal(p);
  grid.appendChild(div);
});

// Modal Interaction
function openModal(p) {
  const phone = "201282978503";
  const email = "mosatafaahmed845@gmail.com";
  const message = encodeURIComponent(`Hello! I'm interested in a logo design like "${p.title}".`);

  document.getElementById("modalTitle").innerText = p.title;
  document.getElementById("modalImg").src = p.img;
  document.getElementById("modalDesc").innerText = p.desc;
  
  // Update Buttons inside the Modal
  document.getElementById("modalWhatsApp").href = `https://wa.me/${phone}?text=${message}`;
  document.getElementById("modalEmail").href = `mailto:${email}?subject=Logo Order: ${p.title}&body=${message}`;

  document.getElementById("modal").classList.remove("hidden");
}

function closeModal() {
  document.getElementById("modal").classList.add("hidden");
}