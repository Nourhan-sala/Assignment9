var fullNameInput = document.getElementById("f-name");
var phoneNumberInput = document.getElementById("user-number");
var emailAddressInput = document.getElementById("user-email");
var addressInput = document.getElementById("user-address");
var groupInput = document.getElementById("exampleDataList");
var notesInput = document.getElementById("Textarea1");
var isFavorite = document.getElementById("checkDefault");
var isEmergency = document.getElementById("checkChecked");
var saveContactBtn = document.getElementById("saveContactBtn");
var upDateContactBtn = document.getElementById("upDateContactBtn");
var cancleContactBtn = document.getElementById("cancleContactBtn");
var searchInput = document.getElementById("search");
var colBody = document.getElementById("col-body");
var favCounter = document.getElementById("favCounter");
var emCounter = document.getElementById("emCounter");
var totalCounter = document.getElementById("totalCounter");
var counter = document.getElementById("counter");
var favoriteList = document.getElementById("favoriteList");
var emergencyList = document.getElementById("emergencyList");
var noFav = document.getElementById("noFav");
var noEmergency = document.getElementById("noEmergency");

var contacts = [];
if (localStorage.getItem("contactList") !== null) {
  contacts = JSON.parse(localStorage.getItem("contactList"));
} else {
  contacts = [];
}

function addContact() {
  var newContact = {
    fullName: fullNameInput.value,
    phoneNumber: phoneNumberInput.value,
    emailAddress: emailAddressInput.value,
    address: addressInput.value,
    group: groupInput.value,
    notes: notesInput.value,
    isFavorite: isFavorite.checked,
    isEmergency: isEmergency.checked,
  };
  console.log(newContact);
  contacts.push(newContact);
  console.log(contacts);

  Swal.fire({
    title: "Your Contact Added Successed!",
    icon: "success",
    draggable: true,
  });

  var addContactModal = document.getElementById("exampleModal");
  var modal = bootstrap.Modal.getInstance(exampleModal);
  modal.hide();
  clearInputs();
  displayContacts(contacts);
  localStorage.setItem("contactList", JSON.stringify(contacts));
}

function clearInputs() {
  ((fullNameInput.value = ""),
    (phoneNumberInput.value = ""),
    (emailAddressInput.value = ""),
    (addressInput.value = ""),
    (groupInput.value = ""),
    (notesInput.value = ""),
    (isFavorite.checked = false),
    (isEmergency.checked = false));
}

