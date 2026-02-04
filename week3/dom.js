const input = document.getElementById('noteInput');
const button = document.getElementById('addBtn');
const list = document.getElementById('noteList');

console.log(input);
console.log(button);
console.log(list);

let notes = JSON.parse(localStorage.getItem("notes")) ||[];

notes.forEach(note => renderNote(note));

button.addEventListener('click', () => {
    const noteText = input.value.trim();
    if(noteText === ''){
        alert("The note cannot be empty");
        return;
    };
    notes.push(noteText);
    localStorage.setItem("notes", JSON.stringify(notes));
    renderNote(noteText);
    
    input.value = '';
    input.focus();

    console.log("Note added:", noteText);
});

// fuction to render note
function renderNote(noteText){
    const listItem = document.createElement('li');
    listItem.textContent = noteText;
    const deleteBtn = document.createElement('button');
    list.appendChild(listItem);
    listItem.appendChild(deleteBtn);
    deleteBtn.textContent = 'Delete';
    deleteBtn.addEventListener('click', () => {
        list.removeChild(listItem);
        notes = notes.filter(note => note !== noteText);
        localStorage.setItem("notes", JSON.stringify(notes));
    });
}