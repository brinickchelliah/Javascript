const questions = [
    {
        question:"What is the Capital of India?",
        options:["Mumbai","Delhi", "Trichy"]
    },
    {
        question:"What is 108/12?",
        options:[8,9,7]
    },
    {
        question:"What is the formula for a rectangle?",
        options:['l*b',"l*b*h","a*a"]
    },
]

let current = 0;

function loadQuestion(){
    let q = questions[current];

    document.getElementById("qNo").innerHTML = "Question" + (current+1);
    document.getElementById("question").innerHTML = q.question;

    let htmloptions = "";
    for(let i=0;i<q.options.length;i++) {
        htmloptions += `<input type="radio" name="q"> ${q.options[i]} <br>`;
    }

    document.getElementById("options").innerHTML = htmloptions;    
};

function Nextpage() {
  if (current < questions.length - 1) {
    current++;
    loadQuestion();
  } else {
    alert("Quiz Finished");
  }
};

loadQuestion();


