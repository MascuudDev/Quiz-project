const Questions = [
    {
        question: "Waa kee meeraha ugu weyn nidaamka qorraxda?",
        answers: [
            { Text: "Earth", correct: false },
            { Text: "Mars", correct: false },
            { Text: "Jupiter", correct: true },
            { Text: "Venus", correct: false },
        ]
    },

    {
        question: "Waa imisa tirada qaaradaha dunida?",
        answers: [
            { Text: "5", correct: false },
            { Text: "6", correct: false },
            { Text: "7", correct: true },
            { Text: "8", correct: false },
        ]
    },

    {
        question: "Waa maxay caasimadda dalka Japan?",
        answers: [
            { Text: "Seoul", correct: false },
            { Text: "Beijing", correct: false },
            { Text: "Tokyo", correct: true },
            { Text: "Bangkok", correct: false },
        ]
    },

    {
        question: "Waa kee xayawaanka ugu weyn dunida?",
        answers: [
            { Text: "Maroodi", correct: false },
            { Text: "Libaax", correct: false },
            { Text: "Nibiri Buluug ah", correct: true },
            { Text: "Geri", correct: false },
        ]
    },
    {
        question: "codekaan waxaa qoray?",
        answers: [
            {Text: " endg:Abdirahman", correct: false},
            {Text: "endg:yahye", correct: false},
            {Text: "endg:mohamed", correct: false},
            {Text: "endg:mascuud", correct: true},
        ]
    }
];

const questionElement =document.querySelector("#question");
const Answerbtn =document.querySelector("#answerbtn");
const Nextbtn =document.querySelector("#next-btn");

let CUrrentquestionIndex =0;

let score =0;

function starQuiz(){
    CUrrentquestionIndex =0
    score =0;
    Nextbtn.innerHTML ="Next";
    ShowQuestions()

}

function ShowQuestions(){
    resetState();
    let currentQuestion =Questions[CUrrentquestionIndex];
    let questionNum =CUrrentquestionIndex +1;
    questionElement.innerHTML = questionNum +" ." +currentQuestion.question
    
    currentQuestion.answers.forEach(answer =>{

        const button =document.createElement("button");
        button.innerHTML = answer.Text;
        button.classList.add("btn");
        Answerbtn.appendChild(button);

        if(answer.correct){
            button.dataset.correct = answer.correct;
        }
        button.addEventListener('click' ,selectAnswer);
    });
}

function resetState(){
    Nextbtn.style.display ="none";
    while(Answerbtn.firstChild){
        Answerbtn.removeChild(Answerbtn.firstChild);
    }

}


function selectAnswer(e){
    const selectedButton = e.target;
    const isCorrect = selectedButton.dataset.correct === "true";
    if(isCorrect){
        selectedButton.classList.add("correct");
        score++;
        
       
    }else{
        selectedButton.classList.add("incorrect");
    }

    Array.from(Answerbtn.children).forEach(button =>{
        if(button.dataset.correct === "true"){
            button.classList.add("correct");
        }

        button.disabled = true;
    });


    Nextbtn.style.display = "block";
}

function ShowScore(){
    resetState();
    questionElement.innerHTML = `you scored ${score} out of ${Questions.length}!`;
    Nextbtn.innerHTML = "play again";
    Nextbtn.style.display = "block";

}

function handleNextButton(){
    CUrrentquestionIndex++;
    if(CUrrentquestionIndex < Questions.length){
        ShowQuestions();
    }else{
        ShowScore();
    }


}

Nextbtn.addEventListener("click", () => {

    if (CUrrentquestionIndex < Questions.length) {
        handleNextButton();

    } else {
        starQuiz();
    }

});
starQuiz();




