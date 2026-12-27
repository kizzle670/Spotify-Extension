const https=require("https");

const USER_AGENT="Queueify/1.0 (https://github.com/kizzle670/Spotify-Extension)";
const sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms));
let musicBrainzQueue=Promise.resolve();
let musicBrainzNextRequestAt=0;

function getJson(url,headers={}){
 return new Promise((resolve,reject)=>{
  const req=https.get(url,{
   headers:{
    "User-Agent":USER_AGENT,
    "Accept":"application/json",
    ...headers
   },
   timeout:12000
  },res=>{
   let body="";
   res.setEncoding("utf8");
   res.on("data",chunk=>body+=chunk);
   res.on("end",()=>{
    if(res.statusCode!==200){
     const error=new Error("Metadata provider returned HTTP "+res.statusCode);
     error.statusCode=res.statusCode;
     return reject(error);
    }
    try{resolve(JSON.parse(body))}
    catch(e){reject(new Error("Metadata provider returned invalid JSON"))}
   });
  });
  req.on("timeout",()=>req.destroy(new Error("Metadata request timed out")));
  req.on("error",reject);
 });
}

function musicBrainzJson(url){
 const task=musicBrainzQueue.then(async()=>{
  const wait=Math.max(0,musicBrainzNextRequestAt-Date.now());
  if(wait)await sleep(wait);
  try{
   return await getJson(url);
  }finally{
   // MusicBrainz asks clients to average no more than one request per second per IP.
   musicBrainzNextRequestAt=Date.now()+1200;
  }
 });
 musicBrainzQueue=task.catch(()=>{});
 return task;
}

function normal(value){
 return (value||"").toLowerCase().normalize("NFD")
  .replace(/[\\u0300-\\u036f]/g,"")
  .replace(/[^a-z0-9]+/g," ").trim();
}

async function getMusicBrainzTags(name){
 const luceneName=name.replace(/[+\\-&|!(){}\\[\\]^"~*?:\\\\/]/g,"\\\\$&");
 const query=encodeURIComponent("artist:"+luceneName);
 const searchUrl="https://musicbrainz.org/ws/2/artist/?query="+query+"&fmt=json&limit=10";
 const search=await musicBrainzJson(searchUrl);
 const artists=Array.isArray(search.artists)?search.artists:[];
 const artist=artists.find(item=>normal(item.name)===normal(name))||artists[0];
 if(!artist||!artist.id)return {tags:[],artist:artist?.name||name,source:"MusicBrainz"};
 const detailUrl="https://musicbrainz.org/ws/2/artist/"+encodeURIComponent(artist.id)+"?inc=genres+tags&fmt=json";
 const detail=await musicBrainzJson(detailUrl);
 const weighted=new Map();
 for(const genre of detail.genres||[]){
  if(genre.name)weighted.set(genre.name,Math.max(weighted.get(genre.name)||0,Number(genre.count)||1));
 }
 for(const tag of detail.tags||[]){
  if(tag.name&&(Number(tag.count)||0)>0)weighted.set(tag.name,Math.max(weighted.get(tag.name)||0,Number(tag.count)||1));
 }
 const tags=[...weighted.entries()].sort((a,b)=>b[1]-a[1]).map(([tag])=>tag);
 return {tags,artist:detail.name||artist.name,source:"MusicBrainz"};
}

async function getDeezerTags(name){
 const search=await getJson("https://api.deezer.com/search/artist?q="+encodeURIComponent(name)+"&limit=10",{
  "User-Agent":USER_AGENT
 });
 const artists=search.data||[];
 const artist=artists.find(item=>normal(item.name)===normal(name))||artists[0];
 if(!artist)return {tags:[],artist:name,source:"Deezer"};
 const top=await getJson("https://api.deezer.com/artist/"+artist.id+"/top?limit=10",{"User-Agent":USER_AGENT});
 const albumIds=[...new Set((top.data||[]).map(track=>track.album?.id).filter(Boolean))].slice(0,6);
 const counts=new Map();
 for(const id of albumIds){
  try{
   const album=await getJson("https://api.deezer.com/album/"+id,{"User-Agent":USER_AGENT});
   for(const genre of album.genres?.data||[]){
    if(genre.name)counts.set(genre.name,(counts.get(genre.name)||0)+1);
   }
  }catch(error){
   // One inaccessible album should not discard genres collected from the others.
  }
 }
 const tags=[...counts.entries()].sort((a,b)=>b[1]-a[1]).map(([tag])=>tag);
 return {tags,artist:artist.name,source:"Deezer"};
}

module.exports=async(req,res)=>{
 res.setHeader("Cache-Control","public, s-maxage=86400, stale-while-revalidate=3600");
 res.setHeader("Content-Type","application/json");
 const name=typeof req.query.artist==="string"?req.query.artist.trim():"";
 if(!name||name.length>120)return res.status(400).json({error:"A valid artist name is required.",tags:[]});
 try{
  try{
   const result=await getMusicBrainzTags(name);
   if(result.tags.length)return res.status(200).json(result);
  }catch(error){
   // MusicBrainz may be unavailable or rate-limited; use the existing Deezer source as fallback.
  }
  const fallback=await getDeezerTags(name);
  return res.status(200).json(fallback);
 }catch(error){
  return res.status(502).json({error:"Genre lookup is temporarily unavailable. Please retry later.",tags:[],source:"MusicBrainz/Deezer"});
 }
};