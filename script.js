$(function() {
  console.log("App started");

  checkAndUpdatePetInfoInHtml();

  $('.treat-button').click(clickedTreatButton);
  $('.play-button').click(clickedPlayButton);
  $('.exercise-button').click(clickedExerciseButton);
  $('.sleep-button').click(clickedSleepButton);

  // Show table of pet info at start
  console.table(pet_info);

  // Trigger 404 error
  trigger404Error();

  // Trigger performance violation
  triggerViolation();
});

var pet_info = {name:"Fluffy", weight:20, happiness:5, energy:3};

function clickedTreatButton() {
  console.group("Treat Button Clicked");

  console.log("Before:", pet_info);

  pet_info.happiness += 1;
  pet_info.weight += 1;

  console.warn("Weight increased!");

  showMessage("Yummy! I love my treats!");

  animateDog('treat-animation');

  checkAndUpdatePetInfoInHtml();

  console.log("After:", pet_info);
  console.groupEnd();
}

function clickedPlayButton() {
  console.group("Play Button Clicked");

  pet_info.happiness += 1;
  pet_info.weight -= 1;

  console.log("Playing with pet");

  showMessage("That was so fun!");

  animateDog('play-animation');

  checkAndUpdatePetInfoInHtml();

  console.groupEnd();
}

function clickedExerciseButton() {
  console.group("Exercise Button Clicked");

  pet_info.happiness -= 1;
  pet_info.weight -= 1;

  console.warn("Pet might get too tired!");

  showMessage("Phew! I'm tired now!");

  animateDog('exercise-animation');

  checkAndUpdatePetInfoInHtml();

  console.groupEnd();
}

function clickedSleepButton() {
  console.group("Sleep Button Clicked");

  pet_info.happiness += 2;
  pet_info.energy += 1;

  console.log("Pet is sleeping");

  showMessage("ZzzZ!");

  animateDog('sleep-animation');

  checkAndUpdatePetInfoInHtml();

  console.groupEnd();
}

function animateDog(animationClass) {
  const dog = document.querySelector('.pet-image');

  dog.classList.remove('play-animation','treat-animation','exercise-animation','sleep-animation');
  void dog.offsetWidth;
  dog.classList.add(animationClass);
}

function checkAndUpdatePetInfoInHtml() {
  checkWeightAndHappinessBeforeUpdating();
  updatePetInfoInHtml();
}

function checkWeightAndHappinessBeforeUpdating() {
  if (pet_info.weight < 0) {
    console.error("Weight went below 0!");
    pet_info.weight = 0;
  }

  if (pet_info.happiness < 0) {
    console.error("Happiness went below 0!");
    pet_info.happiness = 0;
  }
}

function updatePetInfoInHtml() {
  $('.name').text(pet_info.name);
  $('.weight').text(pet_info.weight);
  $('.happiness').text(pet_info.happiness);
  $('.energy').text(pet_info.energy);
}

function showMessage(text) {
  console.log("%cMESSAGE: " + text, "color: green; font-weight: bold;");

  $('.message')
    .text(text)
    .hide()
    .fadeIn(200)
    .delay(1000)
    .fadeOut(500);
}

/* ----------- ERROR DEMOS ----------- */

// 404 Error
function trigger404Error() {
  fetch("nonexistent-file.json")
    .then(res => console.log(res))
    .catch(err => console.error("404 Error triggered:", err));
}

// TypeError
function triggerTypeError() {
  try {
    let x = null;
    x.test(); // will crash
  } catch (e) {
    console.error("TypeError triggered:", e);
  }
}

// Performance Violation
function triggerViolation() {
  console.time("Heavy Loop");

  for (let i = 0; i < 1000000000; i++) {}

  console.timeEnd("Heavy Loop");
}