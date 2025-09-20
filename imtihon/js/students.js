let modalWrapper = document.querySelector('.modal-wrapper')
let modalInner = document.querySelector('.modal-inner')


let fileInput = document.getElementById('fileInput')
let profileImage = document.getElementById('profileImage')

let savedImage = localStorage.getItem('profileImage')
if (savedImage) {
    profileImage.src = savedImage
}
fileInput.addEventListener('change', function () {
    let file = this.files[0]
    if (file) {
        let reader = new FileReader()
        reader.onload = function (e) {
            profileImage.src = e.target.result
            localStorage.setItem('profileImage', e.target.result)
        }
        reader.readAsDataURL(file)
    }
})

let isUser = document.querySelector('.logined-user')
let findedUser = JSON.parse(localStorage.getItem('user'))
isUser.innerHTML = `${findedUser.firstName} ${findedUser.lastName}`

let students = JSON.parse(localStorage.getItem('students')) || []
let elStudentTable = document.querySelector('.students-table')
let elTableHeading = document.querySelector('.table-heading')
let elSearchInput = document.querySelector('.search-input')

let studentHeading = [
    'Image',
    'Name',
    'Subject',
    'Class',
    'Email address',
    'Gender',
    'Actions',
]

modalWrapper.addEventListener(
    'click',
    e => e.target.id == 'wrapper' && modalWrapper.classList.add('scale-0')
)


let elLogOutBtn = document.querySelector('.log-out')
elLogOutBtn.addEventListener('click', () => {
    modalWrapper.classList.remove('scale-0')
    modalInner.innerHTML = `
      <div class="w-[600px]">
          <h1 class="font-[Kumbh Sans] font-semibold mb-[20px] text-[35px] text-center">Do you want to go out?</h1>
          <div class="flex items-center justify-center gap-[20px]">
              <button onclick="handleCancel()" class="hover:opacity-[70%] duration-300 w-[48%] p-[8px] bg-[#509cdb] cursor-pointer text-white font-normal text-[25px] rounded-[35px]">No</button>
              <button onclick="handleSignOut()" class="hover:opacity-[70%] duration-300 w-[48%] p-[8px] bg-[#ff5a60] cursor-pointer text-white font-normal text-[25px] rounded-[35px]">Yes</button>
          </div>
      </div>
  `
})
function handleCancel() {
    modalWrapper.classList.add('scale-0')
}

function handleSignOut() {
    modalWrapper.classList.add('scale-0')
    setTimeout(() => {
        localStorage.clear()
        location.pathname = '/'
    }, 800)
}


function handleAddBtnClick() {
    modalWrapper.classList.remove('scale-0')
    modalInner.innerHTML = `
        <form autocomplete="off" class="add-student-form w-[1000px] flex gap-[60px]">
          <div class="w-[50%] flex flex-col gap-[36px]">
						<label class="flex flex-col w-full">
						<span class="">Full Name</span>
							<input name="fullName" type="text" required placeholder="Full Name">
						</label>
						<label class="flex flex-col w-full">
						<span class="">Email address</span>
							<input name="email" type="text" required placeholder="Email address">
						</label>
						<label class="flex flex-col w-full">
							<span class="">Subject</span>
							<input name="subject" type="text" required placeholder="Subject">
						</label>
						<label class="flex flex-col w-full">
							<span class="">About</span>
							<textarea name="about" placeholder="About"></textarea>
						</label>
					</div>
					<div class="flex flex-col gap-[36px]">
						<label class="flex flex-col w-full">
							<span class="">Class</span>
							<input name="class" type="text" required placeholder="Class">
						</label>
						<label class="flex flex-col w-full">
							<span class="">Gender</span>
							<select name="gender">
                <option value="0">Male</option>
                <option value="1">Female</option>
              </select>
						</label>
						<label class="flex flex-col">
						<span class="">Age</span>
							<input name="age" type="number" required placeholder="Age">
						</label>
						<label class="cursor-pointer">
                <input type="file" class="choose-file hidden"/>
                <div class="relative w-[100px] h-[100px]">
                    <img class="choose-img absolute w-full h-full hidden" src="" alt="choose img"/>
                    <p>Import Img</p>
                </div>
            </label>
						<button class="add-btn bg-[#509CDB] text-white py-[12px] rounded-[30px]">Save</button>
					</div>
        </form>
    `

    let elAddStudentForm = document.querySelector('.add-student-form')
    let elChooseFile = document.querySelector('.choose-file')
    let elChooseImg = document.querySelector('.choose-img')
    let elSubmitBtn = document.querySelector('.add-btn')

    elChooseFile.addEventListener('change', function (evt) {
        let file = evt.target.files[0]
        if (file) {
            let reader = new FileReader()
            reader.onload = function () {
                elChooseImg.src = reader.result
                elChooseImg.classList.remove('hidden')
            }
            reader.readAsDataURL(file)
        }
    })

    elAddStudentForm.addEventListener('submit', function (evt) {
        evt.preventDefault()
        let student = {
            id: students[students.length - 1]?.id
                ? students[students.length - 1].id + 1
                : 1,
            fullName: evt.target.fullName.value,
            email: evt.target.email.value,
            subject: evt.target.subject.value,
            aboutStudent: evt.target.about.value,
            class: evt.target.class.value,
            gender: evt.target.gender.value,
            age: evt.target.age.value,
            imgURL: elChooseImg.src,
        }
        students.push(student)
        localStorage.setItem('students', JSON.stringify(students))
        elSubmitBtn.innerHTML = `Saving...`
        setTimeout(() => {
            localStorage.setItem('students', JSON.stringify(students))
            modalWrapper.classList.add('scale-0')
            renderStudents(students, elStudentTable)
        }, 800)
    })
}



