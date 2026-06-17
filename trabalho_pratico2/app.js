const filmes = [
    {
        id: 1,
        titulo: "",
        descricao: "",
        imagem: "https//picsum://picsum.photo/300/201",
        destaque: ""

    },

    {
        id: 2,
        titulo: "Batman",
        descricao: "Herói de Gotham",
        imagem: "https://picsum.photos/300/201",
        destaque: false
    }
]

if (!localStorage.getItem("filmes")) {
    localStorage.setItem(
        "filmes",
        JSON.stringify(filmes)
    );
}

//cadastro de usuários / ao clicar em cadastrar

let usuarios =
    JSON.parse(localStorage.getItem("usuarios"))
    || [];

    usuarios.push({
        id: crypto.randomUUID(),
        nome,
        email,
        login,
        senha,
        admin: false
    });

    localStorage.setItem(
        "usuarios",
        JSON.stringify(usuarios)
    );

    // login / buscar usuário

    const usuario =
usuarios.find(
u =>
u.login === login &&
u.senha === senha
);

// se encontrar
sessionStorage.setItem(
    "usuarioLogado",
    JSON.stringify(usuario)
);

//redirecionar

window.location.href ="index.html";

// CRUD / inserir

filmes.push(novoFilme);

//alterar

filmes[indice] = filmeAtualizado;

// excluir

filmes.splice(indice,1);

// salvar

localstorege.setItem(
    "filmes",
    JSON.stringfly(filmes)
);