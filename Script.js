// script.js
const generateBtn = document.getElementById('generateBtn');
const nameInput = document.getElementById('nameInput');
const wishArea = document.getElementById('wishArea');
const wishText = document.getElementById('wishText');
const copyBtn = document.getElementById('copyBtn');

generateBtn.addEventListener('click', () => {
  const name = nameInput.value.trim();
  if(name === "") {
    alert("Please enter a name!");
    return;
  }
  wishText.textContent = `Happy Birthday, ${name}! 🎂❤️`;
  wishArea.classList.remove('hidden');
});

// Optional: copy wish text
copyBtn.addEventListener('click', () => {
  const temp = document.createElement('input');
  document.body.appendChild(temp);
  temp.value = window.location.href + `?name=${encodeURIComponent(nameInput.value)}`;
  temp.select();
  document.execCommand('copy');
  document.body.removeChild(temp);
  alert("Link copied! Send it to your friend 🎉");
});