// synonym
const createElements = (arr) => {
  const htmlElements = arr.map((el) => `<span class="btn">${el}</span>`);
  return htmlElements.join(" ");
};


// Home page - Lesson name load
// data load
const loadLesson = () => {
    fetch("https://openapi.programming-hero.com/api/levels/all") // promise of response
        .then((res) => res.json()) // promise of json data
        .then((json) => displayLesson(json.data));
};
// jake click korbo take focus e rakhar jonno , age jodi kono btn e click hoye thake tahole Oi btn ta theke active class t remove kore dibo

const removeActive = () => {
    const lessonBtn = document.querySelectorAll('.lesson-btn')
    lessonBtn.forEach((btn) => btn.classList.remove("active"))


}


// function for loading word
const loadLevelWord = (id) => {
    const url = `https://openapi.programming-hero.com/api/level/${id}`
    // console.log(url)
    fetch(url)
        .then((res) => res.json())
        .then((data) => {

            // jake click korbo take focus e rakhar jonno , age jodi kono btn e click hoye thake tahole Oi btn ta theke active class t remove kore dibo

            removeActive()
            const clickedBtn = document.getElementById(`lesson-btn-${id}`)
            // jei lesson e click kora hbe seita focus e thakbe: css e style add kora lagbe
            clickedBtn.classList.add("active");

            displayLevelWord(data.data)
        })
}

// display word details functionality




// loaded the data from api , now we will show this in ui
// in this function we will receive an array of object : words
const displayLevelWord = (words) => {
    const wordContainer = document.getElementById("word-container");
    wordContainer.innerHTML = "";

    // functionality , if there is no word to show
    if (words.length == 0) {
        wordContainer.innerHTML = `
        <div class="text-center col-span-full rounded-xl py-10 space-y-6 bangla">
        <img src="./assets/alert-error.png" class="mx-auto">
        <p class="text-xl font-medium text-gray-400">এই lesson এ এখনো কোন Vocabulary Add করা হয়নি</p>
        <h2 class="font-bold text-4xl ">পরবর্তী Lesson এ যান।</h2>
        </div>`
        return;
    }


    // word display functionality
    words.forEach(word => {
        // console.log(word)
        const card = document.createElement("div");
        card.innerHTML = `
          <div class="bg-white rounded-xl shadow-sm text-center py-10 px-5 space-y-4 h-full">
            <h2 class="font-bold text-2xl">${word.word ? word.word : "শব্দ পাওয়া যায়নি"
            }</h2>
            <p class="font-semibold text-xl">Meaning / Pronunciation</p>
            <h2 class="bangla text-3xl font-medium">"${word.meaning ? word.meaning : "অর্থ পাওয়া যায়নি"} / ${word.pronunciation ? word.pronunciation : "অনুবাদ পাওয়া যায়নি"}"</h2>
            <div class="flex justify-between items-center mb-3.5">
               <button onclick="loadWordDetail(${word.id})" 
               class="btn bg-[#1a91ff20] hover:bg-[#1a91ff80]"><i class="fa-solid fa-circle-info"></i></button>
               <button class="btn bg-[#1a91ff20] hover:bg-[#1a91ff80]"><i class="fa-solid fa-volume-high"></i></button>

            </div>

        </div>
        `
        wordContainer.append(card);
    });
}

// loading word detail functionality

const loadWordDetail = async (id) => {
  const url = `https://openapi.programming-hero.com/api/word/${id}`;
  const res = await fetch(url);
  const details = await res.json();
  displayWordDetails(details.data);
};

const displayWordDetails = (word) => {
  console.log(word);
  const detailsBox = document.getElementById("details-container");
  detailsBox.innerHTML = `
    <div class="">
            <h2 class="text-2xl font-bold">
              ${word.word} (<i class="fa-solid fa-microphone-lines"></i> :${
word.pronunciation
  })
            </h2>
          </div>
          <div class="">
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



// lesson name load
const displayLesson = (lessons) => {
    const levelContainer = document.getElementById("level-container");
    levelContainer.innerHTML = "";
    for (let lesson of lessons) {
        const btnDiv = document.createElement("div");
        btnDiv.innerHTML = `
                 <button id="lesson-btn-${lesson.level_no}"
                 onclick="loadLevelWord(${lesson.level_no})"
                 class="btn btn-outline btn-primary lesson-btn">
                 <i class="fa-solid fa-book-open"></i> Lesson - ${lesson.level_no}
                 </button>
    `;
        levelContainer.append(btnDiv);
    }
};

loadLesson()
// ${}

