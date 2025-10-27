document.getElementById('loginForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const username = document.getElementById('username').value.trim();

  if (username) {
    localStorage.setItem('username', username);
    window.location.href = 'search.html';
  } else {
    alert('Por favor, ingresa un nombre.');
  }
});
