
const scores = {
    'home-score': 0,
    'away-score': 0
}

function add(target, increment) {
    const scoreEl = target.closest(".score-card").querySelector(".score-number");
    const scoreElId = scoreEl.id;
    scores[scoreElId] += increment;
    scoreEl.textContent = scores[scoreElId];
}


