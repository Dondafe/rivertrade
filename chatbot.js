
async function fetchCryptoPrice(query) {
    const cryptoMap = {
        bitcoin: "bitcoin",
        btc: "bitcoin",
        ethereum: "ethereum",
        eth: "ethereum",
        solana: "solana",
        sol: "solana",
        dogecoin: "dogecoin",
        doge: "dogecoin"
        
    };

    const match = Object.keys(cryptoMap).find(key => query.toLowerCase().includes(key));
    if (!match) return "Sorry, I couldn't find that cryptocurrency 😕";

    const coin = cryptoMap[match];
    const res = await fetch(`https://api.coingecko.com/api/v3/simple/price?ids=${coin}&vs_currencies=usd`);
    const data = await res.json();

    if (!data[coin]) return "Couldn't fetch the current price right now.";
    const price = data[coin].usd.toLocaleString();
    return `💰 The current price of <b>${coin.charAt(0).toUpperCase() + coin.slice(1)}</b> is <b>$${price} USD</b>.`;
}

async function sendMessage() {
    const input = document.getElementById('userInput');
    const text = input.value.trim();
    if (!text) return;

    const chatBody = document.getElementById('chatBody');

    // user message
    const userMsg = document.createElement('div');
    userMsg.classList.add('message');
    userMsg.innerHTML = `<div class="user-bubble">${text}</div>`;
    chatBody.appendChild(userMsg);
    input.value = '';

    chatBody.scrollTop = chatBody.scrollHeight;

    // bot thinking
    const botMsg = document.createElement('div');
    botMsg.classList.add('message');
    botMsg.innerHTML = `<div class="bot-icon">M</div><div class="bubble">Thinking...</div>`;
    chatBody.appendChild(botMsg);

    const reply = await fetchCryptoPrice(text);
    botMsg.querySelector('.bubble').innerHTML = reply;
    chatBody.scrollTop = chatBody.scrollHeight;
}