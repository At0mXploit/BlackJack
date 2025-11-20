const generateDeck = () => {
    const deck = [];
    const suits = ['Hearts', 'Clubs', 'Diamonds', 'Spades'];
    const cards = [
        "2",
        "3",
        "4",
        "5",
        "6",
        "7",
        "8",
        "9",
        "10",
        "Jack",
        "Queen",
        "King",
        "Ace",
    ];

    for (const card of cards) {
        for (const suit of suits) {
            deck.push({ card: card, suit: suit });
        }
    }

    return deck;
};

const myDeck = generateDeck();

const drawCard = (deck) => {
    const randomIndex = Math.floor(Math.random() * deck.length);
    const card = deck[randomIndex];
    deck.splice(randomIndex, 1);
    return card;
};

const playerHand = [];
const dealerHand = [];

playerHand.push(drawCard(myDeck));
playerHand.push(drawCard(myDeck));
dealerHand.push(drawCard(myDeck));
dealerHand.push(drawCard(myDeck));

const checkScore = (hand) => {
    let total = 0;
    let aces = 0;

    for (const cardObject of hand) {
        if (cardObject.card === 'King' || cardObject.card === 'Queen' || cardObject.card === 'Jack') {
            total += 10;
        } else if (cardObject.card === 'Ace') {
            total += 1;
            aces++;
        } else {
            total += Number(cardObject.card);
        }
    }

    for (let i = 0; i < aces; i++) {
        if (total + 10 <= 21) {
            total += 10;
        }
    }
    
    return total;
};

let playerScore = checkScore(playerHand);
let dealerScore = checkScore(dealerHand);

console.log("Player hand:", playerHand);
console.log("Player score:", playerScore);
console.log("Dealer hand:", dealerHand);
console.log("Dealer score:", dealerScore);

while (true) {
    if (playerScore > 21) {
        console.log(`You lose! Your final score was: ${playerScore} while the dealer had ${dealerScore}`);
        break;
    }

    if (playerScore === 21) {
        console.log(`You win! Your final score was ${playerScore}`);
        break;
    }

    playerHand.push(drawCard(myDeck));
    playerScore = checkScore(playerHand);
    console.log("Player draws. New score:", playerScore);

    if (playerScore > 21) {
        console.log(`You lose! Your final score was: ${playerScore} while the dealer had ${dealerScore}`);
        break;
    }

    if (playerScore === 21) {
        console.log(`You win! Your final score was ${playerScore}`);
        break;
    }

    if (dealerScore < 17) {
        dealerHand.push(drawCard(myDeck));
        dealerScore = checkScore(dealerHand);
        console.log("Dealer draws. New score:", dealerScore);
    }

    if (dealerScore > 21) {
        console.log(`You win! Dealer busts with ${dealerScore}`);
        break;
    }

    if (dealerScore === 21) {
        console.log(`You lose! Your final score was: ${playerScore} while the dealer had ${dealerScore}`);
        break;
    }

    if (dealerScore >= 17 && playerScore >= 17) {
        if (playerScore > dealerScore) {
            console.log(`You win! ${playerScore} vs ${dealerScore}`);
        } else if (dealerScore > playerScore) {
            console.log(`You lose! ${playerScore} vs ${dealerScore}`);
        } else {
            console.log(`Push! Both have ${playerScore}`);
        }
        break;
    }
}