let light = document.querySelector(".light");
let toggleButton = document.querySelector(".toggle");

toggleButton.addEventListener("click", lightSwitch);

function lightSwitch(e) {
  if (toggleButton.textContent.includes("On")) {
    light.src="assets/Light_On_Image.jpg"
    toggleButton.textContent="Turn Off"
  }
  else{
    light.src="assets/Light_Off_Image.png"
    toggleButton.textContent="Turn On"
  }
}
