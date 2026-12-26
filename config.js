// Work Sync connection. Both values are safe to be public: they only open what the database rules allow.
// Never put a key named "secret" or "service_role" in this file.
const WS_URL='https://janfhxtsepxtgzjlzrlj.supabase.co';
const WS_KEY='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImphbmZoeHRzZXB4dGd6amx6cmxqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODc5MzkyNzksImV4cCI6MjEwMzUxNTI3OX0.-kHDhEFDObOT4wLaE0A0Ci9hBOGqhsJLkIdwlscVUkk';

// headers identify the person: x-session-token after login, x-access-token for an attendance link
function wsClient(headers,onExpired){
  return supabase.createClient(WS_URL,WS_KEY,{
    auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false},
    global:{headers:headers||{},fetch:async(url,opt)=>{
      const r=await fetch(url,opt);
      if(onExpired&&r.status===401&&(await r.clone().text()).includes('session_expired'))onExpired();
      return r;
    }}
  });
}
