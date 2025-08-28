let FriendArray = []
let FriendSortedArray = []
const regexNombre = /^[A-Za-zÁÉÍÓÚáéíóúÑñ]+(?: [A-Za-zÁÉÍÓÚáéíóúÑñ]+)*$/;

// event listeners para que reconozca el enter en el input
const input = document.getElementById("amigo");
const button = document.querySelector(".button-add");

input.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    AddFriendtoArray();
  }
});

const AddFriendtoArray = () =>  {

    let friend = GetInputFriend();
    if (InputFriendisValid(friend)){
        FriendArray.push(friend);
        AddFriendtoDisplay(friend);
        ClearInputFriend();
        // cada vez que se agrega un amigo, se reinicia el array de sorteados, como si fuera un nuevo juego
        FriendSortedArray = [];
    }
}

const SortedFriend = () => {

    if (!ArrayisValidtoSort()){
        return;
    }
    availableFriends = FriendArray.filter(friend => !FriendSortedArray.includes(friend));

    // seleccionar un amigo al azar de los disponibles
    const randomIndex = Math.floor(Math.random() * availableFriends.length);
    const selectedFriend = availableFriends[randomIndex];
    FriendSortedArray.push(selectedFriend);
    // marcar el amigo sorteado en la lista mostrada
    MarkFriendsSorted();
    setTextElement('resultado', `Tu amigo secreto es: ${selectedFriend}`);

}

const MarkFriendsSorted = () => {
    const listItems = document.querySelectorAll('#listaAmigos li');
    listItems.forEach(item => {
        if (FriendSortedArray.includes(item.textContent)) {
            item.classList.add('sorted');
        }
    });
}

const AddFriendtoDisplay = (friend) =>{

    const listItems = document.querySelectorAll('#listaAmigos li');
    listItems.forEach(li => li.classList.remove('sorted'));

    let elemento = document.createElement("li");
    elemento.textContent = friend;
    let objetoLista = document.querySelector('#listaAmigos');
    
    objetoLista.appendChild(elemento);
    return;

}

const DisplayFriendsArray = () => {
    const listElement = document.getElementById('resultado')

    for (const friend of FriendArray) {
        const listItem = document.createElement('li');
        listItem.innerText = friend;
        listElement.appendChild(listItem);
    }

}

const ResetApp = () => {
    FriendArray = [];
    FriendSortedArray = [];
    ClearFriendsListDisplay();
    ClearInputFriend();
    ClearResultDisplay();
}

// validations 

const InputFriendisValid = (friend) => {
    if (!regexNombre.test(friend) || friend.trim() === 0) {
        alert("Por favor, ingrese un nombre válido. El nombre no debe estar vacío y solo puede contener letras y espacios.");
        return false;
    }
    else if (FriendArray.includes(friend)){
        alert("Ya existe un amigo con nombre " + friend);
        return false;
    }
    return true;

}

const ArrayisValidtoSort = () => {
    const availableFriends = FriendArray.filter(friend => !FriendSortedArray.includes(friend));

    if (FriendArray.length < 2) {
        ClearResultDisplay();
        alert("Debe haber al menos dos amigos para sortear.");
        return false;
    }
    else if (availableFriends.length === 1 || availableFriends.length === 0) {
        FriendSortedArray.push(availableFriends[0]);
        ClearResultDisplay();
        MarkFriendsSorted();
        alert("Todos los amigos ya han sido sorteados.");
        return;
    }
    return true;
}

// clears
const ClearInputFriend = () => {
    document.getElementById('amigo').value = '';
    document.getElementById('amigo').focus();

}

const ClearFriendsListDisplay = () => {
    const listElement = document.getElementById('listaAmigos');
    listElement.innerHTML = '';
}
const ClearResultDisplay = () => {
    const resultElement = document.getElementById('resultado');
    resultElement.innerHTML = '';
}
// gets

const GetInputFriend = () => {
    return document.getElementById('amigo').value.trim();
}

// Sets
const setTextElement = (id, text) => {

    document.getElementById(id).innerText = text;

}