function renderHeading(arr, list) {
    list.innerHTML = null
    let elTR = document.createElement('tr')
    arr.forEach(item => {
        let elTH = document.createElement('th')
        elTH.className = 'text-center py-[17px]'
        elTH.textContent = item
        elTR.append(elTH)
    })
    list.append(elTR)
}
renderHeading(studentHeading, elTableHeading)
renderStudents(students, elStudentTable)



function renderStudents(arr, list) {
    list.innerHTML = null

    let elNoList = document.querySelector('.no-list')
    let elTableHeading = document.querySelector('.table-heading')

    if (arr.length === 0) {
        elNoList.classList.remove('hidden')
        elTableHeading.innerHTML = null
        return
    } else {
        elNoList.classList.add('hidden')
        renderHeading(studentHeading, elTableHeading)
    }

    arr.forEach(item => {
        let elTr = document.createElement('tr')
        elTr.className = 'bg-white'
        elTr.innerHTML = `
      <td class="py-[17px] bg-white"> 
        <img class="mx-auto w-[50px] h-[50px] rounded-[40px]" src="${item.imgURL}" alt="Student img">
      </td>
      <td class="py-[17px] text-[20px] bg-white text-center">${item.fullName}</td>
      <td class="py-[17px] text-[20px] bg-white text-center">${item.subject}</td>
      <td class="py-[17px] text-[20px] bg-white text-center">${item.class}</td>
      <td class="py-[17px] text-[20px] bg-white text-center">${item.email}</td>
      <td class="py-[17px] text-[20px] bg-white text-center">${item.gender == '0' ? 'Male' : 'Female'}</td>
      <td class="py-[17px] bg-white text-center">
        <button onclick="handleUpdateStudent(${item.id})">✏️</button>
        <button onclick="handleDeleteStudent(${item.id})" class="ml-[10px]">🗑️</button>
      </td>
    `
        list.append(elTr)
    })
}


let handleDeleteStudent = id => {
    modalWrapper.classList.remove('scale-0')
    modalInner.innerHTML = `
			<div class="w-[600px]">
					<h1 class="font-[Kumbh Sans] font-bold mb-[20px] text-[35px] text-center">Do you want to delete?</h1>
					<div class="flex items-center justify-center gap-[20px]">
							<button onclick="handleCancel()" class="hover:opacity-[70%] duration-300 w-[48%] p-[8px] bg-[#509cdb] cursor-pointer text-white font-[Kumbh Sans] font-normal text-[25px] rounded-[35px]">No</button>
							<button onclick="deleteStudent(${id})" class="hover:opacity-[70%] duration-300 w-[48%] p-[8px] bg-[#ff5a60] cursor-pointer text-white font-[Kumbh Sans] font-normal text-[25px] rounded-[35px]">Yes</button>
					</div>
			</div>
	`
}
function deleteStudent(id) {
    let deleteId = students.findIndex(item => item.id == id)
    students.splice(deleteId, 1)
    renderStudents(students, elStudentTable)
    modalWrapper.classList.add('scale-0')
    localStorage.setItem('students', JSON.stringify(students))
}



