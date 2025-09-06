async function login() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  try {
    const response = await fetch("http://localhost:3000/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password })
    });

    if (response.status === 200) {
      document.getElementById("message").innerText = "✅ Login realizado com sucesso!";
      document.getElementById("message").style.color = "green";
    } else if (response.status === 401) {
      document.getElementById("message").innerText = "❌ Usuário ou senha incorretos.";
      document.getElementById("message").style.color = "red";
    } else {
      document.getElementById("message").innerText = "⚠️ Erro na requisição.";
      document.getElementById("message").style.color = "orange";
    }
  } catch (error) {
    document.getElementById("message").innerText = "🚨 Erro ao conectar ao servidor.";
    document.getElementById("message").style.color = "red";
  }
}
