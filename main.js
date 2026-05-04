// Selfwork Funzioni 1


// Scrivi una funzione che simuli un gioco di dadi tra due utenti,    partendo da un prompt che richieda quanti tiri sono da effettuarsi.  
// Stampare il giocatore che ha totalizzato più punti, tenendo conto che:
// ogni dado ha 6 facce
// ogni giocatore tirerà il dado n volte
// Per ogni giocatore:
// generare un numero casuale per ogni tiro che effettuerà,
// ed ogni tiro sarà sommato ai precedenti per calcolare il punteggio finale del giocatore rispettivo.

// TIPS:
// Usiamo questa formula per generare un numero random → Math.floor(Math.random() * (6 - 1) + 1); 

// Il dado ha 6 facce: numeri da 1 a 6
// Math.random() * 6 
// se i valori sono da 1 a 6 = numeri da 1 a 6.

// inizio

function giocaDadi(tiriDaFare) {
    // Devo mettere un promt, devo simulare per quanti tiri fare : GARA TRA DUE GIOCATORI
//SE 0 TIRI



let punteggioG1 = 0; 
let punteggioG2 = 0;


// Ciclo
//inizio
//per conoscere i tiri giocatore
for (let i = 0; i < tiriDaFare; i++) {

    //MATEMATICA
// formula per generare random → Math.floor(Math.random() * (6 - 1) + 1); 
    //6; numero di faccie (DADO) ; 
   punteggioG1 += Math.floor(Math.random() * 6 ) +1;

    punteggioG2 += Math.floor(Math.random() * 6  ) +1;


}


// I due giocatori
console.log("Giocatore 1:" + punteggioG1);
console.log("Giocatore 2:" + punteggioG2);


// CONFRONTO 2 GIOCATORI + STRINGA D'USCITA


if(punteggioG1 > punteggioG2) {



    console.log(`Giocatore 1 è il vincitore!`);


}else if( punteggioG2 > punteggioG1) {

    console.log(`Il Giocatore 2 è il vincitore!!`);
}else {
    console.log("RISULTATI: E' un pareggio!!!");
}
}


//Fuori da funzione

//input logica Promt
let tiri;

// giocaDadi(tiri)
do {
    tiri = Number(prompt("Quanti tiri?"));

    if (isNaN(tiri) || tiri <= 0) {
        console.log("Per favore, inserisci un numero.(maggiore di 0). Riprova!");
        // il ciclo continua finché non inserisci un numero valido
    }
} while (isNaN(tiri) || tiri <= 0);

giocaDadi(tiri);