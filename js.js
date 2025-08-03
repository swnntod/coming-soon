let button = document.getElementById('button');
let input = document.getElementById('input');
let error = document.getElementById('error');

function isValidEmail(email) {
  return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email);
}

button.addEventListener('click', function(e) {
  e.preventDefault();
  let value = input.value;
  if (isValidEmail(value)) {
    error.style.display = 'none';
    input.style.border = '1px solid hsl(209, 33%, 12%)';
  } else {
    error.style.display = 'block';
    input.style.border = '1px solid hsl(354, 100%, 66%)';
  }
});