// ============================================
// DADOS E ESTADO DA APLICAÇÃO
// ============================================

// Inicializar carrossel de background do hero IMEDIATAMENTE
function initHeroCarousel() {
  const heroImages = [
    "/imagens/gym_image_5_reception.png",
    "/imagens/gym-imagem-perna.png",
    "/imagens/gym-imagem-agachamento.png",
  ];

  let currentImageIndex = 0;
  const heroSection = document.getElementById("inicio");

  if (heroSection) {
    // Definir primeira imagem
    heroSection.style.backgroundImage = `url('${heroImages[0]}')`;
    console.log("✓ Carrossel iniciado com:", heroImages[0]);

    // Trocar imagem a cada 6.67 segundos (20s / 3 imagens)
    setInterval(() => {
      currentImageIndex = (currentImageIndex + 1) % heroImages.length;
      heroSection.style.backgroundImage = `url('${heroImages[currentImageIndex]}')`;
      console.log("✓ Alternando para:", heroImages[currentImageIndex]);
    }, 6700);
  } else {
    console.log("✗ Hero section (#inicio) não encontrada!");
  }
}

// Tentar inicializar imediatamente e também no DOMContentLoaded
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initHeroCarousel);
} else {
  initHeroCarousel();
}

const DAYS = [
  "Segunda",
  "Terça",
  "Quarta",
  "Quinta",
  "Sexta",
  "Sábado",
  "Domingo",
];

const MOCK_WORKOUTS = [
  {
    id: "1",
    day: "Segunda",
    date: "2024-01-08",
    exercises: [
      {
        id: "1",
        name: "Supino Reto",
        sets: 4,
        reps: 8,
        weight: "80kg",
        completed: true,
      },
      {
        id: "2",
        name: "Supino Inclinado",
        sets: 3,
        reps: 10,
        weight: "70kg",
        completed: true,
      },
      {
        id: "3",
        name: "Rosca Direta",
        sets: 3,
        reps: 12,
        weight: "20kg",
        completed: false,
      },
    ],
    completed: false,
  },
  {
    id: "2",
    day: "Terça",
    date: "2024-01-09",
    exercises: [
      {
        id: "4",
        name: "Agachamento",
        sets: 4,
        reps: 8,
        weight: "100kg",
        completed: false,
      },
      {
        id: "5",
        name: "Leg Press",
        sets: 3,
        reps: 10,
        weight: "200kg",
        completed: false,
      },
      {
        id: "6",
        name: "Extensora",
        sets: 3,
        reps: 12,
        weight: "60kg",
        completed: false,
      },
    ],
    completed: false,
  },
  {
    id: "3",
    day: "Quarta",
    date: "2024-01-10",
    exercises: [
      {
        id: "7",
        name: "Puxada Frontal",
        sets: 4,
        reps: 8,
        weight: "60kg",
        completed: false,
      },
      {
        id: "8",
        name: "Remada Baixa",
        sets: 3,
        reps: 10,
        weight: "70kg",
        completed: false,
      },
      {
        id: "9",
        name: "Rosca Inversa",
        sets: 3,
        reps: 12,
        weight: "15kg",
        completed: false,
      },
    ],
    completed: false,
  },
  {
    id: "4",
    day: "Quinta",
    date: "2024-01-11",
    exercises: [
      {
        id: "10",
        name: "Desenvolvimento",
        sets: 4,
        reps: 8,
        weight: "50kg",
        completed: false,
      },
      {
        id: "11",
        name: "Elevação Lateral",
        sets: 3,
        reps: 12,
        weight: "12kg",
        completed: false,
      },
      {
        id: "12",
        name: "Encolhimento",
        sets: 3,
        reps: 10,
        weight: "40kg",
        completed: false,
      },
    ],
    completed: false,
  },
  {
    id: "5",
    day: "Sexta",
    date: "2024-01-12",
    exercises: [
      {
        id: "13",
        name: "Rosca Direta",
        sets: 4,
        reps: 8,
        weight: "25kg",
        completed: false,
      },
      {
        id: "14",
        name: "Rosca Martelo",
        sets: 3,
        reps: 10,
        weight: "20kg",
        completed: false,
      },
      {
        id: "15",
        name: "Tríceps Corda",
        sets: 3,
        reps: 12,
        weight: "20kg",
        completed: false,
      },
    ],
    completed: false,
  },
  {
    id: "6",
    day: "Sábado",
    date: "2024-01-13",
    exercises: [
      {
        id: "16",
        name: "Cardio",
        sets: 1,
        reps: 30,
        weight: "Esteira",
        completed: false,
      },
      { id: "17", name: "Abdominal", sets: 3, reps: 20, completed: false },
    ],
    completed: false,
  },
  {
    id: "7",
    day: "Domingo",
    date: "2024-01-14",
    exercises: [
      { id: "18", name: "Descanso", sets: 1, reps: 1, completed: true },
    ],
    completed: true,
  },
];

