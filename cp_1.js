const form = document.getElementById("feedback-form");
const feedbackDisplay = document.getElementById("feedback-display");
const tooltip = document.getElementById("tooltip");
const charCount = document.getElementById("char-count");

// Event Delegation for Input Events
form.addEventListener("input", function (event) {

    if (event.target.id === "comments") {
        charCount.textContent =
            `Characters: ${event.target.value.length}`;
    }
});

// Keyboard Event Example
form.addEventListener("keydown", function (event) {
    console.log(`Key Pressed: ${event.key}`);
});

// Mouseover Event Delegation
form.addEventListener("mouseover", function (event) {

    if (
        event.target.tagName === "INPUT" ||
        event.target.tagName === "TEXTAREA"
    ) {

        tooltip.textContent =
            event.target.dataset.tooltip;

        tooltip.style.display = "block";
        tooltip.style.left = event.pageX + 10 + "px";
        tooltip.style.top = event.pageY + 10 + "px";
    }
});

// Mouseout Event Delegation
form.addEventListener("mouseout", function (event) {

    if (
        event.target.tagName === "INPUT" ||
        event.target.tagName === "TEXTAREA"
    ) {
        tooltip.style.display = "none";
    }
});

// Mouse Movement Event
form.addEventListener("mousemove", function (event) {

    if (tooltip.style.display === "block") {
        tooltip.style.left = event.pageX + 10 + "px";
        tooltip.style.top = event.pageY + 10 + "px";
    }
});

// Form Submission
form.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const comments = document.getElementById("comments");

    let valid = true;

    document
        .querySelectorAll(".validation-message")
        .forEach(msg => msg.textContent = "");

    if (name.value.trim() === "") {
        name.nextElementSibling.textContent =
            "Name is required";
        valid = false;
    }

    if (email.value.trim() === "") {
        email.nextElementSibling.textContent =
            "Email is required";
        valid = false;
    }

    if (comments.value.trim() === "") {
        comments.parentElement
            .querySelector(".validation-message")
            .textContent = "Comments are required";
        valid = false;
    }

    if (!valid) return;

    const feedbackCard = document.createElement("div");
    feedbackCard.classList.add("feedback-card");

    feedbackCard.innerHTML = `
        <h3>${name.value}</h3>
        <p><strong>Email:</strong> ${email.value}</p>
        <p>${comments.value}</p>
    `;

    feedbackDisplay.appendChild(feedbackCard);

    form.reset();
    charCount.textContent = "Characters: 0";
});

// Prevent Background Clicks from Triggering Form Events
document.body.addEventListener("click", function () {
    console.log("Background clicked");
});

form.addEventListener("click", function (event) {
    event.stopPropagation();
});ß