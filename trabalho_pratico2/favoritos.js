usuário.favoritos
filmes.filter(
    filme =>
        usuario.favoritos.includes(filme.id)
);