const MOCK_STUDENTS = [
  {
    id: "1",
    name: "João Silva",
    email: "joao@email.com",
    joinDate: "2024-01-01",
    status: "active",
    workoutsCompleted: 12,
  },
  {
    id: "2",
    name: "Maria Santos",
    email: "maria@email.com",
    joinDate: "2024-01-05",
    status: "active",
    workoutsCompleted: 8,
  },
  {
    id: "3",
    name: "Pedro Oliveira",
    email: "pedro@email.com",
    joinDate: "2024-01-10",
    status: "inactive",
    workoutsCompleted: 3,
  },
];

let appState = {
  currentPage: "landing-page",
  currentUser: null,
  selectedDay: 0,
  workouts: JSON.parse(JSON.stringify(MOCK_WORKOUTS)),
  students: JSON.parse(JSON.stringify(MOCK_STUDENTS)),
  selectedStudent: null,
  studentTab: "today",
  adminTab: "students",
};

// ============================================
// FUNÇÕES UTILITÁRIAS
// ============================================

function showPage(pageId) {
  // Esconder todas as páginas
  document.querySelectorAll(".page").forEach((page) => {
    page.classList.add("hidden");
  });

  // Mostrar a página selecionada
  const page = document.getElementById(pageId);
  if (page) {
    page.classList.remove("hidden");
    appState.currentPage = pageId;

    // Inicializar conteúdo da página
    if (pageId === "student-dashboard") {
      initStudentDashboard();
    } else if (pageId === "admin-dashboard") {
      initAdminDashboard();
    }
  }
}

function showToast(message, type = "success") {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.className = `toast ${type}`;

  setTimeout(() => {
    toast.classList.add("hidden");
  }, 3000);
}

// ============================================
// AUTENTICAÇÃO
// ============================================

function handleLogin(event) {
  event.preventDefault();

  const email = document.getElementById("login-email").value;
  const password = document.getElementById("login-password").value;

  if (!email || !password) {
    showToast("Preencha todos os campos", "error");
    return;
  }

  // Simular login
  let user = null;
  if (email.toLowerCase().includes("admin")) {
    user = {
      email,
      role: "admin",
      name: email.split("@")[0],
    };
  } else {
    // Verifica se existe aluno com esse e-mail (case-insensitive)
    const lowerEmail = email.toLowerCase();
    const found = appState.students.find(
      (u) => (u.email || "").toLowerCase() === lowerEmail
    );
    if (found) {
      user = {
        email: found.email,
        role: "student",
        name: found.name,
      };
    }
  }

  // DEBUG: log para ajudar a diagnosticar problemas no console do navegador
  console.log(
    "handleLogin: email=",
    email,
    "normalized=",
    email.toLowerCase(),
    "foundStudent=",
    !!appState.students.find(
      (u) => (u.email || "").toLowerCase() === email.toLowerCase()
    )
  );

  if (user) {
    localStorage.setItem("user", JSON.stringify(user));
    appState.currentUser = user;
    showToast("Login realizado com sucesso!", "success");
    if (user.role === "admin") {
      showPage("admin-dashboard");
    } else {
      showPage("student-dashboard");
    }
    // Limpar formulário
    document.getElementById("login-email").value = "";
    document.getElementById("login-password").value = "";
  } else {
    showToast("Email ou senha incorretos.", "error");
  }
}

