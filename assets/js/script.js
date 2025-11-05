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
    event.preventDefault();

    const responseDiv = document.getElementById('response');
    const submitButton = this.querySelector('button[type="submit"]');
    
    // Disable button and show loading state
    submitButton.disabled = true;
    submitButton.textContent = 'Sending...';
    responseDiv.innerHTML = '<div class="alert alert-info">Sending your application...</div>';

    // Create FormData object
    const formData = new FormData(this);

    // Create AJAX request
    const xhr = new XMLHttpRequest();
    xhr.open('POST', 'send-email.php', true);

    xhr.onload = function () {
        // Re-enable button
        submitButton.disabled = false;
        submitButton.textContent = 'Submit';
        
        if (xhr.status === 200) {
            const response = xhr.responseText;
            
            if (response.includes('success')) {
                responseDiv.innerHTML = '<div class="alert alert-success">✓ Application submitted successfully! We will contact you soon.</div>';
                // Reset form on success
                document.getElementById('applicationForm').reset();
            } else {
                responseDiv.innerHTML = '<div class="alert alert-danger">✗ ' + response + '</div>';
            }
        } else {
            responseDiv.innerHTML = '<div class="alert alert-danger">✗ Failed to send application. Please try again</div>';
        }
    };

    xhr.onerror = function () {
        submitButton.disabled = false;
        submitButton.textContent = 'Submit';
        responseDiv.innerHTML = '<div class="alert alert-danger">✗ Network error. Please check your connection and try again.</div>';
    };

    xhr.send(formData);
});


  


})