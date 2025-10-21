
/*----GALLERY----*/

function openImage(evt, cityName) {
  var i, tabcontent, tablinks;

  // Hides all tabcontent
  tabcontent = document.getElementsByClassName("tabcontent");
  for (i = 0; i < tabcontent.length; i++) {
    tabcontent[i].style.display = "none";
  }

  // Removes activefrom all buttons
  tablinks = document.getElementsByClassName("tablinks");
  for (i = 0; i < tablinks.length; i++) {
    tablinks[i].className = tablinks[i].className.replace(" active", "");
  }

  // Show selected tab and mark buttonas active
  document.getElementById(cityName).style.display = "block";
  evt.currentTarget.className += " active";
}

//opens the first tab automatcally
document.addEventListener("DOMContentLoaded", function () {
  document.querySelector(".tablinks").click();
});



/*----POP UP COMMENTS----*/

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");
  const allComments = document.getElementById("all_comments");
  const popup = document.getElementById("popup");

  // prevent page reload  
  form.addEventListener("submit", function (e) {
    e.preventDefault(); 

    // Get form values
    const name = document.getElementById("name").value.trim();
    const favChar = document.getElementById("favChar").value.trim();
    const Gtype = document.getElementById("Gtype").value.trim();
    const commentText = document.getElementById("subject").value.trim();

    if (commentText !== "") {
      // Add comment to the comment section
      const div = document.createElement("div");
      div.classList.add("comment");
      div.innerHTML = `<span>&#8220;</span> ${name} ${favChar} ${Gtype}: ${commentText} <span>&#8221;</span>`;
      allComments.appendChild(div);

      // Show popup
      popup.style.display = "block";

 
      // Reset form
      form.reset();
    }
  });
});

// Keep the existing function for the "Ok" button
function showPopup(show) {
  document.getElementById('popup').style.display = show ? 'block' : 'none';
}


