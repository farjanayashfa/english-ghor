//console.log("i am yashfa");
const lessoncall = ()=> {
    fetch("https://openapi.programming-hero.com/api/levels/all")
    .then(res=>res.json())
    .then((data)=>displaylesson(data.data));
}

const loadLevelWord=(id)=>{
//console.log(id);
const url = `https://openapi.programming-hero.com/api/level/${id}`;
fetch (url)
.then(res=>res.json())
.then(json=>displayLevelWord(json.data))

}

const displayLevelWord = (words)=>{
    const displaylevelWordContainer = document.getElementById("word-container");
    displaylevelWordContainer.innerHTML="";
    words.forEach(word => {
        console.log(word);
        const card =document.createElement("Div");
        card.innerHTML=`<div class="bg-white rounded-xl shadow-sm text-center py-10 px-5 space-y-4">
        <h2 class=" font-bold text-2xl">${word.word}</h2>
        <p class="font-semibold">Meaning / Pronounciation</p>
        <div class="text-2xl font-medium font-bangla">${word.meaning} / 
         ${word.pronounciation}</div>
          <div class="flex justify-between items-center"> 
          <button class="btn bg-[#1A91FF10] hover:bg-[#1A91FF80]">
          <i class="fa-solid fa-exclamation"></i>
          </button>
          <button class="btn bg-[#1A91FF10] hover:bg-[#1A91FF80]">
          <i class="fa-solid fa-volume-high"></i>
          </button>
          </div>
          </div> 
          `;
          displaylevelWordContainer.append(card);

    });
      

}

const displaylesson = (lessons)=>{
    const getcontainer = document.getElementById("Level-container");
    getcontainer.innerHTML="";
    for (let lesson of lessons) {
  const divcont = document.createElement("div");

  const button = document.createElement("button");
  button.className = "btn btn-outline btn-primary";
  button.innerHTML = `
  <img src="./assets/fa-book-open.png" class="w-4 h-4 inline" />
  <span>Lesson-${lesson.level_no}</span>
`;
  button.addEventListener("click", () =>
    loadLevelWord(lesson.level_no)
  );

  divcont.append(button);
  getcontainer.append(divcont);
}


}
lessoncall();
// //     <button onclick="loadLevelWord(${lesson.level_no})"class="btn btn-outline btn-primary">
    //   <img src="./assets/fa-book-open.png" />
    //   Lesson-${lesson.level_no}
    // </button>



    // for(let lesson of lessons){
    //     const divcont = document.createElement("Div")
    //     divcont.innerHTML=`
    //  const button = document.createElement("button");
    //  button.className = "btn btn-outline btn-primary";
    //  button.innerText = `Lesson-${lesson.level_no}`;
    // button.addEventListener("click",() =>loadLevelWord(lesson.level_no));
    //     `
    //     divcont.append(button);
    //     getcontainer.append(divcont);
    // }