displayContacts(contacts);
function displayContacts(arr) {
  var favCount = 0;
  var emCount = 0;
  if (arr.length == 0) {
    colBody.innerHTML = `<div class="text-center">
              <i
                class="fa-solid fa-address-book px-2 d-flex justify-content-center align-items-center mx-auto mb-3"
              ></i>
              <p class="mb-0">No contacts found</p>
              <span span="mt-0 pt-0">Click "Add Contact" to get started</span>
            </div>`;

    totalCounter.innerHTML = 0;
    favCounter.innerHTML = 0;
    emCounter.innerHTML = 0;
    counter.innerHTML = 0;
    return;
  }

  var box = ` `;
  var favCartoona = ``;
  var emCartoona = ``;
  for (var i = 0; i < arr.length; i++) {
    if (arr[i].isFavorite) {
      favCount++;
      favCartoona += `  <div class="sidebare-contect-card d-flex border border-2 border-light ">
                    <div class="sidebare-contect-avatar d-flex text-white justify-content-center align-items-center rounded-1 ms-2" style="width: 50px; height: 50px; background: #3b82f6;">
                    ${getInitials(arr[i].fullName)}
                    </div>
                    <div class="d-flex ">
                      <div class="sidebare-contact-info ms-4 me-5">
                        <h5 class="lead">${arr[i].fullName}</h5>
                        <p>${arr[i].phoneNumber}</p>
                      </div>
                      <button class="sidebare-call-btn favorite-call btn btn-success rounded-circle" style="width: 50px; height: 50px;">
                        <i class="fas fa-phone"></i>
                      </button>

                    </div>
                  </div>`;
    }
    if (arr[i].isEmergency) {
      emCount++;
      emCartoona += `<div class="sidebare-contect-card d-flex border border-2 border-light ">
                    <div class="sidebare-contect-avatar d-flex text-white justify-content-center align-items-center rounded-1 ms-2" style="width: 50px; height: 50px; background: #3b82f6;">
                    ${getInitials(arr[i].fullName)}
                    </div>
                    <div class="d-flex ">
                      <div class="sidebare-contact-info ms-4 me-5">
                        <h5 class="lead">${arr[i].fullName}</h5>
                        <p>${arr[i].phoneNumber}</p>
                      </div>
                      <button class="sidebare-call-btn favorite-call btn btn-danger rounded-circle" style="width: 50px; height: 50px;">
                        <i class="fas fa-phone"></i>
                      </button>

                    </div>
                  </div>`;
    }

    box += `   <div class="row">
   <div class="col-lg-6 card" style="width: 23rem;">
  <div class="card-body">
     <div class="d-flex mb-3  align-items-baseline">
        <div class="card-bord text-center text-white rounded-2 me-3 contact-avatar ${arr[i].isFavorite ? "favorite" : ""} ${arr[i].isEmergency ? "emergency" : ""} ">
           ${getInitials(arr[i].fullName)}
        
   
        </div>
       <p class="my-auto">${arr[i].fullName}</p>
     </div>
     <div class="d-flex item item1">
        <i class="fa-solid fa-phone d-flex justify-content-center align-items-center "></i>
        <p class="my-auto">${arr[i].phoneNumber}</p>
     </div>
     <div class="d-flex my-3 item item2">
        <i class="fa-solid fa-envelope d-flex justify-content-center align-items-center me-2"></i>
        <p class="my-auto">${arr[i].emailAddress}</p>
     </div>
     <div class="d-flex mb-3 item item3">
        <i class="fa-solid fa-location-dot d-flex justify-content-center align-items-center me-2"></i>
        <p class="my-auto ">${arr[i].address}</p>
     </div>
      <div class="f-e-button d-flex border-bottom border-2 border-light pb-3">
      
        <span class="me-3 btn py-2 px-3 ${arr[i].group}" id="family-btn">${arr[i].group}</span>
        <button class="btn btn-danger text-white">
      
             <i class="fa-solid fa-heart-pulse" id="EmergencyBtn"></i>
            Emergency</button>
      </div>

      <div class="icons-card d-flex justify-content-between my-3">
        
          <button class="btn ">
                        <i class="fa-solid fa-phone"></i>
                  </button>
                  <button class="btn ">
                        <i class="fa-solid fa-envelope"></i>
                  </button>
                     
                     <button onclick="toggleFavorite(${i})" class="btn favorite ${arr[i].isFavorite ? "active" : ""} me-3" title="Favorite">
                         <i class="fa-solid fa-star"></i>
                     </button >  
                           <button onclick="toggleEmergency(${i})" class="btn emergency ${arr[i].isEmergency ? "active" : ""}" title="Emergency">
                           
                         <i class="fa-solid fa-heart-pulse "></i>
                           </button>
                              
                           <button class="btn " data-bs-toggle="modal"
              data-bs-target="#exampleModal" onclick="upDateContact(${i})">
               
                            <i class="fa-solid fa-pen-to-square" ></i>
                           </button>
                              
                           <button class="btn " onclick="deleteContact(${i})">
                              <i class="fa-solid fa-trash"></i>

                           </button>
      </div>
      </div>
</div>
   </div>`;
  }

  colBody.innerHTML = box;
  totalCounter.innerHTML = contacts.length;
  favCounter.innerHTML = favCount;
  emCounter.innerHTML = emCount;
  counter.innerHTML = contacts.length;
  favoriteList.innerHTML = favCartoona;
  emergencyList.innerHTML = emCartoona;
}

