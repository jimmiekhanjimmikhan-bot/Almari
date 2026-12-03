const form=document.getElementById('f');
if(form)form.addEventListener('submit',e=>{e.preventDefault();const email=form.querySelector('input[type=email]')?.value.trim();if(!email){almariToast('Enter your account email.');return}almariToast('Password reset is not available until a secure authentication backend is connected.')});
