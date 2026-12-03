const admin=require("firebase-admin");
admin.initializeApp({credential:admin.credential.applicationDefault(),databaseURL:"https://almari-f7c28-default-rtdb.firebaseio.com"});
async function main(){const uid=process.argv[2];if(!uid){throw new Error("Usage: node set-admin.js FIREBASE_AUTH_UID")}await admin.auth().setCustomUserClaims(uid,{admin:true});await admin.database().ref("admins/"+uid).set(true);console.log("Admin claim granted to UID:",uid);process.exit(0)}
main().catch(e=>{console.error(e);process.exit(1)});
