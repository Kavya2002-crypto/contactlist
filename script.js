// Add a new contact
function addContact() {
  let nameInput = document.getElementById("name");
  let phoneInput = document.getElementById("phone");
  let contactList = document.getElementById("contactList");

  let name = nameInput.value.trim();
  let phone = phoneInput.value.trim();

  if (name === "" || phone === "") {
    alert("Please enter both name and phone number!");
    return;
  }

  // Create contact item
  let contactItem = document.createElement("div");
  contactItem.className = "contact-item";

  contactItem.innerHTML = `
    <div>
      <div class="contact-name">${name}</div>
      <div class="contact-phone">${phone}</div>
    </div>
    <div>
      <button class="btn btn-sm btn-primary me-2" onclick="editContact(this)">Edit</button>
      <button class="btn btn-sm btn-danger" onclick="deleteContact(this)">Delete</button>
    </div>
  `;

  // Add to list
  contactList.appendChild(contactItem);

  // Clear input fields
  nameInput.value = "";
  phoneInput.value = "";
}

// Edit an existing contact (Name + Phone)
function editContact(button) {
  let contactItem = button.closest(".contact-item");
  let nameElement = contactItem.querySelector(".contact-name");
  let phoneElement = contactItem.querySelector(".contact-phone");

  // Ask for new name & phone
  let newName = prompt("Edit Name:", nameElement.textContent);
  let newPhone = prompt("Edit Phone Number:", phoneElement.textContent);

  if (newName && newName.trim() !== "") {
    nameElement.textContent = newName;
  }
  if (newPhone && newPhone.trim() !== "") {
    phoneElement.textContent = newPhone;
  }
}

// Delete a contact
function deleteContact(button) {
  let contactItem = button.closest(".contact-item");
  contactItem.remove();
}



// let nameInput = document.getElementById("name");
// let phoneInput = document.getElementById("phone");
// let contactList = document.getElementById("contactList");

// // Add Contact
// function addContact() {
//     let name = nameInput.value.trim();
//     let phone = phoneInput.value.trim();

//     if (name === "" || phone === "") {
//         alert("Please fill both Name and Phone Number");
//         return;
//     }

//     let li = document.createElement("li");

//     li.innerHTML = `
//         <div class="contact-item">
//             <div>
//                 <strong class="contact-name">${name}</strong><br>
//                 <span class="contact-phone">${phone}</span>
//             </div>
//             <div>
//                 <button class="edit-btn" onclick="editContact(this)">Edit</button>
//                 <button class="delete-btn" onclick="deleteContact(this)">Delete</button>
//             </div>
//         </div>
//     `;

//     contactList.appendChild(li);

//     nameInput.value = "";
//     phoneInput.value = "";
// }

// // Edit Contact
// function editContact(button) {
//     let li = button.closest("li");
//     let nameElem = li.querySelector(".contact-name");
//     let phoneElem = li.querySelector(".contact-phone");

//     let currentName = nameElem.innerText;
//     let currentPhone = phoneElem.innerText;

//     // Show both name & phone in separate lines
//     let updated = prompt("Edit Name (1st line) and Phone (2nd line):", currentName + "\n" + currentPhone);

//     if (updated) {
//         let parts = updated.split("\n"); // split into lines
//         if (parts.length >= 2) {
//             nameElem.innerText = parts[0].trim();
//             phoneElem.innerText = parts[1].trim();
//         } else {
//             alert("Please enter Name on the first line and Phone on the second line!");
//         }
//     }
// }

// // Delete Contact
// function deleteContact(button) {
//     let li = button.closest("li");
//     li.remove();
// }
