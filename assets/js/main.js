const inputs = Array.from(document.querySelectorAll(".form-control"));
const bookMarkForm = document.querySelector(".bookMarkForm");
let sites = JSON.parse(localStorage.getItem("sites") || "[]");
const removeALLBtn = document.querySelector(".removeALL");
const resetLBtn = document.querySelector(".Reset");
const searchInput = document.querySelector(".search-input");
const textDanger = document.querySelectorAll(".text-danger");
const addToUpdate = document.querySelector(".addbtn");
let currentIndex = null;
if (!Array.isArray(sites)) {
  sites = [];
}
const validateSiteName = () => {
  const regex = /^[A-Z][a-zA-Z]{2,}$/;
  if (!regex.test(inputs[0].value)) {
    inputs[0].classList.remove("is-valid");
    inputs[0].classList.add("is-invalid");

    textDanger[0].textContent =
      "Invalid name: must start with a capital letter and be at least 3 characters (e.g., John)";

    return false;
  } else {
    inputs[0].classList.remove("is-invalid");
    inputs[0].classList.add("is-valid");
    textDanger[0].textContent = "";

    return true;
  }
};

const validateSiteUrl = () => {
  // regex للتحقق من الروابط
  const regex = /^(https?:\/\/)?(www\.)?[a-zA-Z0-9-]+(\.[a-zA-Z]{2,})(\/\S*)?$/;

  if (!regex.test(inputs[1].value)) {
    inputs[1].classList.remove("is-valid");
    inputs[1].classList.add("is-invalid");
    textDanger[1].textContent =
      "Invalid URL: must be a valid link (e.g., https://www.example.com)";
    return false;
  } else {
    inputs[1].classList.remove("is-invalid");
    inputs[1].classList.add("is-valid");
    textDanger[1].textContent = "";

    return true;
  }
};

const validateSiteEmail = () => {
  // regex للتأكد أن الإيميل يحتوي على نص قبل وبعد @ ونقطة
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!regex.test(inputs[2].value)) {
    inputs[2].classList.remove("is-valid");
    inputs[2].classList.add("is-invalid");
    textDanger[2].textContent =
      "Invalid email: must be valid (e.g., example@gmail.com)";
    return false;
  } else {
    inputs[2].classList.remove("is-invalid");
    inputs[2].classList.add("is-valid");
    textDanger[2].textContent = "";
    return true;
  }
};

const validateSitePass = () => {
  // لازم يكون الطول >= 8 ويحتوي على حرف كبير وصغير ورقم ورمز
  const regex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

  if (!regex.test(inputs[3].value)) {
    inputs[3].classList.remove("is-valid");
    inputs[3].classList.add("is-invalid");
    textDanger[3].textContent =
      "Invalid password: must be at least 8 characters, include uppercase, lowercase, number & special character[@ $ ! % * ? &] (e.g., Abc@1234)";

    return false;
  } else {
    inputs[3].classList.remove("is-invalid");
    inputs[3].classList.add("is-valid");
    textDanger[3].textContent = "";

    return true;
  }
};
inputs[0].addEventListener("input", validateSiteName);
inputs[1].addEventListener("input", validateSiteUrl);
inputs[2].addEventListener("input", validateSiteEmail);
inputs[3].addEventListener("input", validateSitePass);

bookMarkForm.addEventListener("submit", (e) => {
  e.preventDefault();

  let isValid = true;
  if (
    !validateSiteName() ||
    !validateSiteUrl() ||
    !validateSiteEmail() ||
    !validateSitePass()
  ) {
    isValid = false;
  }

  if (isValid == false) return;
  const site = {
    siteName: inputs[0].value,
    siteUrl: inputs[1].value,
    userEmail: inputs[2].value,
    userPass: inputs[3].value,
  };

  if (currentIndex !== null) {
    sites[currentIndex] = site;
    currentIndex = null;
    addToUpdate.textContent = "Add";
    addToUpdate.classList.remove("btn-outline-success");
    addToUpdate.classList.add("btn-outline-info");
  } else {
    sites.push(site);
  }

  localStorage.setItem("sites", JSON.stringify(sites));
  bookMarkForm.reset();
  displaySites();
});

const displaySites = () => {
  const result = sites
    .map((site, index) => {
      if (!sites[index]) return;
      return `<tr>
            <td>${index}</td>
            <td>${site.siteName}</td>
            <td>${site.siteUrl}</td>
            <td>${site.userEmail}</td>
            <td>${site.userPass}</td>
            <td>  <button type="button" class="btn btn-outline-danger " onclick='removeBookMark(${index})'>Remove</button>
            </td>
             <td>  <button type="button" class="btn btn-outline-success " onclick='editBookMark(${index})'>Edit</button>
            </td>
            </tr>`;
    })
    .join(" ");

  document.querySelector(".sites-data").innerHTML = result;
};
displaySites();

removeALLBtn.addEventListener("click", () => {
  localStorage.removeItem("sites");
  sites = [];
  displaySites();
});
const removeBookMark = (index) => {
  sites.splice(index, 1);
  localStorage.setItem("sites", JSON.stringify(sites));
  displaySites();
};
const editBookMark = (index) => {

  inputs[0].value = sites[index].siteName;
  inputs[1].value = sites[index].siteUrl;
  inputs[2].value = sites[index].userEmail;
  inputs[3].value = sites[index].userPass;
  addToUpdate.textContent ="update";
  addToUpdate.classList.remove("btn-outline-info");
  addToUpdate.classList.add("btn-outline-success");
  currentIndex = index;
};

resetLBtn.addEventListener("click", () => {
  inputs[0].classList.remove("is-invalid");
  inputs[1].classList.remove("is-invalid");
  inputs[2].classList.remove("is-invalid");
  inputs[3].classList.remove("is-invalid");
  inputs[0].classList.remove("is-valid");
  inputs[1].classList.remove("is-valid");
  inputs[2].classList.remove("is-valid");
  inputs[3].classList.remove("is-valid");
  textDanger[0].textContent = "";
  textDanger[1].textContent = "";
  textDanger[2].textContent = "";
  textDanger[3].textContent = "";
});


searchInput.addEventListener("input", () => {
  const filterText = searchInput.value.toLowerCase();
  
const filteredSites = sites.filter( (site)=>{
    return site && site.siteName && site.siteName.toLowerCase().includes(filterText);

});
  const result = filteredSites.map((site, index) => {
      return `<tr>
            <td>${index}</td>
            <td>${site.siteName}</td>
            <td>${site.siteUrl}</td>
            <td>${site.userEmail}</td>
            <td>${site.userPass}</td>
            <td><button type="button" class="btn btn-outline-danger" onclick='removeBookMark(${index})'>Remove</button></td>
            <td><button type="button" class="btn btn-outline-success" onclick='editBookMark(${index})'>Edit</button></td>
      </tr>`;
  }).join("");

  document.querySelector(".sites-data").innerHTML = result;
});


