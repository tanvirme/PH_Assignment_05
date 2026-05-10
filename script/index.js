const loadData = () => {
    fetch("https://phi-lab-server.vercel.app/api/v1/lab/issues")
    .then((res)=>res.json())
    .then((json)=>displayIssues(json.data))
    
};
const displayIssues=(issues)=>{
    const issueContainer = document.getElementById("card-container");
    issueContainer.innerHTML="";

    /** 
      
      "status": "open",
      "labels": [
        "bug",
        "help wanted"
      ],
      
      "author": "john_doe",
      "assignee": "jane_smith",
      "createdAt": "2024-01-15T10:30:00Z",
      "updatedAt": "2024-01-15T10:30:00Z" */

    for(let issue of issues){
        const cardDiv = document.createElement("div");
        cardDiv.innerHTML =`
        <div class="card shadow-md rounded-md p-4 space-y-2 border border-gray-300 border-t-4">
                <div class="flex justify-between">
                    <img class="h-10 w-10" src="./B13-A5-Github-Issue-Tracker/assets/Open-Status.png" alt="">
                    <button class="btn btn-outline btn-error rounded-4xl">${issue.priority}</button>
                </div>

                <div>
                    <h2 class="font-bold">${issue.title}</h2>
                    <p class="text-[#64748B]">${issue.description}</p>
                </div>

                <div>
                    <button class="btn btn-outline btn-error rounded-4xl">Error</button>
                    <button class="btn btn-outline btn-warning rounded-4xl">Warning</button>
                </div>
                <hr class="flex-grow border-gray-300"> 
                <div>
                    <p class="text-[#64748B]">${issue.author}</p>
                    <p class="text-[#64748B]">${issue.createdAt}</p>
                </div>

            </div>
        `
        issueContainer.append(cardDiv);
    }
};

loadData();


/*
const displayLesson = (lessons) => {
    //1. get the container & empty
    const levelContainer = document.getElementById("level-container");
    levelContainer.innerHTML = "";

    //2. get into every lessons
    for (let lesson of lessons) {

        //3. create element
        const btnDiv = document.createElement("div");
        btnDiv.innerHTML = `<button id="lesson-btn-${lesson.level_no}" onclick="loadLevelWord(${lesson.level_no})" class="btn btn-outline btn-primary lesson-btn"><i class="fa-solid fa-book-open"></i> Lesson - ${lesson.level_no}</button>
        `;
        //4. apend into container
        levelContainer.append(btnDiv);
    }

};

const createElements = (arr) =>{
    const htmlElements = arr.map((el)=>`<span class="btn">${el}</span>`);
    return htmlElements.join(" ");
};

const manageSpinner = (status) =>{
    if(status==true){
        document.getElementById("spinner").classList.remove("hidden");
        document.getElementById("word-container").classList.add("hidden");
    }else{
        document.getElementById("word-container").classList.remove("hidden");
        document.getElementById("spinner").classList.add("hidden");
    }
};

const loadLessons = () => {
    fetch("https://openapi.programming-hero.com/api/levels/all")
        .then((res) => res.json())
        .then((json) => displayLesson(json.data));
};

const removeActive = () => {
    const lessonButtons = document.querySelectorAll(".lesson-btn");
    lessonButtons.forEach((btn) => btn.classList.remove("active"));
};

const loadLevelWord = (id) => {
    manageSpinner(true);
    const url = `https://openapi.programming-hero.com/api/level/${id}`
    fetch(url)
        .then((res) => res.json())
        .then((data) => {
            removeActive(); //remove all active class
            const clickBtn = document.getElementById(`lesson-btn-${id}`);
            clickBtn.classList.add("active"); //add active class
            displayLevelWord(data.data)
        });
};

const loadWordDetail = async (id) => {
    const url = `https://openapi.programming-hero.com/api/word/${id}`;
    const res = await fetch(url);
    const details = await res.json();
    displayWordDetails(details.data)
};

const displayWordDetails = (word) => {
    const detailsBox = document.getElementById("details-container");
    detailsBox.innerHTML = `
     <div class="">
                <h2 class="text-2xl font-bold">${word.word} (<i class="fa-solid fa-microphone-lines"></i> : ${word.pronunciation})</h2>
                </div>
                <div> 
                    <h2 class="font-bold">Meaning</h2>
                    <p>${word.meaning}</p>
                </div>
                <div class="">
                    <h2 class="font-bold">Example</h2>
                    <p>${word.sentence}</p>
                </div>
                <div class="">
                    <h2 class="font-bold">Synonym</h2>
                    <div class="">${createElements(word.synonyms)}</div>
                </div>
    `;
    document.getElementById("word_modal").showModal();
};

const displayLevelWord = (words) => {
    const wordContainer = document.getElementById("word-container");
    wordContainer.innerHTML = "";

    if (words.length == 0) {
        wordContainer.innerHTML = `
    <div class="text-center col-span-full py-10 space-y-6 font-bangla">            
            <img class="mx-auto" src="./english-janala-resources/assets/alert-error.png" alt="">  
            <p class="text-4xl font-medium text-gray-400">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
            <h2 class="font-bold text-4xl">নেক্সট Lesson এ যান</h2>
        </div>
    `
    manageSpinner(false);
    return;
    }

    words.forEach((word) => {
        const card = document.createElement("div");
        card.innerHTML = `
        <div class="bg-white rounded-xl shadow-sm text-center py-10 px-5 space-y-4">
            <h2 class="font-bold text-2xl">${word.word ? word.word : "শব্দ পাওয়া যায়নি"}</h2>
            <p class="font-semibold">Meaning /Pronounciation</p>
            <div class="text-2xl font-medium font-bangla">"${word.meaning ? word.meaning : "অর্থ পাওয়া যায়নি"} / ${word.pronunciation ? word.pronunciation : "pronunciation পাওয়া যায়নি"}"</div>
            <div class="flex justify-between items-center">
                <button onclick="loadWordDetail(${word.id})" class="btn bg-[#1A91FF10] hover:bg-[1A91FF80]"><i class="fa-solid fa-circle-info"></i></button>
                <button onclick="pronounceWord('${word.word}')" class="btn bg-[#1A91FF10] hover:bg-[1A91FF80]"><i class="fa-solid fa-volume-high"></i></button>
            </div>
        </div>
        `;
        wordContainer.append(card);
    });
    manageSpinner(false);
};



*/