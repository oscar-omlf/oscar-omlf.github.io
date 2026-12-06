const emailAddress = document.querySelector('#contact-address');
const copyEmail = document.querySelector('#copy-email');
const contactStatus = document.querySelector('#contact-status');

copyEmail.hidden = false;
copyEmail.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(emailAddress.textContent.trim());
    contactStatus.textContent = 'Email address copied.';
  } catch {
    const selection = window.getSelection();
    const emailRange = document.createRange();
    emailRange.selectNodeContents(emailAddress);
    selection?.removeAllRanges();
    selection?.addRange(emailRange);
    contactStatus.textContent = 'Copy the email address above.';
  }
});
