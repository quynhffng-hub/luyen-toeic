/* ---------- Đăng nhập và lưu tiến độ lên mạng bằng Firebase (gói miễn phí) ----------
   Điền hai giá trị của dự án Firebase vào FIREBASE. Hai giá trị này được phép công khai: dữ liệu được bảo vệ
   bằng luật trong tệp firestore.rules, mỗi người chỉ đọc và ghi được phần của mình.
   Để trống thì trang ẩn phần đăng nhập và vẫn lưu trên trình duyệt như trước. */
const FIREBASE={apiKey:"AIzaSyAZyPsVZFEhmxkVJuVcqHv4D9VgWqWHm9g",projectId:"toeic-a0a66"};
const ACC=(()=>{
  const K="toeic-tk",{apiKey:key,projectId:pj}=FIREBASE,on=!!(key&&pj&&!window.claude?.use);
  let u=null,tok="",end=0,renew=null;
  try{const x=JSON.parse(localStorage.getItem(K));if(on&&x?.uid&&x.rt)u={uid:String(x.uid),email:String(x.email||""),rt:String(x.rt)}}catch{}
  const keep=()=>{try{u?localStorage.setItem(K,JSON.stringify(u)):localStorage.removeItem(K)}catch{}};
  const fail=(code,status=0)=>Object.assign(new Error(code),{code,status});
  async function call(url,opt){
    let r;try{r=await fetch(url,opt)}catch{throw fail("NETWORK")}
    const j=await r.json().catch(()=>({}));
    if(!r.ok)throw fail(String(j.error?.message||r.status).split(" ")[0],r.status);
    return j}
  const auth=(op,body)=>call(`https://identitytoolkit.googleapis.com/v1/accounts:${op}?key=${key}`,{method:"POST",headers:{"Content-Type":"application/json","X-Firebase-Locale":"vi"},body:JSON.stringify(body)});
  const enter=j=>{u={uid:j.localId,email:j.email||"",rt:j.refreshToken};tok=j.idToken;end=Date.now()+(+j.expiresIn-120)*1e3;keep()};
  const DEAD=/^(TOKEN_EXPIRED|USER_DISABLED|USER_NOT_FOUND|INVALID_REFRESH_TOKEN|MISSING_REFRESH_TOKEN)/;
  // Vé đăng nhập sống một giờ, hết hạn thì xin vé mới. Nhiều nơi gọi cùng lúc vẫn chỉ xin một lần
  async function token(){
    if(!u)throw fail("SIGNED_OUT");if(tok&&Date.now()<end)return tok;
    const me=u;return renew??=call(`https://securetoken.googleapis.com/v1/token?key=${key}`,{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:`grant_type=refresh_token&refresh_token=${encodeURIComponent(me.rt)}`})
      .then(j=>{if(u!==me)throw fail("SIGNED_OUT");u.rt=j.refresh_token;tok=j.id_token;end=Date.now()+(+j.expires_in-120)*1e3;keep();return tok})
      .catch(e=>{if(DEAD.test(e.code)&&u===me){out();throw fail("EXPIRED")}throw e}).finally(()=>renew=null)}
  const out=()=>{u=null;tok="";end=0;keep()};
  const base=`projects/${pj}/databases/(default)/documents`,api="https://firestore.googleapis.com/v1/",root=api+base+"/users/";
  async function db(path,opt={}){const t=await token();return call(path[0]==":"?api+base+path:root+u.uid+path,{...opt,headers:{Authorization:"Bearer "+t,"Content-Type":"application/json"}})}
  // Mỗi tài liệu giữ một chuỗi JSON (d) và giờ lưu (t). v là phiên bản để biết máy khác có vừa ghi đè không
  async function get(path=""){try{const j=await db(path);return{d:JSON.parse(j.fields?.d?.stringValue||"null"),v:j.updateTime}}catch(e){if(e.status==404)return null;throw e}}
  const put=async(path,o,v)=>{await token();return db(":commit",{method:"POST",body:JSON.stringify({writes:[{update:{name:`${base}/users/${u.uid}${path}`,fields:{d:{stringValue:JSON.stringify(o)},t:{integerValue:String(Date.now())}}},
    ...(v===undefined?{}:{currentDocument:v?{updateTime:v}:{exists:false}})}]})})};
  return{on,get user(){return u},get,put,out,
    signIn:async(email,password)=>enter(await auth("signInWithPassword",{email,password,returnSecureToken:true})),
    signUp:async(email,password)=>enter(await auth("signUp",{email,password,returnSecureToken:true})),
    reset:email=>auth("sendOobCode",{requestType:"PASSWORD_RESET",email}),
    // Xóa hẳn tài khoản: nhập lại mật khẩu, xóa dữ liệu trước rồi mới xóa tài khoản
    remove:async password=>{enter(await auth("signInWithPassword",{email:u.email,password,returnSecureToken:true}));
      for(;;){const j=await db("/sw?pageSize=100&mask.fieldPaths=t");if(!j.documents?.length)break;for(const x of j.documents)await db("/sw/"+x.name.split("/").pop(),{method:"DELETE"})}
      await db("",{method:"DELETE"});await auth("delete",{idToken:await token()});out()},
    works:{doc:id=>({get:async()=>{const r=await get("/sw/"+id);return{exists:!!r?.d,data:()=>r?.d}},set:o=>put("/sw/"+id,o)})},
    say:e=>({NETWORK:"Không kết nối được. Kiểm tra mạng rồi thử lại.",INVALID_LOGIN_CREDENTIALS:"Email hoặc mật khẩu chưa đúng.",INVALID_PASSWORD:"Email hoặc mật khẩu chưa đúng.",EMAIL_NOT_FOUND:"Email hoặc mật khẩu chưa đúng.",
      EMAIL_EXISTS:"Email này đã có tài khoản. Hãy chọn Đăng nhập.",INVALID_EMAIL:"Email chưa đúng, bạn kiểm tra lại nhé.",MISSING_EMAIL:"Bạn chưa nhập email.",MISSING_PASSWORD:"Bạn chưa nhập mật khẩu.",WEAK_PASSWORD:"Mật khẩu cần ít nhất 6 ký tự.",
      USER_DISABLED:"Tài khoản này đã bị khóa.",TOO_MANY_ATTEMPTS_TRY_LATER:"Bạn thử sai nhiều lần quá. Đợi vài phút rồi thử lại.",EXPIRED:"Phiên đăng nhập đã hết hạn. Hãy đăng nhập lại."})[e.code]||"Có lỗi khi kết nối tài khoản. Bạn thử lại sau nhé."}
})();
