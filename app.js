let league = JSON.parse(localStorage.getItem("league")) || {
    "Manchester City": { G: 0, W: 0, D: 0, L: 0, GF: 0, GA: 0 },
    "Real Madrid": { G: 0, W: 0, D: 0, L: 0, GF: 0, GA: 0 },
    "Bayern Munich": { G: 0, W: 0, D: 0, L: 0, GF: 0, GA: 0 }
};

let cards = JSON.parse(localStorage.getItem("cards")) || {};

document.getElementById("matchForm") ? .addEventListener("submit", e => {
    e.preventDefault();
    let A = teamA.value,
        B = teamB.value;
    let sA = +scoreA.value,
        sB = +scoreB.value;
    if (A === B) return alert("Same team!");
    league[A].G++;
    league[B].G++;
    league[A].GF += sA;
    league[A].GA += sB;
    league[B].GF += sB;
    league[B].GA += sA;
    if (sA > sB) { league[A].W++;
        league[B].L++ } else if (sA < sB) { league[B].W++;
        league[A].L++ } else { league[A].D++;
        league[B].D++ }
    localStorage.setItem("league", JSON.stringify(league));
    alert("Saved");
});

document.getElementById("cardForm") ? .addEventListener("submit", e => {
    e.preventDefault();
    let t = cardTeam.value,
        y = yellow.value,
        r = red.value;
    if (y) {
        cards[y] = cards[y] || { team: t, y: 0, r: 0 };
        cards[y].y++;
    }
    if (r) {
        cards[r] = cards[r] || { team: t, y: 0, r: 0 };
        cards[r].r++;
    }
    localStorage.setItem("cards", JSON.stringify(cards));
    msg.innerText = "Card Saved ✔";
});

if (document.getElementById("league")) {
    let tbl = document.getElementById("league");
    Object.keys(league).forEach((t, i) => {
        let p = league[t];
        let pts = p.W * 3 + p.D;
        tbl.innerHTML += `<tr><td>${i+1}</td><td>${t}</td>
  <td>${p.G}</td><td>${p.W}</td><td>${p.D}</td><td>${p.L}</td>
  <td>${p.GF}</td><td>${p.GA}</td><td>${p.GF-p.GA}</td><td>${pts}</td></tr>`;
    });
}

if (document.getElementById("cardsTable")) {
    let t = document.getElementById("cardsTable");
    Object.keys(cards).forEach(p => {
        t.innerHTML += `<tr><td>${p}</td><td>${cards[p].team}</td>
  <td>${cards[p].y}</td><td>${cards[p].r}</td></tr>`;
    });
}

document.getElementById("checkForm") ? .addEventListener("submit", e => {
    e.preventDefault();
    let txt = "";
    Object.keys(cards).forEach(p => {
        if (cards[p].y >= 3) txt += `${p} ❌ Suspended (3 Yellow)<br>`;
        if (cards[p].r > 0) txt += `${p} ❌ Suspended (Red Card)<br>`;
    });
    checkResult.innerHTML = txt || "All players allowed ✅";
});