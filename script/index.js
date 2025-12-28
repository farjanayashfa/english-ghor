//console.log("i am yashfa");
const lessoncall = ()=> {
    fetch("https://openapi.programming-hero.com/api/levels/all")
    .then(res=>res.json())
    .then((data)=>displaylesson(data.data));
}
const displaylesson = (lessons)=>{
    const getcontainer = document.getElementById("Level-container");
    getcontainer.innerHTML="";
    for(let lesson of lessons){
        const divcont = document.createElement("Div")
        divcont.innerHTML=`
        <button class="btn btn-outline btn-primary text-[#422AD5]">
      <img src="./assets/fa-book-open.png" />
      Lesson-${lesson.level_no}
    </button>
        `
        getcontainer.append(divcont)
    }

}
lessoncall();