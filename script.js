const userInput = document.getElementById("date");
const result = document.getElementById("result");

// prevent selecting future dates
userInput.max = new Date().toISOString().split("T")[0];

function calculateAge(){
  if (!userInput.value) {
    alert("Please select your birthdate!");
    return;
  }

  let birthDate = new Date(userInput.value);
  let today = new Date();

  let d1 = birthDate.getDate();
  let m1 = birthDate.getMonth() + 1;
  let y1 = birthDate.getFullYear();

  let d2 = today.getDate();
  let m2 = today.getMonth() + 1;
  let y2 = today.getFullYear();

  let d3, m3, y3;
  y3 = y2 - y1;

  if (m2 >= m1) {
    m3 = m2 - m1;
  } else {
    y3--;
    m3 = 12 + m2 - m1;
  }

  if (d2 >= d1) {
    d3 = d2 - d1;
  } else {
    m3--;
    d3 = getDaysInMonth(y2, m2 - 1) + d2 - d1;
  }

  if (m3 < 0) {
    m3 = 11;
    y3--;
  }

  // extra features
  let zodiac = getZodiac(d1, m1);
  let nextBirthday = new Date(y2, m1 - 1, d1);
  if (nextBirthday < today) {
    nextBirthday.setFullYear(y2 + 1);
  }
  let daysLeft = Math.ceil((nextBirthday - today) / (1000 * 60 * 60 * 24));

  result.innerHTML = `
    🎉 You are <span>${y3}</span> years, <span>${m3}</span> months, and <span>${d3}</span> days old.
   
    <br>🎂 Your next birthday is in <span>${daysLeft}</span> days.
  `;
}

function getDaysInMonth(year, month) {
  return new Date(year, month, 0).getDate();
}

function getZodiac(day, month) {
  const zodiacSigns = [
    "Capricorn", "Aquarius", "Pisces", "Aries", "Taurus", "Gemini",
    "Cancer", "Leo", "Virgo", "Libra", "Scorpio", "Sagittarius", "Capricorn"
  ];
  const lastDay = [19,18,20,20,21,21,22,22,22,23,22,21];

  return day > lastDay[month - 1] ? zodiacSigns[month] : zodiacSigns[month - 1];
}

// force calendar open when clicking input
userInput.addEventListener("click", function () {
  if (this.showPicker) this.showPicker();
});
