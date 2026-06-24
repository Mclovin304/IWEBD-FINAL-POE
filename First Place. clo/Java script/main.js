$(document).ready(function() {

    $("nav a").hover(
        
        function() {
            $(this).css({
                "color", "#000000");
                "font-size": "20px"
            });
        },

        function() {
            $(this).css({
                "color": "white",
                "font-size": "16px"
            });
        }

    );

});