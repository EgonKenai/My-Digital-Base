function submitForm() {

    let name =
    document.getElementById("name").value;

    let message =
    document.getElementById("message").value

    document.getElementById("result").innerText =
    "Thank you, " + name + "!";

    // Track contact form submission
    if (typeof pendo !== "undefined") {
        pendo.track("contact_form_submitted", {
            name: name,
            messageLength: message.length,
            formCompletionStatus: "submitted"
        });
    }

}
