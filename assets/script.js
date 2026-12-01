async function truc(key) {
    var value = document.getElementById("value");
    const feur = await fetch("https://localhost:3333/api/guess/"+key);
    const data = await feur.text();
    value.innerHTML = data;
}

document.querySelector("#button").addEventListener("click", async (event) => {
    const key = document.querySelector("#code").value;
    await truc(key);
    event.preventDefault();
})
