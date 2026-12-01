function formatName(name) {
    return name.trim().toLowerCase()
        .split(/\s+/)
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
}

function createSlug(title) {
    return title.trim().toLowerCase()
        .replace(/[^a-z0-9\s-]/g, "")
        .replace(/\s+/g, "-");
}

function truncateText(text, limit = 20) {
    if (text.length > limit) {
        return `${text.slice(0, limit)}...`;
    }
    return text;
}

function maskEmail(email) {
    const parts = email.trim().split("@");

    if (parts.length !== 2 || !parts[0] || !parts[1]) {
        return "Invalid email";
    }

    return `${parts[0].charAt(0)}***@${parts[1]}`;
}

function showName() {
    const name = document.getElementById("name").value;
    document.getElementById("nameResult").textContent = formatName(name);
}

function showSlug() {
    const title = document.getElementById("title").value;
    document.getElementById("slugResult").textContent = createSlug(title);
}

function showText() {
    const text = document.getElementById("text").value;
    document.getElementById("textResult").textContent = truncateText(text);
}

function showEmail() {
    const email = document.getElementById("email").value;
    document.getElementById("emailResult").textContent = maskEmail(email);
}