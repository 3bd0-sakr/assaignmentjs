var Quotes=[`A room without books is like a body without a soul
    ― Marcus Tullius Cicero`,
    `So many books, so little time.
    ― Frank Zappa`,
    `“You only live once, but if you do it right, once is enough.”
    ― Mae West`,
    `“If you tell the truth, you don't have to remember anything.”
    ― Mark Twain`
];

function newQuote(){
var randomIndex =Math.floor(Math.random() * Quotes.length)
document.getElementById("quote").innerText=Quotes[randomIndex];
}
