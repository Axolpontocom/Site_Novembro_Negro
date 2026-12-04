const integrantes = {
  adrielly: { nome: "Adrielly", foto: "adriely.jpeg" },
  alessandra: { nome: "Alessandra", foto: "ALE.jpeg" },
  aloisio: { nome: "Aloisio", foto: "ALOI.jpeg" },
  "ana-luiza": { nome: "Ana Luiza", foto: "ana_luiza.jpg" },
  anelize: { nome: "Anelize", foto: "ANELIZA.jpeg" },
  bryan: { nome: "Bryan", foto: "bryan.jpg" },
  clara: { nome: "Clara", foto: "clara.jpeg" },
  edna: { nome: "Edna", foto: "EDNA.jpeg" },
  fabio: { nome: "Fabio", foto: "FABIO.jpeg" },
  felipe: { nome: "Felipe", foto: "FIPO.jpeg" },
  flavia: { nome: "Flavia", foto: "AMOR.jpeg" },
  gabriel: { nome: "Gabriel", foto: "GELO.jpeg" },
  henzo: { nome: "Henzo", foto: "HEZ.jpeg" },
  iasmim: { nome: "Iasmim", foto: "iasmim.jpg" },
  isabel: { nome: "Isabel", foto: "BEL.jpeg" },
  isabela: { nome: "Isabela", foto: "BELA.jpeg" },
  isabelle: { nome: "Isabelle", foto: "BELE.jpeg" },
  joao: { nome: "João", foto: "EU.jpeg" },
  julia: { nome: "Julia", foto: "JUIA.jpeg" },
  "maria-clara": { nome: "Maria Clara", foto: "maria_clara.jpg" },
  "maria-luiza": { nome: "Maria Luiza", foto: "ML.jpeg" },
  miqueias: { nome: "Miqueias", foto: "miqueias.jpeg" },
  vanessa: { nome: "Vanessa", foto: "VANESSA.jpeg" },
};

const slug = new URLSearchParams(window.location.search).get("aluno");
const integrante = slug ? integrantes[slug] : undefined;
const nomeElemento = document.getElementById("profile-name");
const imagemElemento = document.getElementById("profile-image");
const figuraElemento = document.getElementById("profile-figure");
const bioElemento = document.getElementById("profile-bio");

