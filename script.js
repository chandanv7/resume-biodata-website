// JavaScript and jQuery functionality shared by all pages
$(document).ready(function () {
  // Display the current year in the footer.
  $("#year").text(new Date().getFullYear());

  // Print the current page or save it as a PDF.
  $("#printButton").on("click", function () {
    window.print();
  });

  // Highlight the navigation link for the page currently being viewed.
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  $("nav a").each(function () {
    if ($(this).attr("href") === currentPage) {
      $(this).addClass("active");
    }
  });
});
