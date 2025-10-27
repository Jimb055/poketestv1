const API_URL = 'https://pokeapi.co/api/v2/pokemon/';
const username = localStorage.getItem('username');

const welcome = document.getElementById('welcome');
if (username) {
  welcome.textContent = `Hola, ${username}!`;
} else {
  window.location.href = 'index.html';
}

const searchInput = document.getElementById('searchInput');
const results = document.getElementById('results');

searchInput.addEventListener('keyup', async (e) => {
  if (e.key === 'Enter') {
    const name = e.target.value.toLowerCase().trim();
    if (!name) return;
    results.innerHTML = '<p>Buscando...</p>';

    try {
      const response = await fetch(API_URL + name);
      if (!response.ok) throw new Error('No encontrado');
      const data = await response.json();
      showPokemon(data);
    } catch (error) {
      results.innerHTML = '<p>Pokémon no encontrado.</p>';
    }
  }
});

function showPokemon(pokemon) {
  const card = document.createElement('div');
  card.className = 'card';
  card.innerHTML = `
    <img src="${pokemon.sprites.front_default}" alt="${pokemon.name}">
    <h3>${pokemon.name.toUpperCase()}</h3>
    <p>Tipo: ${pokemon.types.map(t => t.type.name).join(', ')}</p>
    <button>Guardar selección</button>
  `;

  card.querySelector('button').addEventListener('click', async () => {
    const selection = {
      usuario: username,
      pokemon: pokemon.name
    };

    try {
      await fetch('http://localhost:3000/api/selecciones', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(selection)
      });
      alert(`¡${pokemon.name} guardado en la base de datos!`);
    } catch (error) {
      alert('Error al guardar la selección.');
    }
  });

  results.innerHTML = '';
  results.appendChild(card);
}
