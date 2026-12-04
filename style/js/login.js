const eye=document.getElementById('eye');
if(eye)eye.addEventListener('click',e=>{e.preventDefault();const p=document.getElementById('pw');if(p)p.type=p.type==='password'?'text':'password'});

const form=document.getElementById('f');
const signup=[...document.querySelectorAll('a')].find(a=>/Sign Up/i.test(a.textContent));
let createAccount=new URLSearchParams(location.search).get('mode')==='signup';
function renderAuthMode(){
 const b=form?.querySelector('button');
 const h=document.querySelector('.box h1');
 const nameWrap=document.getElementById('signup-name-wrap');
 const nameInput=document.getElementById('signup-name');
 if(nameWrap)nameWrap.hidden=!createAccount;
 if(nameInput)nameInput.required=createAccount;
 if(b)b.textContent=createAccount?'Create Account':'Login';
 if(signup)signup.textContent=createAccount?'Already registered? Login':'Sign Up';
 if(h)h.textContent=createAccount?'Create your Almari account':'Welcome Back';
}
if(signup)signup.addEventListener('click',e=>{e.preventDefault();createAccount=!createAccount;renderAuthMode()});
renderAuthMode();

function authErrorMessage(err){
 const code=err?.code||'';
 if(code==='auth/email-already-in-use')return 'This email already has an account. Please log in instead.';
 if(code==='auth/weak-password')return 'Choose a stronger password with at least 6 characters.';
 if(code==='auth/invalid-email')return 'Please enter a valid email address.';
 if(code==='auth/user-not-found')return 'No account found with this email. Please create an account first.';
 if(code==='auth/wrong-password'||code==='auth/invalid-credential')return 'Email or password is incorrect.';
 if(code==='auth/operation-not-allowed')return 'Email/password sign-in is disabled in Firebase. Enable it in Firebase Authentication > Sign-in method.';
 if(code==='auth/unauthorized-domain')return 'This website domain is not authorized in Firebase Authentication settings.';
 if(code==='auth/network-request-failed')return 'Network connection failed. Check your internet and try again.';
 if(code==='auth/too-many-requests')return 'Too many attempts. Please wait a little and try again.';
 return err?.message||'Authentication failed. Please try again.';
}

if(form)form.addEventListener('submit',async e=>{
 e.preventDefault();
 const email=form.querySelector('input[type=email]')?.value.trim();
 const password=document.getElementById('pw')?.value||'';
 const fullName=document.getElementById('signup-name')?.value.trim()||'';
 if(!email||!password){almariToast('Enter your email and password.');return}
 if(createAccount&&!fullName){almariToast('Enter your full name.');return}
 if(createAccount&&password.length<6){almariToast('Password must contain at least 6 characters.');return}
 const b=form.querySelector('button');
 if(b){b.disabled=true;b.textContent='Please wait…'}
 try{
  const fb=await window.almariFirebaseReady;
  const result=createAccount
   ?await fb.auth.createUserWithEmailAndPassword(email,password)
   :await fb.auth.signInWithEmailAndPassword(email,password);
  // Store each new customer's name under their own Firebase UID.
  if(createAccount&&fullName){
   try{await result.user.updateProfile({displayName:fullName})}catch(profileNameError){console.warn('Auth display name update skipped:',profileNameError)}
  }
  // Profile metadata is useful but must not block a successful Firebase Auth session.
  try{
   await fb.db.ref('users/'+result.user.uid).update({
    email:result.user.email||email,
    ...(createAccount&&fullName?{displayName:fullName}:{}),
    updatedAt:firebase.database.ServerValue.TIMESTAMP
   });
  }catch(profileError){console.warn('Almari profile metadata sync skipped:',profileError)}
  almariToast(createAccount?'Account created successfully.':'Login successful.');
  setTimeout(()=>location.href='profile.html',500);
 }catch(err){
  console.error('Almari authentication error:',err);
  almariToast(authErrorMessage(err));
 }finally{
  if(b){b.disabled=false;renderAuthMode()}
 }
});

document.querySelectorAll('.cols3 button').forEach(b=>b.addEventListener('click',()=>almariToast('Google/Facebook sign-in is not enabled yet. Use email and password.')));
