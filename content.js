getEmailText = () => {
    const emailBody = document.querySelector('.a3s');
    if (!emailBody) return null;
    return emailBody.innerText
}

console.log(getEmailText())