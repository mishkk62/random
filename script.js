
const quotes = [
  { text: "что сердцу натужно, то нахуй не нужно",
    author: "тик ток мощь"},
  { text: "дурака учить как мертвому дрочить",
    author: "тик ток нахуй"},
  { text: "терпение и труд, все перекур",
    author: "завод" },
  { text: "хачапури не круассан, махабат пыяла сан.",
    author: "пятерочка"},
  { text: "Совет не хуй-не просят не суй.",
    author: "я ебу?"},
  { text: "пары-не удары, можно и проебать).",
    author: "362 ОСА"},
  { text: "Я знал, что нихуя не знаю… и это было лучшее, что я знал.",
    author: "Сократ мб" }
];

const todayButton = document.getElementById('today-quote');
const quoteContainer = document.getElementById('quote-container');
const quoteElement = document.getElementById('quote');
const newQuoteButton = document.getElementById('new-quote');

let currentQuote = null;

function showRandomQuote() {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  currentQuote = quotes[randomIndex];

  quoteElement.innerHTML = `
    «${currentQuote.text}»<br>
    <span style="font-size: 1.1rem; opacity: 0.8; margin-top: 15px; display: block;">
      — ${currentQuote.author}
    </span>
  `;

  quoteContainer.classList.remove('hidden');
}

todayButton.addEventListener('click', () => {
  showRandomQuote();
  todayButton.style.display = 'none';
});

newQuoteButton.addEventListener('click', showRandomQuote);