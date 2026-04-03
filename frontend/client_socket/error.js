
export default{
    type:'error',
    execute: (e)=>{
        displayError(e.message);
    }
}

function displayError(msg){
    const errorPopUp = document.getElementById('errorPopUp');
    if (!errorPopUp) return console.log('errorPopUP not found');

    const errorMessage = document.createElement('div');
    errorMessage.classList.add('errorMessage');
    const errorMessageContent = document.createElement('p');
    errorMessageContent.textContent= msg;
    errorMessage.appendChild(errorMessageContent);
    errorPopUp.appendChild(errorMessage);
    setTimeout(()=>{
        errorMessage.classList.add('hide');
        setTimeout(() => errorMessage.remove(), 300);
    },5000);
}