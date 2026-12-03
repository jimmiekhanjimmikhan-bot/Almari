importScripts("https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js");
firebase.initializeApp({
 apiKey:"AIzaSyDYPl0vUnY9xMJkhW_KAHJ1HlPDlQ7TdOo",
 authDomain:"almari-f7c28.firebaseapp.com",
 databaseURL:"https://almari-f7c28-default-rtdb.firebaseio.com",
 projectId:"almari-f7c28",
 storageBucket:"almari-f7c28.firebasestorage.app",
 messagingSenderId:"439667012083",
 appId:"1:439667012083:web:eb98a7ca0e906936d82286"
});
const messaging=firebase.messaging();
messaging.onBackgroundMessage(payload=>{
 const title=payload.notification?.title||"Almari";
 const options={body:payload.notification?.body||"You have a new update.",icon:"/logo.png",data:payload.data||{}};
 self.registration.showNotification(title,options);
});
self.addEventListener("notificationclick",event=>{
 event.notification.close();
 event.waitUntil(clients.openWindow("/"));
});
