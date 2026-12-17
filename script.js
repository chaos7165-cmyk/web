function recommendScent(){
    const scents = ["달빛걷기", "새벽의숨길", "밤의여윤"];

const randomindex = Math.floor(Math.random() * scents.length);

const  picked = scents[randomindex];

const result = document.getElementById("scent-result");
result.textContent = `오늘의 추천 향은 '${picked}'입니다.`;
}

