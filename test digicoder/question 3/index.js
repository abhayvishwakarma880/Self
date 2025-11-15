 function validateForm() {
  // Clear previous errors
  document.querySelectorAll('.error').forEach(e => e.textContent = '');

  let isValid = true;

  // Name validation
  const name = document.getElementById('name').value;
  if (!/^[A-Za-z\s]{3,}$/.test(name)) {
      document.getElementById('nameError').textContent = 
          'Name must be at least 3 characters and contain only letters';
      isValid = false;
  }

  // DOB validation
  const dob = new Date(document.getElementById('dob').value);
  const today = new Date();
  const minAge = new Date(today.getFullYear() - 15, today.getMonth(), today.getDate());
  if (dob >= minAge) {
      document.getElementById('dobError').textContent = 
          'You must be at least 15 years old';
      isValid = false;
  }

  // Email validation
  const email = document.getElementById('email').value;
  if (!/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(email)) {
      document.getElementById('emailError').textContent = 
          'Invalid email format';
      isValid = false;
  }

  // Mobile validation
  const mobile = document.getElementById('mobile').value;
  if (!/^\d{10}$/.test(mobile)) {
      document.getElementById('mobileError').textContent = 
          'Mobile must be 10 digits';
      isValid = false;
  }

  // Password validation
  const password = document.getElementById('password').value;
  if (password.length < 8 || !/[A-Z]/.test(password) || !/[0-9]/.test(password)) {
      document.getElementById('passwordError').textContent = 
          'Password must be at least 8 characters with 1 uppercase letter and 1 number';
      isValid = false;
  }

  if (isValid) {
      submitForm();
  }

  return false;}
async function submitForm() {
  const formData = {
      name: document.getElementById('name').value,
      dob: document.getElementById('dob').value,
      category: document.getElementById('category').value,
      email: document.getElementById('email').value,
      mobile: document.getElementById('mobile').value,
      password: document.getElementById('password').value,
      college: document.getElementById('college').value,
      branch: document.getElementById('branch').value,
      year: document.getElementById('year').value
  };

  try {
      const response = await fetch('/register', {
          method: 'POST',
          headers: {
              'Content-Type': 'application/json',
          },
          body: JSON.stringify(formData)
      });

      if (response.ok) {
          alert('Registration successful!');
          document.getElementById('registrationForm').reset();
      } else {
          alert('Registration failed!');
      }
  } catch (error) {
      console.error('Error:', error);
      alert('An error occurred during registration');
  }}