const {onValueCreated}=require("firebase-functions/v2/database");
const {onRequest}=require("firebase-functions/v2/https");
const admin=require("firebase-admin");
admin.initializeApp();
const db=admin.database();
async function sendToUser(uid,title,body,data={}){
 const snap=await db.ref("deviceTokens/"+uid).get();
 if(!snap.exists())return;
 const tokens=Object.keys(snap.val()||{});
 if(!tokens.length)return;
 const message={notification:{title,body},data:Object.fromEntries(Object.entries(data).map(([k,v])=>[k,String(v)])),tokens};
 const result=await admin.messaging().sendEachForMulticast(message);
 const remove=[];
 result.responses.forEach((r,i)=>{if(!r.success&&["messaging/registration-token-not-registered","messaging/invalid-registration-token"].includes(r.error?.code))remove.push(tokens[i])});
 await Promise.all(remove.map(token=>db.ref("deviceTokens/"+uid+"/"+token).remove()));
}
exports.notifyNewMessage=onValueCreated("/messages/{uid}/{messageId}",async event=>{
 const message=event.data.val()||{};
 const uid=event.params.uid;
 const senderUid=message.senderUid;
 if(!senderUid)return;
 if(senderUid===uid){
  const admins=await db.ref("admins").get();
  const ids=Object.keys(admins.val()||{});
  await Promise.all(ids.filter(id=>id!==senderUid).map(id=>sendToUser(id,"New message on Almari",message.text||"You received a new message.",{type:"message",thread:uid})));
 }else{
  await sendToUser(uid,"New reply from Almari",message.text||"You received a new message.",{type:"message",thread:uid});
 }
});
exports.notifySiteUpdate=onValueCreated("/siteUpdates/{updateId}",async event=>{
 const update=event.data.val()||{};
 const tokens=await db.ref("deviceTokens").get();
 const users=Object.keys(tokens.val()||{});
 await Promise.all(users.map(uid=>sendToUser(uid,update.title||"Almari update",update.body||"There is a new update on Almari.",{type:"siteUpdate",id:event.params.updateId})));
});
exports.setAdminClaim=onRequest(async(req,res)=>{
 res.set("Access-Control-Allow-Origin","https://almari.pk");
 res.set("Access-Control-Allow-Methods","POST,OPTIONS");
 res.set("Access-Control-Allow-Headers","Content-Type,Authorization");
 if(req.method==="OPTIONS")return res.status(204).send("");
 if(req.method!=="POST")return res.status(405).send("Method not allowed");
 const authHeader=req.headers.authorization||"";
 try{
  const token=await admin.auth().verifyIdToken(authHeader.replace(/^Bearer /,""));
  const bootstrapUid=process.env.ADMIN_BOOTSTRAP_UID;
  if(!bootstrapUid||token.uid!==bootstrapUid)return res.status(403).send("Not allowed");
  const uid=String(req.body?.uid||"");
  if(!uid)return res.status(400).send("Missing uid");
  await admin.auth().setCustomUserClaims(uid,{admin:true});
  await db.ref("admins/"+uid).set(true);
  return res.json({ok:true});
 }catch(e){return res.status(401).send("Unauthorized");}
});
