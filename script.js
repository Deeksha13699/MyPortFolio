
// JavaScript Welcome Message

function welcomeMessage() {
    alert("Welcome to my Personal Portfolio Website!");
}

// jQuery functionality

$(document).ready(function() {

    // Change heading color when clicked

    $("header h1").click(function() {
        $(this).css("color", "#00e0c6");
    });

    // Add hover effect to cards

    $(".card").hover(
        function() {
            $(this).css("transform", "scale(1.01)");
        },
        function() {
            $(this).css("transform", "scale(1)");
        }
    );

});
