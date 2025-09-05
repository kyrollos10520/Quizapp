import { quizData } from './main.js';

const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const AgainBtn = document.getElementById('Again');
const option1 = document.getElementById('op1');
const option2 = document.getElementById('op2');
const option3 = document.getElementById('op3');

const questionEl = document.getElementById('question');
const optionsEl = document.getElementById('options');

let curQuestion = 0;
let correctAswer = 0;
nextBtn.addEventListener('click',nextQustion );


function nextQustion() {
    curQuestion++;
    if (curQuestion > 0) {
        prevBtn.style.display = 'block';
	}
	if (curQuestion != quizData.length) {
		questionEl.innerHTML = `${quizData[curQuestion].question}`;
        option1.innerHTML = `${quizData[curQuestion].options[0]}`;
        option2.innerHTML = `${quizData[curQuestion].options[1]}`;
        option3.innerHTML = `${quizData[curQuestion].options[2]}`;
		
	} else {
		questionEl.innerHTML = `🎉 the score is ${correctAswer} out of ${quizData.length}`;
        AgainBtn.style.display = "block";
        optionsEl.style.display = 'none';
		questionEl.style.fontSize = '32px';
		prevBtn.style.display = 'none';
	}
	nextBtn.style.display = 'none';
    option1.style.border = "none";
    option2.style.border = "none";
    option3.style.border = "none";
    option1.style.pointerEvents= 'fill';
    option2.style.pointerEvents= 'fill';
    option3.style.pointerEvents= 'fill';
}


prevBtn.addEventListener('click', function () {
    curQuestion--;
    if (curQuestion == 0) {
        prevBtn.style.display = 'none';
	}
    if (curQuestion > -1) {
		questionEl.innerHTML = `${quizData[curQuestion].question}`;
		option1.innerHTML = `${quizData[curQuestion].options[0]}`;
        option2.innerHTML = `${quizData[curQuestion].options[1]}`;
        option3.innerHTML = `${quizData[curQuestion].options[2]}`;
	} else {
		prevBtn.style.display = 'none';
	}
    option1.style.border = "none";
    option2.style.border = "none";
    option3.style.border = "none";
    option1.style.pointerEvents= 'fill';
    option2.style.pointerEvents= 'fill';
    option3.style.pointerEvents= 'fill';
});

option1.addEventListener('click',function () {
	nextBtn.style.display = 'block';
	prevBtn.style.display = 'none';

	if(option1.value == quizData[curQuestion].answer){
        option1.style.border = "2px solid green";
        correctAswer++;
    }else{
        option1.style.border = "2px solid red";
        if(option2.value == quizData[curQuestion].answer){
        option2.style.border = "2px solid green";
       }else{
        option3.style.border = "2px solid green";
       }
    }
    option1.style.pointerEvents= 'none';
    option2.style.pointerEvents= 'none';
    option3.style.pointerEvents= 'none';
});
option2.addEventListener('click',function () {
	nextBtn.style.display = 'block';
	prevBtn.style.display = 'none';

	if(option2.value == quizData[curQuestion].answer){
        option2.style.border = "2px solid green";
       
        correctAswer++;
    }else{
        option2.style.border = "2px solid red";
       if(option1.value == quizData[curQuestion].answer){
        option1.style.border = "2px solid green";
       }else{
        option3.style.border = "2px solid green";
       }
    } 
    option1.style.pointerEvents= 'none';
    option2.style.pointerEvents= 'none';
    option3.style.pointerEvents= 'none';
});
option3.addEventListener('click',function () {
	nextBtn.style.display = 'block';
	prevBtn.style.display = 'none';
	if(option3.value == quizData[curQuestion].answer){
        option3.style.border = "2px solid green";
        
        correctAswer++;
    }else{
        option3.style.border = "2px solid red";
        if(option1.value == quizData[curQuestion].answer){
        option1.style.border = "2px solid green";
       }else{
        option2.style.border = "2px solid green";
       }
    }
    option1.style.pointerEvents= 'none';
    option2.style.pointerEvents= 'none';
    option3.style.pointerEvents= 'none';
});
AgainBtn.addEventListener('click',()=>{
    curQuestion =-1;
    correctAswer=0;
    nextQustion();
    AgainBtn.style.display ='none';
     optionsEl.style.display = 'block';
})


