const productInput = document.getElementById("produkt");
const addBtn = document.getElementById("add-btn");
const listElement = document.getElementById("list");

let products = JSON.parse(localStorage.getItem("bozor-savatchasi")) || [];

function renderList() {
    listElement.innerHTML = ""; 
    products.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        listElement.appendChild(li);
    });
}

renderList();


addBtn.addEventListener("click", () => {
    const value = productInput.value.trim();
    
    if (value !== "") {
        products.push(value); 
        
        localStorage.setItem("bozor-savatchasi", JSON.stringify(products));
        
        renderList();
        productInput.value = ""; // 
    } else {
        alert("Iltimos, mahsulot nomini yozing!");
    }
});