//once button is clicked , empty or not , new list element is added to the ul elemnet
// To begin, download a copy of our shopping-list.html starting file and make a copy of it somewhere. You'll see that it has some minimal CSS, a form with a label, input, and button, an empty list, and a <script> element. You'll be making all your additions inside the script.
// Create three variables that hold references to the list (<ul>), <input>, and <button> elements.
const shoppingUl = document.querySelector('#shoppingUl')
const userInput = document.querySelector('#userData')
const form = document.querySelector('form')
// Create a function that will run in response to the button being clicked.
function addNewLi(e){
    e.preventDefault()
    const input = userInput.value
    userInput.value = ""
    const newLi = document.createElement('li')
    const span = document.createElement("span")
    const deleteBtn = document.createElement('button')
    deleteBtn.textContent= 'delete'
    span.textContent = input
    newLi.appendChild(span)
    newLi.appendChild(deleteBtn)

    shoppingUl.appendChild(newLi)

    deleteBtn.addEventListener('click',deleteLi)
    function deleteLi(event){
        event.target.parentElement.remove()

    }

}

form.addEventListener("submit",addNewLi)


// Inside the function body, start by calling preventDefault(). Since the input is wrapped in a form element, pressing the Enter key will trigger the form to submit. The call to preventDefault() will prevent the form from refreshing the page so a new item can be added to the list instead.
// Continue by storing the current value of the input in a variable.
// Next, clear the input element by setting its value to an empty string ("").
// Create three new elements — a list item (<li>), a <span>, and a <button> — and store them in variables.

// Append the span and button as children of the list item.

// Set the text content of the span to the input value you saved earlier, and set the text content of the button to Delete.
// Append the list item to the list.
// Attach an event handler to the Delete button so that, when clicked, it removes the entire list item (<li>...</li>).
// Finally, use the focus() method to focus the input element, so it's ready for entering the next shopping list item.








