      const form = document.getElementById("contactForm");

      form.addEventListener("submit", function (event) {
        const name_variable = document.getElementById("name").value.trim();
        const email_variable = document.getElementById("email").value.trim();
         const phone_variable = document.getElementById("phone").value.trim();

          const web_variable = document.getElementById("web").value.trim();
        if (name_variable === "" || email_variable === "" || phone_variable === "" || web_variable === "") {
          alert("Please fill in all fields.");
          event.preventDefault(); // stop submit
        } else {
          alert("Form submitted successfully!");
        }
      });