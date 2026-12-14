/* =========================================================
   script.js  -  jQuery / JavaScript for the website
   Features:
     1. Highlight the current page in the navigation bar
     2. Mobile menu (hamburger) open / close
     3. Typing effect on the home page
     4. Reveal animation while scrolling
     5. Back-to-top button
     6. Show / hide project details (Resume page)
     7. Print button (Resume & Bio-data pages)
     8. Contact form validation
     9. Current year in footer
    10. Theme switch (Royal Purple <-> Maroon & Gold)
   ========================================================= */

// $(document).ready runs our code only after the page has fully loaded
$(document).ready(function () {

  /* ---------- 1. Highlight current page in navbar ---------- */
  // Get the file name of the current page, e.g. "resume.html"
  var currentPage = window.location.pathname.split("/").pop();
  if (currentPage === "") {
    currentPage = "index.html"; // home page when URL ends with "/"
  }
  // Add class "active" to the link whose href matches the page
  $(".nav-links a").each(function () {
    if ($(this).attr("href") === currentPage) {
      $(this).addClass("active");
    }
  });

  /* ---------- 2. Mobile menu toggle ---------- */
  $(".menu-toggle").click(function () {
    $(".nav-links").slideToggle(300);
  });

  /* ---------- 3. Typing effect (only runs if #typing exists) ---------- */
  var words = [
    "Computer Science Student",
    "Web Developer",
    "Python & Java Programmer",
    "Problem Solver"
  ];
  var wordIndex = 0;   // which word we are typing
  var charIndex = 0;   // which letter of that word
  var deleting = false;

  function typeEffect() {
    var word = words[wordIndex];

    if (deleting) {
      charIndex--;   // remove one letter
    } else {
      charIndex++;   // add one letter
    }
    $("#typing").text(word.substring(0, charIndex));

    var speed = deleting ? 50 : 100;

    if (!deleting && charIndex === word.length) {
      speed = 1500;          // pause when word is complete
      deleting = true;
    } else if (deleting && charIndex === 0) {
      deleting = false;
      wordIndex = (wordIndex + 1) % words.length; // next word
    }
    setTimeout(typeEffect, speed);
  }

  if ($("#typing").length) {
    typeEffect();
  }

  /* ---------- 4. Reveal elements while scrolling ---------- */
  function revealOnScroll() {
    var windowBottom = $(window).scrollTop() + $(window).height();
    $(".reveal").each(function () {
      // when the top of the element enters the screen, show it
      if ($(this).offset().top < windowBottom - 60) {
        $(this).addClass("show");
      }
    });
  }
  revealOnScroll();                    // run once on page load
  $(window).on("scroll", revealOnScroll);

  /* ---------- 5. Back-to-top button ---------- */
  $(window).on("scroll", function () {
    if ($(this).scrollTop() > 300) {
      $("#backToTop").fadeIn();
    } else {
      $("#backToTop").fadeOut();
    }
  });

  $("#backToTop").click(function () {
    $("html, body").animate({ scrollTop: 0 }, 600); // smooth scroll up
  });

  /* ---------- 6. Show / hide project details ---------- */
  $(".toggle-btn").click(function () {
    var details = $(this).prev(".project-details"); // list just before the button
    details.slideToggle(300);

    // change button text
    if ($(this).text() === "View details") {
      $(this).text("Hide details");
    } else {
      $(this).text("View details");
    }
  });

  /* ---------- 7. Print button ---------- */
  $("#printBtn").click(function () {
    window.print();
  });

  /* ---------- 8. Contact form validation ---------- */
  $("#contactForm").submit(function (event) {
    event.preventDefault(); // stop the page from reloading

    var name = $("#name").val().trim();
    var email = $("#email").val().trim();
    var message = $("#message").val().trim();
    var valid = true;

    $(".error").text(""); // clear old error messages

    if (name === "") {
      $("#nameError").text("Please enter your name.");
      valid = false;
    }

    // simple email pattern: something@something.something
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      $("#emailError").text("Please enter a valid email address.");
      valid = false;
    }

    if (message.length < 10) {
      $("#messageError").text("Message should be at least 10 characters.");
      valid = false;
    }

    if (valid) {
      // No server is used, so we just show a thank-you message
      $("#successMsg")
        .text("Thank you, " + name + "! Your message has been received.")
        .fadeIn();
      this.reset(); // clear the form
      setTimeout(function () {
        $("#successMsg").fadeOut();
      }, 4000);
    }
  });

  /* ---------- 9. Current year in footer ---------- */
  $("#year").text(new Date().getFullYear());

  /* ---------- 10. Theme switch ---------- */
  // localStorage remembers the chosen theme when you open another page.
  // try/catch: some browsers block localStorage, the button still works.
  try {
    if (localStorage.getItem("theme") === "maroon") {
      $("body").addClass("theme-maroon");
    }
  } catch (e) {}

  $("#themeBtn").click(function () {
    $("body").toggleClass("theme-maroon"); // add or remove the class

    var theme = $("body").hasClass("theme-maroon") ? "maroon" : "purple";
    try {
      localStorage.setItem("theme", theme);
    } catch (e) {}
  });
});
