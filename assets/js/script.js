document.addEventListener("DOMContentLoaded", function () {
    const footerContact =document.querySelectorAll('.footer-item a');
    const modalTitle=document.querySelector('#modalTitle');
    const modalNum=document.querySelector('#modalNum');
  
  
      console.log(modalTitle.textContent)
  
    footerContact.forEach(contact=>{
        const nameValue=contact.textContent;
                
        contact.addEventListener("click",(e)=>{
            const telValue=e.target.id;
            modalTitle.textContent='';
            modalNum.textContent='';
            modalTitle.append(nameValue);
            modalNum.append(telValue);
        })
    })
})