function handleRegister(event) {
  event.preventDefault();

  const name = document.getElementById("register-name").value;
  const email = document.getElementById("register-email").value;
  const password = document.getElementById("register-password").value;
  const confirmPassword = document.getElementById(
    "register-confirm-password"
  ).value;
  const role = document.getElementById("register-role").value;

  if (!name || !email || !password || !confirmPassword) {
    showToast("Preencha todos os campos", "error");
    return;
  }

  if (password !== confirmPassword) {
    showToast("As senhas não coincidem", "error");
    return;
  }

  if (password.length < 6) {
    showToast("A senha deve ter pelo menos 6 caracteres", "error");
    return;
  }

  const user = {
    name,
    email,
    role,
  };

  localStorage.setItem("user", JSON.stringify(user));
  appState.currentUser = user;
  showToast("Cadastro realizado com sucesso!", "success");

  if (user.role === "admin") {
    showPage("admin-dashboard");
  } else {
    showPage("student-dashboard");
  }

  // Limpar formulário
  document.getElementById("register-name").value = "";
  document.getElementById("register-email").value = "";
  document.getElementById("register-password").value = "";
  document.getElementById("register-confirm-password").value = "";
}

function handleLogout() {
  localStorage.removeItem("user");
  appState.currentUser = null;
  showToast("Logout realizado com sucesso!", "success");
  showPage("landing-page");
}

// ============================================
// DASHBOARD DO ALUNO
// ============================================

function initStudentDashboard() {
  const user = JSON.parse(localStorage.getItem("user")) || appState.currentUser;

  if (!user) {
    showPage("login-page");
    return;
  }

  // Atualizar nome do usuário
  document.getElementById("student-name").textContent = user.name;
  document.getElementById("profile-name").textContent = user.name;
  document.getElementById("profile-email").textContent = user.email;

  // Renderizar treino do dia
  renderStudentWorkout();
  renderWeeklySchedule();
}

function renderStudentWorkout() {
  const currentWorkout = appState.workouts[appState.selectedDay];
  const container = document.getElementById("workout-details");

  if (!currentWorkout) return;

  const workoutHTML = `
        <div class="workout-header">
            <h2>Exercícios de ${currentWorkout.day}</h2>
            <div class="workout-status ${
              currentWorkout.completed ? "completed" : "pending"
            }">
                ${currentWorkout.completed ? "✓ Concluído" : "Pendente"}
            </div>
        </div>
        <div class="exercises-list">
            ${currentWorkout.exercises
              .map(
                (exercise) => `
                <div class="exercise-item ${
                  exercise.completed ? "completed" : ""
                }">
                    <div class="exercise-info">
                        <h3>${exercise.name}</h3>
                        <p>${exercise.sets} séries × ${exercise.reps} reps ${
                  exercise.weight ? "• " + exercise.weight : ""
                }</p>
                    </div>
                    <div class="exercise-action">
                        <button 
                            class="${
                              exercise.completed
                                ? "btn-incomplete"
                                : "btn-complete"
                            }"
                            onclick="toggleExerciseComplete('${
                              currentWorkout.id
                            }', '${exercise.id}')"
                        >
                            ${
                              exercise.completed
                                ? "Desmarcar"
                                : "Marcar Concluído"
                            }
                        </button>
                    </div>
                </div>
            `
              )
              .join("")}
        </div>
    `;

  container.innerHTML = workoutHTML;
}

function renderWeeklySchedule() {
  const container = document.getElementById("weekly-schedule");

  const scheduleHTML = appState.workouts
    .map(
      (workout, index) => `
        <div class="day-card ${
          workout.completed ? "completed" : ""
        }" onclick="selectDay(${index})">
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 0.5rem;">
                <h3>${workout.day}</h3>
                ${
                  workout.completed
                    ? '<span style="font-size: 1.5rem;">✓</span>'
                    : ""
                }
            </div>
            <p>${workout.exercises.length} exercícios</p>
            <div class="day-exercises">
                ${workout.exercises
                  .slice(0, 2)
                  .map((ex) => `<p>• ${ex.name}</p>`)
                  .join("")}
                ${
                  workout.exercises.length > 2
                    ? `<p>+${workout.exercises.length - 2} mais</p>`
                    : ""
                }
            </div>
        </div>
    `
    )
    .join("");

  container.innerHTML = scheduleHTML;
}

function toggleExerciseComplete(workoutId, exerciseId) {
  const workout = appState.workouts.find((w) => w.id === workoutId);
  if (!workout) return;

  const exercise = workout.exercises.find((e) => e.id === exerciseId);
  if (!exercise) return;

  exercise.completed = !exercise.completed;

  // Atualizar status do treino
  const allCompleted = workout.exercises.every((ex) => ex.completed);
  workout.completed = allCompleted;

  showToast(
    exercise.completed
      ? "Exercício marcado como concluído!"
      : "Exercício desmarcado!",
    "success"
  );
  renderStudentWorkout();
}

