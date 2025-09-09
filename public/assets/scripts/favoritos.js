function toggleFavorito(filmeId) {
    let favoritos = usuarioCorrente.favoritos || [];

    const index = favoritos.indexOf(filmeId);
    if (index > -1) {
        favoritos.splice(index, 1); // remove
    } else {
        favoritos.push(filmeId); // adiciona
    }

    // Atualiza localmente
    usuarioCorrente.favoritos = favoritos;
    sessionStorage.setItem('usuarioCorrente', JSON.stringify(usuarioCorrente));

    // Atualiza no JSON Server
    fetch(`${apiUrl}/${usuarioCorrente.id}`, {
        method: 'PATCH',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ favoritos: favoritos }),
    })
    .then(response => response.json())
    .then(data => {
        console.log('Favoritos atualizados no servidor:', data);
        renderizaFavoritos(); // atualiza a UI
    })
    .catch(error => {
        console.error('Erro ao atualizar favoritos:', error);
    });
}

function renderizaFavoritos() {
    const container = document.getElementById('container-filmes'); // div onde os cards serão inseridos
    container.innerHTML = ''; // Limpa conteúdo anterior

    // Itera pelos filmes (suponha que você tenha essa lista carregada)
    listaFilmes.forEach(filme => {
        const isFavorito = usuarioCorrente.favoritos.includes(filme.id);

        const card = document.createElement('div');
        card.classList.add('card-filme');
        card.dataset.id = filme.id;

        card.innerHTML = `
            <h3>${filme.titulo}</h3>
            <p>${filme.descricao}</p>
            <button class="botao-favorito" onclick="toggleFavorito('${filme.id}')">
                ${isFavorito ? '★' : '☆'}
            </button>
        `;

        container.appendChild(card);
    });
}

