(function(){
 const byId=id=>document.getElementById(id);
 const cleanName=value=>String(value||'').trim();
 function displayName(user,profile){
  const saved=cleanName(profile&& (profile.displayName||profile.name||profile.fullName));
  if(saved)return saved;
  const authName=cleanName(user.displayName);
  if(authName)return authName;
  const local=(user.email||'').split('@')[0]||'Almari User';
  return local.replace(/[._-]+/g,' ').replace(/\b\w/g,c=>c.toUpperCase());
 }
 function showMessage(message){const el=byId('profile-status');if(el)el.textContent=message}
 function fill(user,profile){
  const name=displayName(user,profile);
  const email=user.email||'';
  const initials=name.split(/\s+/).filter(Boolean).slice(0,2).map(x=>x[0].toUpperCase()).join('')||'?';
  if(byId('profile-name'))byId('profile-name').textContent=name;
  if(byId('profile-email'))byId('profile-email').textContent=email;
  if(byId('profile-avatar'))byId('profile-avatar').textContent=initials;
  if(byId('profile-email-field'))byId('profile-email-field').value=email;
  if(byId('profile-name-field'))byId('profile-name-field').value=name;
  if(byId('profile-uid-field'))byId('profile-uid-field').value=user.uid;
  if(byId('profile-verified-field'))byId('profile-verified-field').value=user.emailVerified?'Verified':'Not verified';
 }
 async function start(){
  try{
   const fb=await window.almariFirebaseReady;
   fb.auth.onAuthStateChanged(async user=>{
    if(!user){location.replace('login.html');return}
    showMessage('Loading your account details…');
    try{
     const snap=await fb.db.ref('users/'+user.uid).once('value');
     const profile=snap.val()||{};
     fill(user,profile);
     // Keep each account's profile data under its own Firebase UID.
     if(!profile.email)await fb.db.ref('users/'+user.uid).update({email:user.email||''});
     showMessage('');
    }catch(err){
     console.error('Could not load Almari profile:',err);
     fill(user,{});
     showMessage('Your signed-in account is shown. Some saved profile details could not be loaded.');
    }
   });
   const logout=byId('profile-logout');
   if(logout)logout.addEventListener('click',async()=>{
    logout.disabled=true;
    try{await fb.auth.signOut();location.replace('login.html')}
    catch(err){console.error('Almari logout failed:',err);showMessage('Could not log out. Please try again.');logout.disabled=false}
   });
  }catch(err){
   console.error('Almari profile initialization failed:',err);
   showMessage('Could not connect to Almari authentication. Please refresh and try again.');
  }
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();