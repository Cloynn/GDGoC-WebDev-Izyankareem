function register() {
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const participantLists = document.getElementById("participantList");

    if (name === "" || email === "") {
        return alert("Harap isi semua field!");
    } else {
        alert(`Terima kasih sudah mendaftar ${name}`);
    }

    const listItem = document.createElement("li");
    listItem.textContent = name + " (" + email + ")";
    participantLists.appendChild(listItem);

    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
}
