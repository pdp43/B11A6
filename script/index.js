const showLoader = () => {
  document.getElementById("loader").classList.remove("hidden");
  document.getElementById("word-container").classList.add("hidden");
};
const hideLoader = () => {
  document.getElementById("loader").classList.add("hidden");
  document.getElementById("word-container").classList.remove("hidden");
};

function removeActiveClass() {
    const activeButtons = document.getElementsByClassName("active");
    for (let btn of activeButtons) {
        btn.classList.remove("active");
    }
}
document.querySelectorAll('#navLink').forEach((navBtn) => {
    navBtn.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        window.scrollTo({
          top: target.offsetTop - 50, 
          behavior: "smooth",
        });
      }
    });
  });

  function reloadPage() {
    location.reload();
  }

// --------------------------------- handle login form     -----------------------------------------------

document.getElementById("loginButton").addEventListener("click", function() {
    let inputName = document.getElementById("nameInput");
    let passworInput = document.getElementById("passworInput");
    if(passworInput.value=="" && inputName.value==""){
        alert("Enter your name and password");
    }
    else if(inputName.value==""){
        alert("Enter your name");
    }
    else if(passworInput.value==""){
        alert("Enter your Password");
    }
    else if(passworInput.value!=="123456"){
        alert("Enter right Password");
    }
    else{
        alert("welcome to English Janala")
        document.getElementById("banner").classList.add("hidden");
        document.getElementById("navHid").classList.remove("hidden");
        document.getElementById("learnHid").classList.remove("hidden");
        document.getElementById("word-container").classList.remove("hidden");
        document.getElementById("faq").classList.remove("hidden");
    }
    passworInput.value="";
    inputName.value="";
});

// ------------------------------------ done login form     -------------------------------------------------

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
     showLoader();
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
        hideLoader();
        return;
    }

    Words.forEach((Word) => {
        //console.log(Word);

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
                            <h1 class="font-bold text-xl poppins">"${(Word.meaning==null)? "অর্থ নেই" : Word.meaning} / ${Word.pronunciation}"</h1>
                            <div class="flex justify-between mt-8">
                                <div>
                                    <button onclick=loadWardDetails('${Word.id}') class="btn btn-sm">
                                    <i class="fa-solid fa-circle-info"></i></button>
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
     hideLoader();
};

const loadWardDetails = (wordId) => {
    //console.log(wordId);
    const url = `https://openapi.programming-hero.com/api/word/${wordId}`;
    fetch(url)
      .then((res) => res.json())
      .then((data) => displayWordtails(data.data));
  };
  const displayWordtails = (wordDetails) => {
    console.log(wordDetails);
    // if(wordDetails.meaning===null){
    //   console.log("null is here");
    // }
    document.getElementById("word_details").showModal();
    const detailsContainer = document.getElementById("modal-container");
  
    detailsContainer.innerHTML = `
     <div class="border border-gray-400 p-4 rounded-lg">
                <h1 class="poppins font-semibold text-4xl my-4">${wordDetails.word} (<i class="fa-solid fa-microphone-lines"></i>:${wordDetails.pronunciation})</h1>
                <h1 class="font-semibold text-2xl">Meaning</h1>
                <h1 class="font-medium text-2xl mt-2 mb-4">${(wordDetails.meaning==null)? "অর্থ নেই" : wordDetails.meaning}</h1>
                <h1 class="font-semibold text-2xl">Example</h1>
                <h1 class="font-medium text-xl mt-2 mb-4">${wordDetails.sentence}</h1>
                <h1 class="font-semibold text-2xl my-2">সমার্থক শব্দ গুলো</h1>
                
                <div id="synoname" class="synonameButton"></div>
            </div>
    `;
    const synonameButton = document.getElementById("synoname");

    for(const syn of wordDetails.synonyms){
      const btn = document.createElement("button");
      btn.innerHTML=`${syn}`;
      btn.classList.add("btn");
      btn.classList.add("mr-2");
      btn.classList.add("bg-blue-100");
      synonameButton.append(btn)
    }
  };




loadCategories();