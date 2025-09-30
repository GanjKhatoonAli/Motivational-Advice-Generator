function getAdvice() {
  fetch("https://api.adviceslip.com/advice")
    .then(res => res.json())
    .then(data => {
        let ganj = data.slip.advice;
        document.getElementById("advice").textContent = ganj;
        });
}