if (integrante && integrante.nome === "Fabio") {
  nomeElemento.textContent = integrante.nome;
  imagemElemento.src = `img/imgTURMA/${integrante.foto}`; 
  imagemElemento.alt = `Foto de ${integrante.nome}`;
  bioElemento.textContent =
    "Meu nome é Fábio Santana, sou estudante do IFBA e tenho orgulho de ocupar esse território acadêmico como um homem negro. Acredito que educação é caminho para oportunidades, conhecimento e transformação. Minha presença também representa resistência, identidade e pertencimento";
  document.title = `${integrante.nome} · Novembro Negro`;
} else if (integrante && integrante.nome === "Alessandra") {
  nomeElemento.textContent = integrante.nome;
  imagemElemento.src = `img/imgTURMA/${integrante.foto}`;
  imagemElemento.alt = `Foto de ${integrante.nome}`;
  bioElemento.textContent =
    "Meu nome é Alessandra, tenho 17 anos, mulher negra, santamarense e sou estudante do IFBA. Gosto de ler, estar com meus amigos e aproveitar os momentos na escola. Faço parte do projeto de esportes, onde pratico handebol. Busco aprender coisas novas, aproveitar e buscar  as experiências que o IFBA me proporciona.";
  document.title = `${integrante.nome} · Novembro Negro`;
}
else if (integrante && integrante.nome === "Vanessa") {
  nomeElemento.textContent = integrante.nome;
  imagemElemento.src = `img/imgTURMA/${integrante.foto}`;
  imagemElemento.alt = `Foto de ${integrante.nome}`;
  bioElemento.textContent =
    "Meu nome é Vanessa, sou estudante do ifba e tenho 17 anos. Gosto de ler, estudar e aproveitar a vida ao lado das pessoas que eu amo. Jogo handebol, e tenho orgulho de ocupar os lugares que ocupo, como mulher negra. Acredito na educação como instrumento de transformação de vidas e no poder das pessoas para a construção de uma sociedade melhor. Sinto orgulho e felicidade por fazer parte de uma instituição federal que reafirma, diariamente, a importância da representatividade negra, do pensamento crítico e da luta contra as estruturas opressoras que historicamente limitam nossas possibilidades. ";
  document.title = `${integrante.nome} · Novembro Negro`;
} 
else if (integrante && integrante.nome === "Aloisio") {
  nomeElemento.textContent = integrante.nome;
  imagemElemento.src = `img/imgTURMA/${integrante.foto}`;
  imagemElemento.alt = `Foto de ${integrante.nome}`;
  bioElemento.textContent =
    "Estou no 3º A de TI e tenho grande interesse pelo automobilismo. Vejo no ambiente acadêmico do IF uma base essencial de conhecimento e crescimento para alcançar meus objetivos e conquistar o espaço que almejo no futuro.";
  document.title = `${integrante.nome} · Novembro Negro`;
} 
else if (integrante && integrante.nome === "Isabelle") {
  nomeElemento.textContent = integrante.nome;
  imagemElemento.src = `img/imgTURMA/${integrante.foto}`;
  imagemElemento.alt = `Foto de ${integrante.nome}`;
  bioElemento.textContent =
    "Me chamo Isabelle Moreira, tenho 18 anos e sou formada por projetos incríveis em nosso campus. Adoro as humanidades, os debates, os conhecimentos e, por isso, fiz parte do projeto do professor Adilson- Umbandas: Tecendo modos de vida em Santo Amaro. Sou apaixonada por esportes e faço parte da Delegação de Handebol. Estou nas mais diversas áreas e tenho apreço por tudo que aprendi e aprendo aqui!";
  document.title = `${integrante.nome} · Novembro Negro`;
} 
else if (integrante && integrante.nome === "Anelize") {
  nomeElemento.textContent = integrante.nome;
  imagemElemento.src = `img/imgTURMA/${integrante.foto}`;
  imagemElemento.alt = `Foto de ${integrante.nome}`;
  bioElemento.textContent =
    "Meu nome é Anelize  e sou estudante do Instituto Federal da Bahia  Minha trajetória no ambiente acadêmico tem sido uma experiência de  aprendizado  descobertas e crescimento pessoal, Gosto de ler e fazer poesia e aprendi a melhorar isso no IFBA Porém nunca fiz parte de nenhum projeto";
  document.title = `${integrante.nome} · Novembro Negro`;
} 
else if (integrante && integrante.nome === "Maria Luiza") {
  nomeElemento.textContent = integrante.nome;
  imagemElemento.src = `img/imgTURMA/${integrante.foto}`;
  imagemElemento.alt = `Foto de ${integrante.nome}`;
  bioElemento.textContent =
    "Me chamo Maria Luiza, tenho 17 anos e sou estudante do IFBA, onde venho construindo minha trajetória acadêmica e pessoal, adquirindo conhecimentos e vivendo novas experiências. Ao longo dessa caminhada, tenho buscado me envolver em atividades que ampliem minha visão de mundo, como projetos de pesquisa e discussões sobre as umbandas em Santo Amaro. Gosto de ler, praticar esportes e aprender coisas novas.";
  document.title = `${integrante.nome} · Novembro Negro`;
} 
else if (integrante && integrante.nome === "Miqueias") {
  nomeElemento.textContent = integrante.nome;
  imagemElemento.src = `img/imgTURMA/${integrante.foto}`;
  imagemElemento.alt = `Foto de ${integrante.nome}`;
  bioElemento.textContent =
    "Sou Miquéias, negro de cor preta, estudante do IFBA, e vivo em uma comunidade periférica de São Francisco do Conde. Pretendo fazer e viver da música/arte e o instituto me impulsiona a seguir esses caminhos, sendo uma voz potente da minha geração. Tenho orgulho da minha  trajetória como aluno no Campus-Santo Amaro e de fortalecer o ambiente acadêmico!";
  document.title = `${integrante.nome} · Novembro Negro`;
} 
else if (integrante && integrante.nome === "Adrielly") {
  nomeElemento.textContent = integrante.nome;
  imagemElemento.src = `img/imgTURMA/${integrante.foto}`;
  imagemElemento.alt = `Foto de ${integrante.nome}`;
  bioElemento.textContent =
    "Meu nome é Adrielly Vitória dos Reis Santos, tenho 18 anos, moro em São Francisco do Conde e estudo no IFBA  Campus Santo Amaro, cursando Informática. Entrei pelas cotas raciais e sociais, uma oportunidade que transformou minha vida. No IFBA, aprendi a valorizar minhas origens, conheci o handebol e participei de projetos como o Novembro Negro. Tenho muito orgulho da minha trajetória e de todas as oportunidades que conquistei";
  document.title = `${integrante.nome} · Novembro Negro`;
} 
else if (integrante && integrante.nome === "Felipe") {
  nomeElemento.textContent = integrante.nome;
  imagemElemento.src = `img/imgTURMA/${integrante.foto}`;
  imagemElemento.alt = `Foto de ${integrante.nome}`;
  bioElemento.textContent =
    " Me chamo Felipe Cazaes, tenho 18 anos e o que me faz gostar do IFBA é do seu amplo e interessante espaço literário onde lá é possível encontrar livros que não só contam histórias mas que também complementam o aprendizado";
  document.title = `${integrante.nome} · Novembro Negro`;
} 
else if (integrante && integrante.nome === "Ana Luiza") {
  nomeElemento.textContent = integrante.nome;
  imagemElemento.src = `img/imgTURMA/${integrante.foto}`;
  imagemElemento.alt = `Foto de ${integrante.nome}`;
  bioElemento.textContent =
    "Meu nome é Ana Luiza Fernandes Jesus, sou estudante do Instituto Federal da Bahia, onde curso o ensino médio na area de informática. Nesse ambiente me sinto representada por fazer parte de uma instituição que acolhe jovens negros e reconhece a importância da participação da população negra nos espaços de educação.";
  document.title = `${integrante.nome} · Novembro Negro`;
} 
else if (integrante && integrante.nome === "Iasmim") {
  nomeElemento.textContent = integrante.nome;
  imagemElemento.src = `img/imgTURMA/${integrante.foto}`;
  imagemElemento.alt = `Foto de ${integrante.nome}`;
  bioElemento.textContent =
    "meu nome é Iasmin, tenho 18 anos, nasci em Cachoeira e atualmente moro em Santo Amaro, na Bahia. Me considero uma mulher negra e tenho orgulho da minha identidade e da minha história. Desde criança, sou apaixonada por dança e costumava participar de projetos de dança, que marcaram minha infância. Também tenho muito interesse por animais e sonho em seguir na área de Biologia. busco realizar meus sonhos e valorizar minhas raízes, tenho orgulho de quem sou e da história que carrego.";
  document.title = `${integrante.nome} · Novembro Negro`;
} 
else if (integrante && integrante.nome === "João") {
  nomeElemento.textContent = integrante.nome;
  imagemElemento.src = `img/imgTURMA/${integrante.foto}`;
  imagemElemento.alt = `Foto de ${integrante.nome}`;
  bioElemento.textContent =
    "Eu sou João Arthur, tenho 18 anos, sou do curso de T.I e eu gosto bastante da área q eu escolhi estudar, gosto também de artes, jogos, rpg, histórias etc. Vivo tentando ser alguém melhor, tanto academicamente tanto socialmente.";
  document.title = `${integrante.nome} · Novembro Negro`;
} 
else if (integrante && integrante.nome === "Isabela") {
  nomeElemento.textContent = integrante.nome;
  imagemElemento.src = `img/imgTURMA/${integrante.foto}`;
  imagemElemento.alt = `Foto de ${integrante.nome}`;
  bioElemento.textContent =
    "Sou Isabela, tenho 18 anos e moro em Bom Jesus dos Pobres, em Saubara. Vinda de escola pública, superei a falta de acesso à tecnologia e o medo de não conseguir entrar no IFBA. A instituição transformou minha trajetória ao me oferecer estrutura, apoio de professores e colegas e novas oportunidades  abrindo portas para planos como a faculdade e me mostrando que eu só precisava de uma chance para construir meu futuro.";
  document.title = `${integrante.nome} · Novembro Negro`;
} 
else if (integrante && integrante.nome === "Maria Clara") {
  nomeElemento.textContent = integrante.nome;
  imagemElemento.src = `img/imgTURMA/${integrante.foto}`;
  imagemElemento.alt = `Foto de ${integrante.nome}`;
  bioElemento.textContent =
    "Meu nome é Maria Clara, sou estudante e atualmente participo de um projeto de pesquisa na área de Geografia, orientado pela professora Michelle. Tenho interesse tanto pelas Ciências Exatas quanto pelas Ciências Humanas, pois acredito que ambas oferecem diferentes formas de compreender o mundo e suas transformações. Para além da vida acadêmica e das experiências com pesquisa e extensão, também gosto de empreender, produzindo doces em casa. Essa atividade me permite explorar minha criatividade e desenvolver novas habilidades. Quando penso no futuro, me imagino formada em uma universidade, realizando meus objetivos e, principalmente, mantendo viva a curiosidade e a vontade de aprender. Acredito que a formação de uma pessoa não se encerra com um diploma, mas é construída diariamente por meio das experiências, descobertas e oportunidades de crescimento.";
  document.title = `${integrante.nome} · Novembro Negro`;
} 
else if (integrante && integrante.nome === "Edna") {
  nomeElemento.textContent = integrante.nome;
  imagemElemento.src = `img/imgTURMA/${integrante.foto}`;
  imagemElemento.alt = `Foto de ${integrante.nome}`;
  bioElemento.textContent =
    "Meu nome é Edna Dafine, mais conhecida como Edna,  tenho 19 anos, estudo, trabalho, estou no ifba desde 2023 e estou no 3° ano do curso de T.I, eu gosto muito de música, em todos os sentidos, mais aq no ifba eu gosto do horário do intervalo porque é a única hora em que fico com meus amigos, eu também gostava muito de fazer futsal aqui mais infelizmente não está  tendo mais treinos.";
  document.title = `${integrante.nome} · Novembro Negro`;
} 
else if (integrante && integrante.nome === "Bryan") {
  nomeElemento.textContent = integrante.nome;
  imagemElemento.src = `img/imgTURMA/${integrante.foto}`;
  imagemElemento.alt = `Foto de ${integrante.nome}`;
  bioElemento.textContent =
    "Sou Bryan, jovem negro, tenho 17 anos e moro em São Francisco do Conde. Estudo no Ifba desde 2024 e nele já participei de diversas modalidades competitivas representando o campus. Alem de ser atleta de alto rendimento de karatê e fazer parte da seleção bahiana representando o estado e o município em campeonatos regionais, estaduais e nacionais. ";
  document.title = `${integrante.nome} · Novembro Negro`;
} 
else if (integrante && integrante.nome === "Henzo") {
  nomeElemento.textContent = integrante.nome;
  imagemElemento.src = `img/imgTURMA/${integrante.foto}`;
  imagemElemento.alt = `Foto de ${integrante.nome}`;
  bioElemento.textContent =
    "Eu Henzo Matos, sempre questionei meu lugar no IFBA por o que eu poderia mudar enquanto estudante e ser mudado por estar nesta instituição e com o decorrer de meus anos aprendi sobre xadrez, melhorei enquanto minhas responsabilidades e aprendi ainda mais sobre a profissionalidade do mercado de trabalho enquanto estive no estágio. Definitivamente tive muito o que desfrutar, aprender e entender em meu período acadêmico e espero que possa desfrutar ainda mais.";
  document.title = `${integrante.nome} · Novembro Negro`;
} 
else if(integrante){
nomeElemento.textContent = integrante.nome;
  imagemElemento.src = `img/imgTURMA/${integrante.foto}`;
  imagemElemento.alt = `Foto de ${integrante.nome}`;
  bioElemento.textContent = "Mussum Ipsum, cacilds vidis litro abertis. Posuere libero varius. Nullam a nisl ut ante blandit hendrerit. Aenean sit amet nisi. Atirei o pau no gatis, per gatis num morreus. Copo furadis é disculpa de bebadis, arcu quam euismod magna. Si num tem leite então bota uma pinga aí cumpadi! Diuretics paradis num copo é motivis de denguis. Todo mundo vê os porris que eu tomo, mas ninguém vê os tombis que eu levo! Mais vale um bebadis conhecidiss, que um alcoolatra anonimis. Casamentiss faiz malandris se pirulitá. A ordem dos tratores não altera o pão duris. Nullam volutpat risus nec leo commodo, ut interdum diam laoreet. Sed non consequat odio. Per aumento de cachacis, eu reclamis. Nec orci ornare consequat. Praesent lacinia ultrices consectetur. Sed non ipsum felis.";
  document.title = `${integrante.nome} · Novembro Negro`;
}
else {
  nomeElemento.textContent = "Perfil não encontrado";
  figuraElemento.hidden = true;
  bioElemento.textContent =
    "Não encontramos esse perfil. Volte para a lista da turma e escolha um integrante.";
  document.title = "Perfil não encontrado · Novembro Negro";
}
