function removeActiveClass() {
    const activeButtons = document.getElementsByClassName("active");
    for (let btn of activeButtons) {
      btn.classList.remove("active");
    }
  }


function loadCategories() {
    fetch("https://openapi.programming-hero.com/api/levels/all")
        .then((res) => res.json())
        .then((data) => displayCategories(data.data));
}
function displayCategories(categories) {
    const categoryContainer = document.getElementById("lessonId");
    for (let cat of categories) {
        const categoryDiv = document.createElement("div");
        categoryDiv.innerHTML = `
      <button id="btn-${cat.level_no}"  onclick="loadCategoryLesson(${cat.level_no})" class="btn poppins border border-blue-600 text-blue-600  hover:bg-blue-800 hover:text-white"><i
                class="fa-solid fa-book-open"></i> Learn-${cat.level_no}</button>
      `;

        // Append the Element
        categoryContainer.append(categoryDiv);
    }
}
const loadCategoryLesson = (id) => {
    // showLoader();
    const url = `https://openapi.programming-hero.com/api/level/${id}`;
    //console.log(url);

    fetch(url)
        .then((res) => res.json())
        .then((data) => {
             removeActiveClass();
            //no active class
            // console.log(data.data)
             const clickedButton = document.getElementById(`btn-${id}`);
             clickedButton.classList.add("active");

            displayWords(data.data);
        });
};
const displayWords = (Words) => {
    const wordContainer = document.getElementById("word-container");

    wordContainer.innerHTML = "";

    if (Words.length == 0) {
        wordContainer.classList.remove("grid");
        wordContainer.classList.remove("grid-cols-3");
        wordContainer.classList.remove("gap-4");
        wordContainer.classList.add("py-10");
        wordContainer.innerHTML = `
      <div class="bg-gray-100 text-center py-10 w-11/12 mx-auto rounded-lg">
      <div class="flex justify-center"><img src="assets/alert-error.png" alt=""></div>
                <h1 class="text-[#79716B] poppins">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।
                </h1>
                <h1 class="font-medium text-3xl mt-2">নেক্সট Lesson এ যান</h1>
            </div>
      `;
        //hideLoader();
        return;
    }

    Words.forEach((Word) => {
        console.log(Word);

        wordContainer.classList.add("grid");
        wordContainer.classList.add("grid-cols-3");
        wordContainer.classList.add("gap-4");
        wordContainer.classList.remove("py-10");

        const WordCard = document.createElement("div");

        WordCard.innerHTML = `
                    <div class="border border-none rounded-lg bg-white py-10 px-6">
                        <div class="text-center">
                            <h1 class="font-bold text-3xl poppins">${Word.word}</h1>
                            <h1 class="my-4 font-medium text-lg poppins">Meaning /Pronounciation</h1>
                            <h1 class="font-bold text-xl poppins">"${Word.meaning} / ${Word.pronunciation}"</h1>
                            <div class="flex justify-between mt-8">
                                <div>
                                    <button class="btn btn-sm"><i class="fa-solid fa-circle-info"></i></button>
                                </div>
                                <div>
                                    <button class="btn btn-sm"><i class="fa-solid fa-volume-high"></i></button>
                                </div>
                            </div>
                        </div>
                    </div>
      `;
        //append
        wordContainer.append(WordCard);
    });
    // hideLoader();
};




loadCategories();