function submitForm() {

    let name =
    document.getElementById("name").value;

    let message =
    document.getElementById("message").value

    document.getElementById("result").innerText =
    "Thank you, " + name + "!";

}
