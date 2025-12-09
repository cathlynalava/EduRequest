function toggleFaq() {
  const panel = document.getElementById("faqPanel");
  if (panel.style.display === "block") {
    panel.style.display = "none";
  } else {
    panel.style.display = "block";
  }
}

// Request Now Button behavior
document.getElementById('requestNowBtn').addEventListener('click', function() {
  if(localStorage.getItem('loggedIn') === 'true') {
    // If logged in, go to request form
    window.location.href = 'rq.html';
  } else {
    // If not logged in, go to login page
    alert('Please login or register first.');
    window.location.href = 'login.html';
  }
});


document.getElementById('loginForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;

  // Example check (replace with real auth later)
  if(email && password) {
    // User successfully logged in
    localStorage.setItem('loggedIn', 'true');
    window.location.href = 'index.html'; // redirect to homepage
  } else {
    alert('Invalid login!');
  }
});

document.getElementById('logoutBtn').addEventListener('click', function() {
  localStorage.removeItem('loggedIn');
  alert('You have logged out.');
  window.location.href = 'login.html';
});

// Protect admin page
if(localStorage.getItem('loggedIn') !== 'true') {
  alert('Please login first!');
  window.location.href = 'login.html';
}

document.getElementById("requestForm").addEventListener("submit", function(e){
    e.preventDefault();

    // Get form values
    const name = this.studentName.value;
    const email = this.email.value;
    const documentType = this.documentType.value;
    const purpose = this.purpose.value;

    // Generate a unique request ID
    const requestId = 'RQ' + Math.floor(Math.random()*90000 + 10000);

    // Save request in localStorage (simulate backend)
    let requests = JSON.parse(localStorage.getItem('requests')) || {};
    requests[requestId] = {
        name,
        document: documentType,
        status: 'Processing',
        pickup: 'TBD',
        priority: 'Normal'
    };
    localStorage.setItem('requests', JSON.stringify(requests));

    // Show QR code
    document.getElementById('qrResult').innerHTML = '';
    new QRCode(document.getElementById('qrResult'), requestId);

    alert(`Request submitted! Your Request ID: ${requestId}`);
    this.reset();
});
