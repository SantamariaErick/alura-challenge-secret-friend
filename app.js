// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let listFriends = [];

function addFriend() {
    const input = document.getElementById('friend');
    const cleanInputValue = input.value.trim();
    if (cleanInputValue === '') {
        alert('Por favor, inserte un nombre.');
        return;
    }
    listFriends.push(cleanInputValue);
    cleanInput(input);
    renderFriends();
}

function chooseSecretFriend() {
    if (listFriends.length < 2) {
        alert('Debe haber al menos dos amigos para realizar el sorteo.');
        return null;
    }
    const randomIndex = Math.floor(Math.random() * listFriends.length);
    document.getElementById('result').textContent = `El amigo secreto es ${listFriends[randomIndex]}`;
    cleanListFriends();
    renderFriends();
}

function cleanInput(input) {
    input.value = '';
}

function cleanListFriends() {
    listFriends = [];
}

function renderFriends() {
    const amigosContainer = document.getElementById('listFriends');
    amigosContainer.innerHTML = '';
    listFriends.forEach(friend => {
        const friendDiv = document.createElement('li');
        friendDiv.className = 'friend-card';
        friendDiv.textContent = friend;
        amigosContainer.appendChild(friendDiv);
    });
}