function handleUpdateStudent(id) {
    let findedObj = students.find(item => item.id == id)
    modalWrapper.classList.remove('scale-0')
    modalInner.innerHTML = `
        <form autocomplete="off" class="add-student-form w-[1000px] flex gap-[60px]">
          <div class="w-[50%] flex flex-col gap-[36px]">
						<label class="flex flex-col w-full">
						<span class="">Full Name</span>
							<input value="${findedObj.fullName}" name="fullName" type="text" required>
						</label>
						<label class="flex flex-col w-full">
						<span class="">Email address</span>
							<input value="${findedObj.email}" name="email" type="text" required>
						</label>
						<label class="flex flex-col w-full">
							<span class="">Subject</span>
							<input value="${findedObj.subject}" name="subject" type="text" required>
						</label>
						<label class="flex flex-col w-full">
							<span class="">About</span>
							<textarea name="about">${findedObj.aboutStudent}</textarea>
						</label>
					</div>
					<div class="flex flex-col gap-[36px]">
						<label class="flex flex-col w-full">
							<span class="">Class</span>
							<input value="${findedObj.class}" name="class" type="text" required>
						</label>
						<label class="flex flex-col w-full">
							<span class="">Gender</span>
							<select name="gender">
                <option value="0" ${findedObj.gender === '0' ? 'selected' : ''}>Male</option>
                <option value="1" ${findedObj.gender === '1' ? 'selected' : ''}>Female</option>
              </select>
						</label>
						<label class="flex flex-col">
						<span class="">Age</span>
							<input value="${findedObj.age}" name="age" type="number" required>
						</label>
						<label class="cursor-pointer">
                <input type="file" class="choose-file hidden"/>
                <div class="relative w-[100px] h-[100px]">
                    <img class="choose-img absolute w-full h-full hidden" src="${findedObj.imgURL}" alt="choose img"/>
                    <p>Import Img</p>
                </div>
            </label>
						<button class="add-btn bg-[#509CDB] text-white py-[12px] rounded-[30px]">Update</button>
					</div>
        </form>
    `

    let elUpdateStudentForm = document.querySelector('.add-student-form')
    let elChooseFile = document.querySelector('.choose-file')
    let elChooseImg = document.querySelector('.choose-img')
    let elSubmitBtn = document.querySelector('.add-btn')

    elChooseFile.addEventListener('change', function (evt) {
        let file = evt.target.files[0]
        if (file) {
            let reader = new FileReader()
            reader.onload = function () {
                elChooseImg.src = reader.result
                elChooseImg.classList.remove('hidden')
            }
            reader.readAsDataURL(file)
        }
    })

    elUpdateStudentForm.addEventListener('submit', function (evt) {
        evt.preventDefault()
        findedObj.fullName = evt.target.fullName.value
        findedObj.email = evt.target.email.value
        findedObj.subject = evt.target.subject.value
        findedObj.aboutStudent = evt.target.about.value
        findedObj.class = evt.target.class.value
        findedObj.gender = evt.target.gender.value
        findedObj.age = evt.target.age.value
        findedObj.imgURL = elChooseImg.src

        localStorage.setItem('students', JSON.stringify(students))
        elSubmitBtn.innerHTML = `Updating...`
        setTimeout(() => {
            elSubmitBtn.innerHTML = `Update`
            setTimeout(() => {
                modalWrapper.classList.add('scale-0')
                renderStudents(students, elStudentTable)
            }, 800)
        }, 1000)
    })
}



elSearchInput.addEventListener('input', function (e) {
    let searchValue = e.target.value.toLowerCase()
    let filteredStudents = students.filter(
        student =>
            student.fullName.toLowerCase().includes(searchValue) ||
            student.email.toLowerCase().includes(searchValue)
    )
    renderStudents(filteredStudents, elStudentTable)
})




const API_URL = "https://payload-api-2.onrender.com/api/products";
const tableBody = document.querySelector(".students-table");
const form = document.getElementById("studentForm");

let editId = null;

async function fetchStudents() {
    try {
        const res = await fetch(API_URL);
        const data = await res.json();

        tableBody.innerHTML = "";
        data.docs.forEach(student => {
            const row = document.createElement("tr");
            row.innerHTML = `
        <td>${student.id}</td>
        <td>${student.title}</td>
        <td>${student.price}</td>
        <td>
          <button onclick="editStudent('${student.id}', '${student.title}', '${student.price}')">Edit</button>
          <button onclick="deleteStudent('${student.id}')">Delete</button>
        </td>
      `;
            tableBody.appendChild(row);
        });
    } catch (err) {
        console.error("Xatolik:", err);
    }
}

fetchStudents();

form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const title = document.getElementById("title").value;
    const price = document.getElementById("price").value;

    if (editId) {

        await fetch(`${API_URL}/${editId}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ title, price }),
        });
        editId = null;
    } else {
        await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ title, price }),
        });
    }

    form.reset();
    fetchStudents();
});

async function deleteStudent(id) {
    if (!confirm("o‘chirmoqchimisiz?")) return;
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    fetchStudents();
}

function editStudent(id, title, price) {
    document.getElementById("title").value = title;
    document.getElementById("price").value = price;
    editId = id;
}



