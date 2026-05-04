SELFWORK RIOPRESO CON VIDEOPILLOLA

FUNZIONI
NOME FUNZIONE
PARAMETRO NORMALE DENTRO LE PARENTESI TONDE;


function playGame(tiri){

    //payer1 - e 2

    lat player1 = 0;
    let player = 0;



    //ciclo for per numeri casuali ad ogni giocatore a metter avviato

    for (let i = 0; i < tiri ; i++){


incremento + aggiunta di numeri casuali da Math funzione per i calcoli


let player1Roll = Math.floor(Math.random() *6)  + 1;


let player2Roll = Math.floor(Math.random() *6)  + 1;


//sempre dentro il ciclo assegno i valori ai 2 giocatori, 

quando generati i numeri verranno assegnati in conseguenza ai 2 giocatori!!!



player1= player1 + playerRoll


//potevo anche      : player1 += player1Roll


player2= player1 + playerRoll

// ed egual modo al secondo g.



    }


    // fuori funzione

    if(player1 > player2){

        return `Player 1 ha visto punteggio pari a ${player1}
else if

} else if (player2  > player1){

    return`player 2 ha vinto la partita con punteggio pari a ${player2}`
}else
    {

        return `pareggio con punteggio di ${player1}
    }
    
    }


    //variabile tiri per sapere i tiri che si mettono a giocare


    let tiri= Number (prompt(`Quanti devono fare i giocatori?`))

    let result = playGame(tiri)
    console.log(result);