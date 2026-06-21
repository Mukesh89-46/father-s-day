function flipCard(card){
    card.classList.toggle("active");
}

function celebrate(){

    for(let i = 0; i < 100; i++){

        let star = document.createElement("div");

        star.innerHTML = "✨";
        star.classList.add("star");

        star.style.position = "fixed";
        star.style.left = Math.random() * 100 + "vw";
        star.style.top = Math.random() * 100 + "vh";
        star.style.fontSize = "30px";

        document.body.appendChild(star);

        setTimeout(() => {
            star.remove();
        }, 3000);
    }

    alert("🎉 Happy Father's Day Dad! 💙\nThank you for everything.\nLove You Dad ❤️");
}