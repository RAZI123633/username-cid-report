// Button ko pakarna
const checkBtn = document.getElementById("checkBtn");

// Button par event listener lagana
checkBtn.addEventListener('click', function() {

  // User ka input lena
  const username = document.getElementById("username").value;

  // Result display element
  const result = document.getElementById("result");

  // Real-world logic
  if (username === "") {
    result.innerText = "Chutiye, naam to likh!";
    alert("Ha tu ha chutiya");
  }  
  else if (username.length < 4) {
    result.innerText = "4 se zyada number mat daal!";
    alert("Ha chutiye apna nono ka size na dal");
  }
  else {
    result.innerText = "ZindABAD";
    alert("Shahzada ha tuo");
  }
});
