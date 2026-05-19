function mostrarEntrevista(id){
${pergunta.opcoes[2]}
</button>

</div>

`;

}

function responder(opcao){

if(opcao === perguntas[perguntaAtual].correta){

pontuacao++;

}

perguntaAtual++;

if(perguntaAtual < perguntas.length){

mostrarPergunta();

}else{

mostrarResultado();

}

}

function mostrarResultado(){

const container = document.getElementById("quiz-container");

container.innerHTML = `

<div class="quiz-box">

<h2>
Você acertou ${pontuacao} de ${perguntas.length} perguntas.
</h2>

<p>
Parabéns por testar seus conhecimentos sobre sustentabilidade.
</p>

<button onclick="reiniciarQuiz()">
Jogar Novamente
</button>

</div>

`;

}

function reiniciarQuiz(){

perguntaAtual = 0;
pontuacao = 0;

mostrarPergunta();

}

mostrarPergunta();
