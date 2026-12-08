console.log("Sanjana Portfolio Loaded!");

// Certificate image click feature
document.addEventListener("DOMContentLoaded", function () {

    const certificates = document.querySelectorAll(
        ".certificate-card img"
    );

    certificates.forEach(function (image) {

        image.style.cursor = "pointer";

        image.addEventListener("click", function () {

            window.open(image.src, "_blank");

        });

    });

});