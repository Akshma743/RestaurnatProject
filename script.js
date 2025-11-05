/* Shared JS for all pages */
document.addEventListener('DOMContentLoaded', () => {
  const year = new Date().getFullYear();
  document.querySelectorAll('[id^=year]').forEach(el => el.textContent = year);
});

/* --- Order & Login handling --- */
let loggedIn = false;
let currentItem = '';

function demoLogin(e){
  e && e.preventDefault();
  loggedIn = true;
  alert('Login successful (demo). Now can place orders.');
}

/* Open order popup */
function openPopup(item){
  if(!loggedIn){
    alert('Please login first to place an order.');
    window.location = 'menu.html';
    return;
  }
  currentItem = item;
  const popup = document.getElementById('popup');
  if(popup){
    document.getElementById('orderItem').innerText = 'Ordering: ' + item;
    popup.style.display = 'flex';
  } else {
    alert('Order popup not found on this page.');
  }
}
function closePopup(){
  document.querySelectorAll('.modal').forEach(m => m.style.display = 'none');
}
function closeModal(id){
  const el = document.getElementById(id);
  if(el) el.style.display = 'none';
}

function placeOrder(){
  const qty = document.getElementById('quantity') ? document.getElementById('quantity').value : '';
  const addr = document.getElementById('address') ? document.getElementById('address').value : '';
  if(!qty || !addr){ alert('Please fill quantity and address.'); return; }
  closePopup();
  const t = document.getElementById('thankyou');
  if(t){ t.style.display = 'flex'; setTimeout(()=> t.style.display = 'none',4000); }
}

/* --- Contact form --- */
function submitContact(e){
  e && e.preventDefault();
  const name = document.getElementById('cname').value || '';
  const email = document.getElementById('cemail').value || '';
  const mobile = document.getElementById('cmobile').value || '';
  const msg = document.getElementById('cmessage').value || '';
  if(!name || !email || !mobile || !msg){ alert('Please fill all contact fields.'); return; }
  alert('Thanks ' + name + '! Message received. We will contact soon.');
  document.getElementById('contactForm').reset();
}

/* --- Jobs apply flow --- */
let currentJob = null;
function openJobForm(jobTitle, salary, eligibility){
  currentJob = jobTitle;
  const form = document.getElementById('jobForm');
  if(!form){ alert('Job form not available on this page.'); return; }
  document.getElementById('jobTitle').innerText = 'Apply for: ' + jobTitle;
  document.getElementById('jobMeta').innerText = `${salary} • ${eligibility}`;
  form.style.display = 'flex';
}
function submitJobForm(){
  const name = document.getElementById('applicantName').value || '';
  const email = document.getElementById('applicantEmail').value || '';
  const address = document.getElementById('applicantAddress').value || '';
  const mobile = document.getElementById('applicantMobile').value || '';
  if(!name || !email || !address || !mobile){ alert('Please fill all fields.'); return; }

  // Close form
  closePopup();

  // Show job thankyou with a scheduled interview date (random nearby date)
  const td = document.getElementById('jobThankyou');
  if(td){
    // Choose a random date within next 14 days for interview
    const now = new Date();
    const daysToAdd = Math.floor(Math.random() * 14) + 3; // between 3 and 16 days from now
    const interview = new Date(now.getFullYear(), now.getMonth(), now.getDate() + daysToAdd);
    const options = { day: 'numeric', month: 'long', year: 'numeric' };
    document.getElementById('interviewDate').innerText = interview.toLocaleDateString('en-GB', options);
    td.style.display = 'flex';
    setTimeout(()=> td.style.display = 'none', 9000);
  } else {
    alert('Application submitted. We will contact you with interview details.');
  }

  // reset form fields
  ['applicantName','applicantEmail','applicantAddress','applicantMobile'].forEach(id => {
    const el = document.getElementById(id); if(el) el.value = '';
  });
}

/* Utility: if user clicks outside modal content, close modal */
window.addEventListener('click', (e) => {
  document.querySelectorAll('.modal').forEach(modal => {
    if(modal.style.display === 'flex' && e.target === modal) modal.style.display = 'none';
  });
});
