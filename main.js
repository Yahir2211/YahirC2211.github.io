const modal = document.getElementById("modal")
const productName = document.getElementById("productName")
const closeBtn = document.getElementById("close")
const confirmBtn = document.getElementById("confirm")

document.querySelectorAll(".order-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
        const name = e.target.closest(".card").querySelector("h2").innerText
        productName.innerText = name
        modal.classList.add("active")
    })
})

closeBtn.addEventListener("click", () => modal.classList.remove("active"))
confirmBtn.addEventListener("click", () => {
    alert(`Pedido de ${productName.innerText} confirmado!`)
    modal.classList.remove("active")
})