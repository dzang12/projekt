   let Plyty = [ "Travis Scott - Utopia",
                 "Playboi Carti - MUSIC",
                 "Tyler, The Creator - IGOR",
                 "Kanye West - The College Dropout",
                 "Taco Hemingway - Trójkąt Warszawski",
                 "Billie Eilish - HIT ME HARD AND SOFT",
                 "Travis Scott - Birds In The Trap Sing McKnight",
                 "Playboi Carti - Playboi Carti",
                 "Taco Hemingway - 1-800 OŚWIECENIE",
                 "Mata - Młody Matczak",
                 "Kanye West - Ye",
                 "Playboi Carti - Whole Lotta Red" ] 

document.getElementById("winyle").innerHTML = Plyty.join("<br>");





const ciekawostki = [
  "Utopia: <br> album był nagrywany m.in. we Włoszech i miał premierę razem z filmem w IMAX.",
  "MUSIC: <br> Playboi Carti wielokrotnie zmieniał koncepcję projektu przed oficjalnym wydaniem.",
  "IGOR: <br> wygrał Grammy za Best Rap Album, mimo że Tyler uważał go bardziej za pop/soul niż klasyczny rap.",
  "The College Dropout: <br> przed tym debiutem Kanye był znany głównie jako producent dla Jay-Z.",
  "Trójkąt Warszawski to projekt, który wyniósł Taco Hemingwaya do mainstreamu w Polsce.",
  "HIT ME HARD AND SOFT to album, który ma płynne przejścia między utworami i najlepiej słuchać go w całości.",
  "Birds In The Trap Sing McKnight był pierwszym albumem Travisa Scotta, który zadebiutował na #1 Billboard 200.",
  "Playboi Carti: <br> singiel Magnolia stał się pierwszym dużym viralowym hitem artysty.",
  "1-800 OŚWIECENIE ma tytuł stylizowany na numer infolinii jako ironiczny komentarz do sławy.",
  "Młody Matczak: <br> album wyszedł w szczytowym momencie popularności Maty.",
  "Ye: <br> okładka została zrobiona telefonem Kanye w drodze na odsłuch albumu.",
  "Whole Lotta Red po premierze był mocno krytykowany, a dziś ma status kultowego wśród fanów."
];

    const miejsce = document.getElementById("wynik");

const losowy = Math.floor(Math.random() * ciekawostki.length);
const bb = ciekawostki[losowy];


    miejsce.innerHTML = bb+"<br>"


                 
function motyw() {
    document.body.classList.toggle("dark")
}

function wyswietl() {
const nazwa = document.getElementById("login").value;
  const miejsce = document.getElementById("logowanie2");
  
  if(nazwa == "") {
    alert("Nie może być pusto!");
  } else {
    miejsce.innerHTML = `<p>Cześć, ${nazwa}!</p>`;
  }
}



function wyszukaj() {
    let szukanie = document.getElementById('wyszukiwarka').value;
    let pokaz = document.getElementById('pokazokladke');
if (szukanie) {

    pokaz.innerHTML = "<img src='"+szukanie+".jpg'' width=300px, height=300px>"

}


}