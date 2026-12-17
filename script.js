// 2026.12.17 //
function recommendScent(){
    const scents = ["달빛걷기", "새벽의숨길", "밤의여윤"];

const randomindex = Math.floor(Math.random() * scents.length);

const  picked = scents[randomindex];

const result = document.getElementById("scent-result");
result.textContent = `오늘의 추천 향은 '${picked}'입니다.`;
}

function findMyScent() {
    const mood = document.getElementById("mood-input").value;
    const result = document.getElementById("mood-result");

    if (mood === "밤") {
        result.textContent = "밤에 어울리는 향은 '달빛걷기'입니다.";
    } else if 
       (mood === "아침") {
        result.textContent = "아침에 어울리는 향은 '새벽의숨길'입니다.";
    } else {
        result.textContent = "죄송합니다. '밤' 또는 '아침'만 입력해주세요.";
    }
}
