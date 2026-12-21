const $ = selector => document.querySelector(selector);

document.querySelectorAll('[data-buy]').forEach(button => {
  button.addEventListener('click', () => {
    $('#buy-message').textContent = button.dataset.buy + ' was added to the demo cart.';
  });
});

$('#login-form').addEventListener('submit', event => {
  event.preventDefault();
  $('#login-message').textContent = 'Welcome back! This is a form-validation demo.';
});

$('#task-form').addEventListener('submit', event => {
  event.preventDefault();
  const input = $('#task-input');
  const item = document.createElement('li');
  const label = document.createElement('span');
  const remove = document.createElement('button');
  label.textContent = input.value.trim();
  remove.textContent = 'Remove';
  remove.className = 'delete-task';
  remove.type = 'button';
  remove.addEventListener('click', () => item.remove());
  item.append(label, remove);
  $('#task-list').append(item);
  event.target.reset();
  input.focus();
});

let total = 0;
document.querySelectorAll('[data-price]').forEach(button => {
  button.addEventListener('click', () => {
    const price = Number(button.dataset.price);
    total += price;
    const row = document.createElement('li');
    row.innerHTML = '<span>' + button.dataset.item + '</span><b>₹' + price + '</b>';
    $('#cart-list').append(row);
    $('#cart-total').textContent = total;
  });
});
$('#clear-cart').addEventListener('click', () => {
  $('#cart-list').replaceChildren();
  total = 0;
  $('#cart-total').textContent = '0';
});

const dialog = $('#welcome-dialog');
$('#open-modal').addEventListener('click', () => dialog.showModal());
$('.dialog-close').addEventListener('click', () => dialog.close());
$('.dialog-dismiss').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});

$('#search-input').addEventListener('input', event => {
  const query = event.target.value.toLowerCase();
  [...$('#student-rows').rows].forEach(row => {
    row.hidden = !row.textContent.toLowerCase().includes(query);
  });
});

$('#theme-toggle').addEventListener('click', () => {
  document.body.classList.toggle('dark');
  $('#theme-toggle').textContent = document.body.classList.contains('dark') ? 'Use light mode' : 'Toggle dark mode';
});