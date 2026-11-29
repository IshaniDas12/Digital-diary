const moodSelector = document.getElementById("mood");
const moodMessage = document.getElementById("mood-message");
let entryTitle = document.querySelector("#entry-title");
let entryContent = document.querySelector("#entry-content");
let publishButton = document.querySelector("#publish-btn");
let entriesContainer = document.querySelector(".entries-container");


if (publishButton) {
    publishButton.addEventListener("click", publishEntry);
}
function publishEntry() {
    let title = entryTitle.value;
    let content = entryContent.value;

    if (title === "" || content === "") {
    return;
    } //this means that if our title and content input box is empty and still we click on publish, then NO new entry will be created.

    let today = new Date(); //new Date()-> gets the current date/time 
    let date = today.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric"
    });  //.LocaleDateString-> converts that date into a readable date string.
    // console.log(date);

    let newEntry = document.createElement("article"); //this isn't visible on the webpage yet, it is use to create html elements dynamically using js
    
    let heading = document.createElement("h3");
    heading.innerText = date + " — " + title + " ♡";

    let paragraph = document.createElement("p");
    paragraph.innerText = content;

    newEntry.appendChild(heading);
    newEntry.appendChild(paragraph); //appendChild() is used to append the h3 and p tag inside the article tag. OR Adds one DOM element inside another as a child.

    entriesContainer.appendChild(newEntry);

    entryTitle.value = ""; //this empities the input box after we click on "publish"
    entryContent.value = ""; //this empities the input box after we click on "publish"

    // console.log(title);
    // console.log(content);
}

// console.log(entryTitle);
// console.log(entryContent);
// console.log(publishButton);

// let littleTitle = document.querySelector("#little-title");
// let littleContent = document.querySelector("#little-content");
// let littleEnteriesGrid = documen.querySelector(".little-things-grid")


const moodMessages = {
    happy: "I hope you remember this feeling ♡",
    peaceful: "some days are meant to be slow ♡",
    sad: "it's okay to have softer days ♡",
    angry: "take a breath. you don't have to figure everything out right now ♡",
    anxious: "one thing at a time. you are allowed to slow down ♡",
    excited: "something good is in the air ✨",
    tired: "maybe today is a day to be gentle with yourself ♡",
    grateful: "there is something beautiful about noticing the little things ♡",
    confused: "you don't need to have everything figured out today ♡",
    neutral: "it's ok to go with the flow♡",
    loved: "hold onto this feeling for a little longer 🩷"
};

if (moodSelector && moodMessage) {

    moodSelector.addEventListener("change", function () {

        const selectedMood = moodSelector.value;

        console.log("Mood selected:", selectedMood);

        moodMessage.textContent = moodMessages[selectedMood];

    });

}