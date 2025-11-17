// Arquivo de teste para a lógica de autenticação (rodar com Node.js)
// Este script replica a lógica de `handleLogin` de forma pura, sem uso de DOM.

const MOCK_STUDENTS = [
  { id: "1", name: "João Silva", email: "joao@email.com" },
  { id: "2", name: "Maria Santos", email: "maria@email.com" },
  { id: "3", name: "Pedro Oliveira", email: "pedro@email.com" },
];

function checkLogin(email, password, students) {
  if (!email || !password) return { ok: false, reason: "empty" };

  let user = null;
  if (email.toLowerCase().includes("admin")) {
    user = { email, role: "admin", name: email.split("@")[0] };
  } else {
    const lowerEmail = email.toLowerCase();
    const found = students.find(
      (u) => (u.email || "").toLowerCase() === lowerEmail
    );
    if (found) {
      user = { email: found.email, role: "student", name: found.name };
    }
  }

  if (user) return { ok: true, user };
  return { ok: false, reason: "invalid_credentials" };
}

// Test cases
const tests = [
  { email: "admin@exemplo.com", pwd: "qualquer", expectAdmin: true },
  { email: "Joao@Email.com", pwd: "senha", expectAdmin: false },
  { email: "joao@email.com", pwd: "senha", expectAdmin: false },
  {
    email: "unknown@example.com",
    pwd: "x",
    expectAdmin: false,
    expectOk: false,
  },
];

console.log("Iniciando testes de autenticação...");
tests.forEach((t, i) => {
  const res = checkLogin(t.email, t.pwd, MOCK_STUDENTS);
  console.log(`Test ${i + 1}: email='${t.email}' pwd='${t.pwd}' ->`, res);
});

// Export for potential imports (not necessary here)
// fim do script de teste
