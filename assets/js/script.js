document.addEventListener("DOMContentLoaded", function () {

    const footerContact =document.querySelectorAll('.footer-item a');
    const modalTitle=document.querySelector('#modalTitle');
    const modalNum=document.querySelector('#modalNum');
  
    footerContact.forEach(contact=>{
        const nameValue=contact.textContent;

        contact.addEventListener("click",(e)=>{
            const telValue=e.target.id;
            modalTitle.textContent='';
            modalNum.textContent='';
            modalTitle.append(nameValue);
            modalNum.append(telValue);
        })
    });

       
    //   const advertModal = new bootstrap.Modal(document.querySelector('#advertModal'));
      
    //   console.log(advertModal)
    //   setTimeout(() => {
    //     advertModal.show();
    // }, 1000);
    
    document.getElementById('applicationForm').addEventListener('submit', function (event) {
        event.preventDefault(); // Prevent the form from submitting normally

        // Create a new FormData object to hold form data
        var formData = new FormData(this);

        // Create an AJAX request
        var xhr = new XMLHttpRequest();
        xhr.open('POST', 'send-email.php', true);

        // Define what happens on successful data submission
        xhr.onload = function () {
            if (xhr.status === 200) {
                // Display the response from the server
                document.getElementById('response').innerHTML = xhr.responseText;
            } else {
                // If it fails, display the error
                document.getElementById('response').innerHTML = 'Failed to send email. Status: ' + xhr.status;
            }
        };

        // Send the FormData via AJAX
        xhr.send(formData);

    });


  


})