function getInitials(name) {
  name = name.trim();
  if (name.length == 0) return;

  var firstChar = name.charAt(0).toUpperCase();

  var spaceIndex = name.indexOf(" ");
  if (spaceIndex !== -1 && spaceIndex + 1 < name.length) {
    var secondChar = name.charAt(spaceIndex + 1).toUpperCase();
    return firstChar + secondChar;
  }

  return firstChar;
}

function deleteContact(index) {
  const swalWithBootstrapButtons = Swal.mixin({
    customClass: {
      confirmButton: "btn btn-success",
      cancelButton: "btn btn-danger",
    },
    buttonsStyling: false,
  });
  swalWithBootstrapButtons
    .fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "No, cancel!",
      reverseButtons: true,
    })
    .then((result) => {
      if (result.isConfirmed) {
        contacts.splice(index, 1);
        displayContacts(contacts);
        localStorage.setItem("contactList", JSON.stringify(contacts));
        swalWithBootstrapButtons.fire({
          title: "Deleted!",
          text: "Your file has been deleted.",
          icon: "success",
        });
      } else if (result.dismiss === Swal.DismissReason.cancel)
        /* Read more about handling dismissals below */
        swalWithBootstrapButtons.fire({
          title: "Cancelled",
          text: "Your imaginary file is safe :)",
          icon: "error",
        });
    });
}

var UpdateIndex;
function upDateContact(index) {
  var addContactModal = document.getElementById("exampleModal");
  var modal = bootstrap.Modal.getOrCreateInstance(exampleModal);
  modal.show();

  fullNameInput.value = contacts[index].fullName;
  phoneNumberInput.value = contacts[index].phoneNumber;
  emailAddressInput.value = contacts[index].emailAddress;
  addressInput.value = contacts[index].address;
  groupInput.value = contacts[index].group;
  notesInput.value = contacts[index].notes;
  isEmergency.checked = contacts[index].isEmergency;
  isFavorite.checked = contacts[index].isFavorite;
  upDateContactBtn.classList.remove("d-none");
  saveContactBtn.classList.add("d-none");
  UpdateIndex = index;
}

function updatecont() {
  contacts[UpdateIndex].fullName = fullNameInput.value;
  contacts[UpdateIndex].emailAddress = emailAddressInput.value;
  contacts[UpdateIndex].phoneNumber = phoneNumberInput.value;
  contacts[UpdateIndex].group = groupInput.value;
  contacts[UpdateIndex].notes = notesInput.value;
  contacts[UpdateIndex].isFavorite = isFavorite.checked;
  contacts[UpdateIndex].isEmergency = isEmergency.checked;
  displayContacts(contacts);
  localStorage.setItem("concactList", JSON.stringify(contacts));
  upDateContactBtn.classList.add("d-none");
  saveContactBtn.classList.remove("d-none");
  var addContactModal = document.getElementById("exampleModal");
  var modal = bootstrap.Modal.getInstance(exampleModal);
  modal.hide();
}

function toggleFavorite(index) {
  contacts[index].isFavorite = !contacts[index].isFavorite;
  displayContacts(contacts);
  localStorage.setItem("concactList", JSON.stringify(contacts));
}
function toggleEmergency(index) {
  contacts[index].isEmergency = !contacts[index].isEmergency;
  displayContacts(contacts);
  localStorage.setItem("concactList", JSON.stringify(contacts));
}

function search() {
  var searchArr = [];
  for (var i = 0; i < contacts.length; i++) {
    if (
      contacts[i].fullName
        .toLowerCase()
        .includes(searchInput.value.toLowerCase()) ||
      contacts[i].emailAddress
        .toLowerCase()
        .includes(searchInput.value.toLowerCase()) ||
      contacts[i].phoneNumber.includes(searchInput.value)
    ) {
      searchArr.push(contacts[i]);
    }
  }
  displayContacts(searchArr);
}
