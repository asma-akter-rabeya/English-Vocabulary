// Home page - Lesson name load
// data load
const loadLesson = () => {
    fetch("https://openapi.programming-hero.com/api/levels/all") // promise of response
        .then((res) => res.json()) // promise of json data
        .then((json) => displayLesson(json.data));
};
// function for loading word
const loadLevelWord = (id) => {
    const url = `https://openapi.programming-hero.com/api/level/${id}`
    // console.log(url)
    fetch(url)
    .then((res) => res.json())
    .then((data) => displayLevelWord(data.data))
}

// loaded the data from api , now we will show this in ui
// in this function we will receive an array of object : words
const displayLevelWord = (words) => {
    const wordContainer = document.getElementById("word-container");
    wordContainer.innerHTML = "";
    words.forEach(word => {
        // console.log(word)
        const card = document.createElement("div");
        card.innerHTML = `
          <div class="bg-white rounded-xl shadow-sm text-center py-10 px-5 space-y-4 h-full">
            <h2 class="font-bold text-2xl">${word.word}</h2>
            <p class="font-semibold text-xl">Meaning / Pronunciation</p>
            <h2 class="bangla text-3xl font-medium">"${word.meaning} / ${word.pronunciation}"</h2>
            <div class="flex justify-between items-center mb-3.5">
               <button class="btn bg-[#1a91ff20] hover:bg-[#1a91ff80]"><i class="fa-solid fa-circle-info"></i></button>
               <button class="btn bg-[#1a91ff20] hover:bg-[#1a91ff80]"><i class="fa-solid fa-volume-high"></i></button>

            </div>

        </div>
        `
        wordContainer.append(card);
    });
}

// lesson name load
const displayLesson = (lessons) => {
    const levelContainer = document.getElementById("level-container");
    levelContainer.innerHTML = "";
    for (let lesson of lessons) {
        const btnDiv = document.createElement("div");
        btnDiv.innerHTML = `
                 <button onclick="loadLevelWord(${lesson.level_no})"
                 class="btn btn-outline btn-primary lesson-btn">
                 <i class="fa-solid fa-book-open"></i> Lesson - ${lesson.level_no}
                 </button>
    `;
        levelContainer.append(btnDiv);
    }
};

loadLesson()
// ${}