function previousDay() {
  appState.selectedDay =
    appState.selectedDay === 0 ? DAYS.length - 1 : appState.selectedDay - 1;
  document.getElementById("selected-day").textContent =
    DAYS[appState.selectedDay];
  renderStudentWorkout();
}

function nextDay() {
  appState.selectedDay =
    appState.selectedDay === DAYS.length - 1 ? 0 : appState.selectedDay + 1;
  document.getElementById("selected-day").textContent =
    DAYS[appState.selectedDay];
  renderStudentWorkout();
}

function selectDay(index) {
  appState.selectedDay = index;
  document.getElementById("selected-day").textContent =
    DAYS[appState.selectedDay];
  switchStudentTab("today");
  renderStudentWorkout();
}

function switchStudentTab(tabName) {
  appState.studentTab = tabName;

  // Atualizar botões
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.classList.remove("active");
  });
  event.target.classList.add("active");

  // Atualizar conteúdo
  document
    .getElementById("today-tab")
    .classList.toggle("hidden", tabName !== "today");
  document
    .getElementById("schedule-tab")
    .classList.toggle("hidden", tabName !== "schedule");
}

// ============================================
// DASHBOARD DO ADMIN
// ============================================

function initAdminDashboard() {
  const user = JSON.parse(localStorage.getItem("user")) || appState.currentUser;

  if (!user || user.role !== "admin") {
    showPage("login-page");
    return;
  }

  document.getElementById("admin-name").textContent = user.name;
  updateAdminStats();
  renderStudentsList();
}

function updateAdminStats() {
  const totalStudents = appState.students.length;
  const activeStudents = appState.students.filter(
    (s) => s.status === "active"
  ).length;
  const totalWorkouts = appState.students.reduce(
    (acc, s) => acc + s.workoutsCompleted,
    0
  );
  const activityRate = Math.round((activeStudents / totalStudents) * 100);

  document.getElementById("total-students").textContent = totalStudents;
  document.getElementById("active-students").textContent = activeStudents;
  document.getElementById("total-workouts").textContent = totalWorkouts;
  document.getElementById("activity-rate").textContent = activityRate + "%";
}

function renderStudentsList() {
  const container = document.getElementById("students-container");

  const studentsHTML = appState.students
    .map(
      (student) => `
        <div class="student-item ${
          appState.selectedStudent?.id === student.id ? "selected" : ""
        }" 
             onclick="selectStudent('${student.id}')">
            <div class="student-item-name">${student.name}</div>
            <div class="student-item-email">${student.email}</div>
            <span class="student-item-status ${student.status}">
                ${student.status === "active" ? "Ativo" : "Inativo"}
            </span>
        </div>
    `
    )
    .join("");

  container.innerHTML = studentsHTML;
}

function selectStudent(studentId) {
  appState.selectedStudent = appState.students.find((s) => s.id === studentId);
  renderStudentsList();
  renderStudentDetails();
}

function renderStudentDetails() {
  const container = document.getElementById("student-details");
  const student = appState.selectedStudent;

  if (!student) {
    container.classList.add("hidden");
    return;
  }

  container.classList.remove("hidden");

  const detailsHTML = `
        <h3>
            ${student.name}
            <div class="workout-status ${
              student.status === "active" ? "completed" : "pending"
            }">
                ${student.status === "active" ? "Ativo" : "Inativo"}
            </div>
        </h3>

        <div class="student-details-grid">
            <div class="student-details-item">
                <p class="label">Email</p>
                <p>${student.email}</p>
            </div>
            <div class="student-details-item">
                <p class="label">Data de Entrada</p>
                <p>${student.joinDate}</p>
            </div>
            <div class="student-details-item">
                <p class="label">Treinos Completos</p>
                <p style="font-size: 1.5rem; color: var(--primary-color);">${
                  student.workoutsCompleted
                }</p>
            </div>
            <div class="student-details-item">
                <p class="label">Status</p>
                <p>${student.status === "active" ? "Ativo" : "Inativo"}</p>
            </div>
        </div>

        <div class="student-details-buttons">
            <button class="btn-toggle" onclick="toggleStudentStatus('${
              student.id
            }')">
                ${student.status === "active" ? "Desativar" : "Ativar"}
            </button>
            <button class="btn-delete" onclick="deleteStudent('${student.id}')">
                Remover Aluno
            </button>
        </div>

        <div class="workout-history">
            <h4>Histórico de Treinos</h4>
            <div class="workout-history-list">
                ${[
                  { day: "Segunda", exercises: 3, completed: true },
                  { day: "Terça", exercises: 4, completed: true },
                  { day: "Quarta", exercises: 3, completed: false },
                  { day: "Quinta", exercises: 3, completed: false },
                ]
                  .map(
                    (workout) => `
                    <div class="workout-history-item">
                        <div class="workout-history-item-info">
                            <p>${workout.day}</p>
                            <p>${workout.exercises} exercícios</p>
                        </div>
                        <span class="workout-history-status ${
                          workout.completed ? "completed" : "pending"
                        }">
                            ${workout.completed ? "✓ Concluído" : "Pendente"}
                        </span>
                    </div>
                `
                  )
                  .join("")}
            </div>
        </div>
    `;

  container.innerHTML = detailsHTML;
}

