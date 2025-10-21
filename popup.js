const apiBase = 'http://localhost:8080/wp-json/priceaura/v1';
const messageEl = document.getElementById('message');
const currentUrlEl = document.getElementById('current-url');
const userLoginEl = document.getElementById('user-login');

async function login(username, password) {
    const res = await fetch(`${apiBase}/login`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({username, password})
    });
    const data = await res.json();
    if (data.token) {
        chrome.storage.local.set({jwt: data.token, user_id: data.user_id, login: username});
        showAddProductForm(username);
    } else {
        messageEl.textContent = '❌ Nie udało się zalogować';
    }
}

async function addProduct() {
    const storage = await chrome.storage.local.get(['jwt', 'user_id']);
    if (!storage.jwt) {
        showLoginForm();
        return;
    }


    const [tab] = await chrome.tabs.query({active: true, currentWindow: true});
    const url = tab.url;

    const res = await fetch(`${apiBase}/add-product`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + storage.jwt
        },
        body: JSON.stringify({url, jwt_user_id: storage.user_id})
    });

    const data = await res.json();

    if (data.success) {
        messageEl.textContent = `✅ Produkt dodany: ${data.title}`;
    } else {
        messageEl.textContent = `❌ Błąd: ${data.message || 'Nie udało się dodać produktu'}`;
        if (data.code === 'jwt_auth_invalid_token') {
            chrome.storage.local.remove(['jwt', 'user_id', 'login']);
            showLoginForm();
        }
    }
}

function logout() {
    chrome.storage.local.remove(['jwt', 'user_id', 'login']);
    showLoginForm();
}

function showLoginForm() {
    document.getElementById('login-form').style.display = 'block';
    document.getElementById('add-product-form').style.display = 'none';
}

function showAddProductForm(username) {
    document.getElementById('login-form').style.display = 'none';
    document.getElementById('add-product-form').style.display = 'block';
    userLoginEl.textContent = username;


    chrome.tabs.query({active: true, currentWindow: true}, ([tab]) => {
        currentUrlEl.textContent = tab.url;
    });
}


document.getElementById('login-btn').addEventListener('click', () => {
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    login(username, password);
});

document.getElementById('add-product-btn').addEventListener('click', addProduct);
document.getElementById('logout-btn').addEventListener('click', logout);


chrome.storage.local.get(['jwt', 'login'], (storage) => {
    if (storage.jwt) {
        showAddProductForm(storage.login);
    } else {
        showLoginForm();
    }
});