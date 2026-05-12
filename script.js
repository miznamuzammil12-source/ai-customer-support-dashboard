const replies = [
  "Hello, thank you for contacting us. I understand your issue and I will review the details immediately to help you resolve it as soon as possible.",

  "Thank you for reaching out. I have checked your request and I will guide you through the next steps clearly so we can solve this issue quickly.",

  "Hi, I understand that this issue is important. I will check your account details and update you with the correct solution shortly.",

  "Thank you for your patience. I am reviewing your ticket now and will provide an accurate update as soon as the issue is verified."
];

function generateReply() {
  const aiText = document.getElementById("aiText");
  const randomIndex = Math.floor(Math.random() * replies.length);
  aiText.textContent = replies[randomIndex];
}

const searchInput = document.getElementById("searchInput");
const conversations = document.querySelectorAll(".conversation");

searchInput.addEventListener("input", function () {
  const searchValue = searchInput.value.toLowerCase();

  conversations.forEach(function (conversation) {
    const data = conversation.getAttribute("data-name").toLowerCase();

    if (data.includes(searchValue)) {
      conversation.style.display = "grid";
    } else {
      conversation.style.display = "none";
    }
  });
});