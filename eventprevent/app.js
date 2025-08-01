const form = document.querySelector('#form');
const input = document.querySelector('input')
const list = document.querySelector('#notes')

form.addEventListener('submit', (e)=> {
	e.preventDefault();
	const valueNotes = input.value;
	const newList = document.createElement('li');
	newList.innerText = valueNotes;
	list.append(newList);
	return input.value = '';
})


