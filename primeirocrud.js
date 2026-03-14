// Construindo um CRUD com JavaScript usando somente a parte base da linguagem
console.log('Olá, Mundo!'); //console.log é um método usado para exibir mensagens, valores de variáveis ou objetos 
console.log('#ConstruindoCRUDS');

//CRUD JavaScript BÁSICO
const miniTwitter = { //criando um objeto chamado miniTwitter, sendo objetos como uma caixa que guarda informações
    usuarios: [ //contém uma lista de usuários, no caso existe apenas 1
        {
            username: 'omariosouto',
        }
    ],
    posts:[ //lista de posts
        {
            id: 1, //numero do post
            owner: 'omariosouto', //quem escreveu
            content: 'Meu primeiro tweet' //conteúdo do post
        }
    ],  
};

//create - Criar um post
function criaPost(dados){ 
    //função: um bloco de código que faz algo quando é chamado, e nesse caso o que ela faz é adicionar um novo post na lista de posts
    miniTwitter.posts.push({ 
    //add um novo post na lista de posts
    // push = add um item no final da lista
        id: miniTwitter.posts.length + 1,
        // legth = quantos posts existem, se existirem 2 vai fazer 2 + 1, e id = 3
        owner: dados.owner,
        content: dados.content
    });
}
//chamando a função, com os posts ficando assim:
//1 - Meu primeiro tweet
//2 - Segundo tweet
//3 - Terceiro tweet
criaPost({owner: 'omariosouto', content: 'Segundo tweet'});criaPost({owner: 'omariosouto', content: 'Terceiro tweet'});
//console.log(miniTwitter.posts)

//read - Ler os posts
function pegaPosts(){ // função que retorna todos os posts
    return miniTwitter.posts;
}
console.log(pegaPosts()) //mostra o resultado no console do navegador
//resultando em:
//[
// {id:1, owner:"omariosouto", content:"Meu primeiro tweet"},
// {id:2, owner:"omariosouto", content:"Segundo tweet"},
// {id:3, owner:"omariosouto", content:"Terceiro tweet"}
//]

//update - atualiza um post
function atualizaContentDoPost(id, novoConteudo){
    // essa função recebe 2 parâmetros, sendo id que indica o post que vai mudar, e novoConteúdo o novo texto

    //encontrando o post, find = procurar algo na lista, onde post.id === id
    const postQueVaiSerAtualizado = pegaPosts().find((post) => {
        return post.id === id;
    });
    console.log(postQueVaiSerAtualizado)
    postQueVaiSerAtualizado.content = novoConteudo //atualiza o conteudo
}
atualizaContentDoPost(1, 'Novo conteúdo do post') //chama função
console.log(pegaPosts())

//delete - apagar post
function apagaPost(id) {
    //cria uma nova lista sem o post escolhido, ou seja, o post q vai ser apagado
    const listaDePostsAtualizada = pegaPosts().filter((postAtual) => {
        return postAtual.id !== id;
    })
    miniTwitter.posts = listaDePostsAtualizada; //agr a lista de posts passa a ser uma lista filtrada

}
//apaga todos os posts
apagaPost(1);
apagaPost(2);
apagaPost(3);
//retorna por ultimo uma lista vazia 
console.log(pegaPosts());