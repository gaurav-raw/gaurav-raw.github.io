const stars = document.getElementById("stars");
function generateStars() {
    let output = "";

    for (let i = 0; i < 5; i++) {
        let line = "";
        for (let j = 0; j < 280; j++) {
            line += Math.random() < 0.04
                ? ["*", "+", "·"][Math.floor(Math.random() * 3)]
                : " ";
        }
        output += line + "\n";
    }

    stars.textContent = output;
}

generateStars();
setInterval(generateStars, 2000);