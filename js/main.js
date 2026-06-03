// Mobile menu toggle
const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

if (menuBtn) {
  menuBtn.addEventListener("click", function () {
    navMenu.classList.toggle("show");
  });
}

// jQuery gallery filter
$(document).ready(function () {
  $(".filter-btn").click(function () {
    const filterValue = $(this).attr("data-filter");

    $(".filter-btn").removeClass("active");
    $(this).addClass("active");

    if (filterValue === "all") {
      $(".gallery-item").fadeIn(400);
    } else {
      $(".gallery-item").hide();
      $("." + filterValue).fadeIn(400);
    }
  });

  // AJAX booking form submission
  $("#bookingForm").submit(function (event) {
    event.preventDefault();

    $("#formMessage").text("Sending your booking...");

    $.ajax({
      url: "php/booking.php",
      type: "POST",
      data: $(this).serialize(),
      success: function (response) {
        $("#formMessage").text(response);
        $("#bookingForm")[0].reset();
      },
      error: function () {
        $("#formMessage").text("Something went wrong. Please try again.");
      }
    });
  });
});