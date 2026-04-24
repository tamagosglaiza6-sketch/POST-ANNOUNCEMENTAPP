// Triggers when the button is clicked
function postAnnouncement() {
  // Gets the text from the <input>
  var message = document.getElementById("messageInput").value.trim();

  var outputBox = document.getElementById("outputBox");

  if (message !== "") {
    // Puts that text inside the outputBox using document.getElementById().innerText
    outputBox.innerText = message;
    outputBox.className = "filled";

    // Clear the input after posting
    document.getElementById("messageInput").value = "";
  } else {
    outputBox.innerText = "Please type a message first!";
    outputBox.className = "empty";
  }
}

// Also allow pressing Enter to post
document.getElementById("messageInput").addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    postAnnouncement();
  }
});