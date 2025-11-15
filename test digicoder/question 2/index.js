document.getElementById('dob').max = new Date().toISOString().split('T')[0];

function calculateAge() {
  const dob = new Date(document.getElementById('dob').value);
  const today = new Date();
            
  if (!dob.getTime()) {
    alert('Please select a valid date of birth');
    return;
  }

  let ageYears = today.getFullYear() - dob.getFullYear();
  let ageMonths = today.getMonth() - dob.getMonth();
  let ageDays = today.getDate() - dob.getDate();

  if (ageDays < 0) {
    ageMonths--;
    const lastMonth = new Date(today.getFullYear(), today.getMonth(), 0);
    ageDays += lastMonth.getDate();
  }

  if (ageMonths < 0) {
    ageYears--;
    ageMonths += 12;
  }

  document.getElementById('result').style.display = 'block';
  document.getElementById('years').textContent = ageYears;
  document.getElementById('months').textContent = ageMonths;
  document.getElementById('days').textContent = ageDays;
}
