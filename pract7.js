

        function showMessage(){

            // Access element using DOM
            let msg = document.getElementById("message");

            // Change dynamic content
            msg.innerHTML =
            "Welcome! Current Time is: " + new Date().toLocaleTimeString();
        }