function toggleStudentStatus(studentId) {
  const student = appState.students.find((s) => s.id === studentId);
  if (student) {
    student.status = student.status === "active" ? "inactive" : "active";
    showToast("Status do aluno atualizado!", "success");
    updateAdminStats();
    renderStudentsList();
    renderStudentDetails();
  }
}

function deleteStudent(studentId) {
  if (confirm("Tem certeza que deseja remover este aluno?")) {
    appState.students = appState.students.filter((s) => s.id !== studentId);
    appState.selectedStudent = null;
    showToast("Aluno removido com sucesso!", "success");
    updateAdminStats();
    renderStudentsList();
    document.getElementById("student-details").classList.add("hidden");
  }
}

function handleAddStudent(event) {
  event.preventDefault();

  const name = document.getElementById("new-student-name").value;
  const email = document.getElementById("new-student-email").value;

  if (!name || !email) {
    showToast("Preencha todos os campos", "error");
    return;
  }

  const newStudent = {
    id: String(appState.students.length + 1),
    name,
    email,
    joinDate: new Date().toISOString().split("T")[0],
    status: "active",
    workoutsCompleted: 0,
  };

  appState.students.push(newStudent);
  showToast("Aluno adicionado com sucesso!", "success");
  updateAdminStats();
  renderStudentsList();

  // Limpar formulário
  document.getElementById("new-student-name").value = "";
  document.getElementById("new-student-email").value = "";

  // Voltar para aba de gerenciar alunos
  switchAdminTab("students");
}

function switchAdminTab(tabName) {
  appState.adminTab = tabName;

  // Atualizar botões
  document.querySelectorAll(".tabs .tab-btn").forEach((btn) => {
    btn.classList.remove("active");
  });
  event.target.classList.add("active");

  // Atualizar conteúdo
  document
    .getElementById("students-tab")
    .classList.toggle("hidden", tabName !== "students");
  document
    .getElementById("create-tab")
    .classList.toggle("hidden", tabName !== "create");
}

// ============================================
// LANDING PAGE
// ============================================

function handleContactSubmit(event) {
  event.preventDefault();
  showToast(
    "Mensagem enviada com sucesso! Entraremos em contato em breve.",
    "success"
  );
  event.target.reset();
}

// ============================================
// INICIALIZAÇÃO
// ============================================

document.addEventListener("DOMContentLoaded", function () {
  // Verificar se há usuário logado
  const user = localStorage.getItem("user");
  if (user) {
    const userData = JSON.parse(user);
    appState.currentUser = userData;

    if (userData.role === "admin") {
      showPage("admin-dashboard");
    } else {
      showPage("student-dashboard");
    }
  } else {
    showPage("landing-page");
  }

  // Adicionar listener para scroll no header
  window.addEventListener("scroll", function () {
    const header = document.getElementById("header");
    if (header) {
      if (window.scrollY > 50) {
        header.classList.add("scrolled");
      } else {
        header.classList.remove("scrolled");
      }
    }
  });

  // Inicializar primeira aba do dashboard do aluno
  document.querySelectorAll(".tab-btn").forEach((btn, index) => {
    if (index === 0) {
      btn.classList.add("active");
    }
  });
});
