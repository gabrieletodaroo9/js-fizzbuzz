// Consegna:
// Scrivi un programma che stampi i numeri da 1 a 100,
// ma per i multipli di 3 stampi “Fizz” al posto del numero e per i multipli di 5 stampi Buzz.
// Per i numeri che sono sia multipli di 3 che di 5 stampi FizzBuzz.

// 1. Creo un ciclo continuo che vada da 1 a 100

for (i = 1; i <= 100; i++) {
    // - SE il numero che stai stampando è multiplo di 3 e di 5 stampa "FizzBuzz"
    if (i % 3 === 0 && i % 5 === 0) {
        console.log("FizzBuzz")

    } else if (i % 3 === 0) {                   // - ALTRIMENTI SE il numero che stai stampando è solo multiplo di 3 stampa "fizz" al posto del numero
        console.log("Fizz")

    } else if (i % 5 === 0) {                   // - ALTRIMENTI SE il numero che stai stampando è solo multiplo di 5 stampa "Buzz" al posto del numero 
        console.log("Buzz");

    } else {                                    // - ALTRIMENTI stampa il numero
        console.log(i)

    }
}



