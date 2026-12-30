import { router, json, error, requireAuth, requireAdminEmailAllowlist, db, storage } from '@appdeploy/sdk';
type Item={id:string;kind:string;title?:string;body?:string;page?:string;category?:string;imageUrl?:string;videoUrl?:string;linkUrl?:string;linkLabel?:string;status?:string;publishAt?:string;expiresAt?:string;settings?:Record<string,string>;name?:string;url?:string};
const T='irm_content';
const ADMIN_EMAILS=['innovativerealm01@gmail.com'];
const admin=[requireAuth(),requireAdminEmailAllowlist(ADMIN_EMAILS)];
const valid=(v:unknown)=>typeof v==='string'&&(v===''||/^https:\/\//i.test(v));
async function all(){const {items}=await db.list<Item>(T,{limit:100});return items;}
export const handler=router({
'GET /api/site-content':[async()=>{const a=await all(),now=Date.now(),v=a.filter(x=>x.status==='published'&&(!x.publishAt||Date.parse(x.publishAt)<=now)&&(!x.expiresAt||Date.parse(x.expiresAt)>=now));return json({announcements:v.filter(x=>x.kind==='announcement'),sections:v.filter(x=>x.kind==='section'),settings:v.find(x=>x.kind==='settings')?.settings||{}});} ],
'GET /api/admin/content':[...admin,async()=>json(await all())],
'POST /api/admin/content':[...admin,async({body})=>{const x=body as Item;if(!x?.id||!['announcement','section','settings','media'].includes(x.kind))return error('Invalid content',400);if(!valid(x.linkUrl||'')||!valid(x.imageUrl||'')||!valid(x.videoUrl||'')||!valid(x.url||''))return error('Links must use HTTPS',400);const [id]=await db.add(T,[{...x,updatedAt:new Date().toISOString()}]);return id?json({id}):error('Item already exists',409);} ],
'PUT /api/admin/content/:id':[...admin,async({params,body})=>{const [ok]=await db.tx.update(T,[{id:params.id,record:{...(body as Item),id:params.id,updatedAt:new Date().toISOString()}}],{patch:false});return ok?json({updated:true}):error('Not found',404);} ],
'DELETE /api/admin/content/:id':[...admin,async({params})=>{const [deleted]=await db.delete(T,[params.id]);return json({deleted});}],
'POST /api/admin/media':[...admin,async({body})=>{const x=body as {filename?:string;content?:string;contentType?:string};if(!x.content||!x.contentType)return error('File required',400);if(!/^(image\/(png|jpeg|webp|gif)|video\/(mp4|webm))$/.test(x.contentType))return error('Unsupported file type',400);if(x.content.length>12000000)return error('File too large',413);const path='media/'+Date.now()+'-'+(x.filename||'upload').replace(/[^a-zA-Z0-9._-]/g,'-');const [ok]=await storage.write([{path,content:x.content,contentType:x.contentType}]);if(!ok)return error('Upload failed',500);const [{url}]=await storage.url([path]);return json({path,url});}]
});