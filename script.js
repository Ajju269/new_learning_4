document.getElementById('gotoservices').addEventListener('click',function(){
    document.getElementById('serv').scrollIntoView(
        {
            behavior:'smooth',
            block:'start'
        });
});
let cart = [];

document.querySelectorAll('.but').forEach(btn => {
  btn.addEventListener('click', () => {
    const name = btn.dataset.name;
    const price = Number(btn.dataset.price);
    const icon = btn.querySelector('ion-icon');
    const text = btn.querySelector('.text');

    btn.classList.toggle('active');
    
    if (btn.classList.contains('active')) {
      cart.push({ name, price });
      icon.setAttribute('name', 'remove-circle-outline');
      text.textContent = 'Remove Item';
    } else {
      cart = cart.filter(item => item.name !== name);
      icon.setAttribute('name', 'add-circle-outline');
      text.textContent = 'Add Item';
    }

    updateCartUI();
  });
});

function updateCartUI() {
  const addedItems = document.getElementById('addedItems');
  const emptyRow = document.getElementById('emptyRow');
  const totalEl = document.getElementById('total');

  addedItems.querySelectorAll('tr:not(#emptyRow)').forEach(row => row.remove());

  if (cart.length === 0) {
    emptyRow.style.display = 'table-row';
    totalEl.textContent = '0.00';
    return;
  }

  emptyRow.style.display = 'none';

  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;

    const row = document.createElement('tr');
    row.innerHTML = `
      <td >${index + 1}</td>
      <td>${item.name}</td>
      <td class="price">₹${item.price.toFixed(2)}</td>
    `;
    addedItems.appendChild(row);
  });

  totalEl.textContent = total.toFixed(2);
}

document.addEventListener('DOMContentLoaded', () => {
    console.log("DOM loaded"); // debug step 1

    const submitBtn = document.getElementById('sub');
    if (!submitBtn) {
        console.error("Button with ID 'sub' not found!");
        return;
    }

    const errorBox = document.getElementById('formError');
    const errorText = document.getElementById('errorText');

    submitBtn.addEventListener('click', (e) => {
        e.preventDefault();
        console.log("Button clicked"); 

       
        if (typeof cart === 'undefined') {
            console.error("The variable 'cart' is not defined!");
            alert("System Error: Cart is missing.");
            return;
        }

        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('mail').value.trim();
        if(errorBox) errorBox.classList.remove('show');

  
        if (!name || !email || cart.length === 0) {
            let message = '';
            if (!name) message = 'Please enter your name';
            else if (!email) message = 'Please enter your email';
            else message = 'Please add at least one service';
            
           

            if(errorText) errorText.textContent = message;
            if(errorBox) errorBox.classList.add('show');
            return;
        }

        

        const items = cart.map(item => `${item.name} - ₹${item.price}`).join('\n');
        const total = cart.reduce((sum, item) => sum + item.price, 0);

     const successMsg = document.getElementById('successMsg');


        emailjs.send(
            "service_3v0kdfs",
            "template_uvshzjd",
            {
                customer_name: name,
                customer_email: email,
                items: items,
                total: total
            }
        )
        .then((response) => {
          successMsg.classList.add('show');
            console.log('SUCCESS', response.status, response.text);
            
            clearCart();  
            setTimeout(() => {
              console.log("Done")
    successMsg.classList.remove('show');
  }, 4000);   
          
        })
        .catch((error) => {
            console.error('FAILED', error);
            alert('Failed to send email. Check console for details.');
        });
    });
});
function clearCart() {
  cart = [];

  document.getElementById('addedItems').innerHTML = '';
  document.getElementById('total').textContent = '0.00';

  document.querySelectorAll('.but').forEach(btn => {
    btn.classList.remove('active');
    btn.querySelector('ion-icon').setAttribute('name', 'add-circle-outline');
    btn.querySelector('.text').textContent = 'Add Item';
  });

  document.getElementById('name').value = '';
  document.getElementById('mail').value = '';
  document.getElementById('phn').value='';

  const errorBox = document.getElementById('formError');
  if (errorBox) errorBox.classList.remove('show');
}
