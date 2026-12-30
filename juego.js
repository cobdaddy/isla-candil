(()=>{var sg=Object.create;var Au=Object.defineProperty;var rg=Object.getOwnPropertyDescriptor;var ag=Object.getOwnPropertyNames;var og=Object.getPrototypeOf,cg=Object.prototype.hasOwnProperty;var lg=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}},Fo=(n,e)=>{for(var t in e)Au(n,t,{get:e[t],enumerable:!0})},ug=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of ag(e))!cg.call(n,s)&&s!==t&&Au(n,s,{get:()=>e[s],enumerable:!(i=rg(e,s))||i.enumerable});return n};var Cd=(n,e,t)=>(t=n!=null?sg(og(n)):{},ug(e||!n||!n.__esModule?Au(t,"default",{value:n,enumerable:!0}):t,n));var $f=lg((K2,Xf)=>{"use strict";var ae={};ae.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)};ae.localCName=ae.generateIdentifier();ae.splitLines=function(n){return n.trim().split(`
`).map(e=>e.trim())};ae.splitSections=function(n){return n.split(`
m=`).map((t,i)=>(i>0?"m="+t:t).trim()+`\r
`)};ae.getDescription=function(n){let e=ae.splitSections(n);return e&&e[0]};ae.getMediaSections=function(n){let e=ae.splitSections(n);return e.shift(),e};ae.matchPrefix=function(n,e){return ae.splitLines(n).filter(t=>t.indexOf(e)===0)};ae.parseCandidate=function(n){let e;n.indexOf("a=candidate:")===0?e=n.substring(12).split(" "):e=n.substring(10).split(" ");let t={foundation:e[0],component:{1:"rtp",2:"rtcp"}[e[1]]||e[1],protocol:e[2].toLowerCase(),priority:parseInt(e[3],10),ip:e[4],address:e[4],port:parseInt(e[5],10),type:e[7]};for(let i=8;i<e.length;i+=2)switch(e[i]){case"raddr":t.relatedAddress=e[i+1];break;case"rport":t.relatedPort=parseInt(e[i+1],10);break;case"tcptype":t.tcpType=e[i+1];break;case"ufrag":t.ufrag=e[i+1],t.usernameFragment=e[i+1];break;default:t[e[i]]===void 0&&(t[e[i]]=e[i+1]);break}return t};ae.writeCandidate=function(n){let e=[];e.push(n.foundation);let t=n.component;t==="rtp"?e.push(1):t==="rtcp"?e.push(2):e.push(t),e.push(n.protocol.toUpperCase()),e.push(n.priority),e.push(n.address||n.ip),e.push(n.port);let i=n.type;return e.push("typ"),e.push(i),i!=="host"&&n.relatedAddress&&n.relatedPort!==void 0&&(e.push("raddr"),e.push(n.relatedAddress),e.push("rport"),e.push(n.relatedPort)),n.tcpType&&n.protocol.toLowerCase()==="tcp"&&(e.push("tcptype"),e.push(n.tcpType)),(n.usernameFragment||n.ufrag)&&(e.push("ufrag"),e.push(n.usernameFragment||n.ufrag)),"candidate:"+e.join(" ")};ae.parseIceOptions=function(n){return n.substring(14).split(" ")};ae.parseRtpMap=function(n){let e=n.substring(9).split(" "),t={payloadType:parseInt(e.shift(),10)};return e=e[0].split("/"),t.name=e[0],t.clockRate=parseInt(e[1],10),t.channels=e.length===3?parseInt(e[2],10):1,t.numChannels=t.channels,t};ae.writeRtpMap=function(n){let e=n.payloadType;n.preferredPayloadType!==void 0&&(e=n.preferredPayloadType);let t=n.channels||n.numChannels||1;return"a=rtpmap:"+e+" "+n.name+"/"+n.clockRate+(t!==1?"/"+t:"")+`\r
`};ae.parseExtmap=function(n){let e=n.substring(9).split(" ");return{id:parseInt(e[0],10),direction:e[0].indexOf("/")>0?e[0].split("/")[1]:"sendrecv",uri:e[1],attributes:e.slice(2).join(" ")}};ae.writeExtmap=function(n){return"a=extmap:"+(n.id||n.preferredId)+(n.direction&&n.direction!=="sendrecv"?"/"+n.direction:"")+" "+n.uri+(n.attributes?" "+n.attributes:"")+`\r
`};ae.parseFmtp=function(n){let e={},t=n.substring(n.indexOf(" ")+1).split(";");for(let i=0;i<t.length;i++){let[s,...r]=t[i].trim().split("=");e[s.trim()]=r.length?r.join("="):void 0}return e};ae.writeFmtp=function(n){let e="",t=n.payloadType;if(n.preferredPayloadType!==void 0&&(t=n.preferredPayloadType),n.parameters&&Object.keys(n.parameters).length){let i=[];Object.keys(n.parameters).forEach(s=>{n.parameters[s]!==void 0?i.push(s+"="+n.parameters[s]):i.push(s)}),e+="a=fmtp:"+t+" "+i.join(";")+`\r
`}return e};ae.parseRtcpFb=function(n){let e=n.substring(n.indexOf(" ")+1).split(" ");return{type:e.shift(),parameter:e.join(" ")}};ae.writeRtcpFb=function(n){let e="",t=n.payloadType;return n.preferredPayloadType!==void 0&&(t=n.preferredPayloadType),n.rtcpFeedback&&n.rtcpFeedback.length&&n.rtcpFeedback.forEach(i=>{e+="a=rtcp-fb:"+t+" "+i.type+(i.parameter&&i.parameter.length?" "+i.parameter:"")+`\r
`}),e};ae.parseSsrcMedia=function(n){let e=n.indexOf(" "),t={ssrc:parseInt(n.substring(7,e),10)},i=n.indexOf(":",e);return i>-1?(t.attribute=n.substring(e+1,i),t.value=n.substring(i+1)):t.attribute=n.substring(e+1),t};ae.parseSsrcGroup=function(n){let e=n.substring(13).split(" ");return{semantics:e.shift(),ssrcs:e.map(t=>parseInt(t,10))}};ae.getMid=function(n){let e=ae.matchPrefix(n,"a=mid:")[0];if(e)return e.substring(6)};ae.parseFingerprint=function(n){let e=n.substring(14).split(" ");return{algorithm:e[0].toLowerCase(),value:e[1].toUpperCase()}};ae.getDtlsParameters=function(n,e){return{role:"auto",fingerprints:ae.matchPrefix(n+e,"a=fingerprint:").map(ae.parseFingerprint)}};ae.writeDtlsParameters=function(n,e){let t="a=setup:"+e+`\r
`;return n.fingerprints.forEach(i=>{t+="a=fingerprint:"+i.algorithm+" "+i.value+`\r
`}),t};ae.parseCryptoLine=function(n){let e=n.substring(9).split(" ");return{tag:parseInt(e[0],10),cryptoSuite:e[1],keyParams:e[2],sessionParams:e.slice(3)}};ae.writeCryptoLine=function(n){return"a=crypto:"+n.tag+" "+n.cryptoSuite+" "+(typeof n.keyParams=="object"?ae.writeCryptoKeyParams(n.keyParams):n.keyParams)+(n.sessionParams?" "+n.sessionParams.join(" "):"")+`\r
`};ae.parseCryptoKeyParams=function(n){if(n.indexOf("inline:")!==0)return null;let e=n.substring(7).split("|");return{keyMethod:"inline",keySalt:e[0],lifeTime:e[1],mkiValue:e[2]?e[2].split(":")[0]:void 0,mkiLength:e[2]?e[2].split(":")[1]:void 0}};ae.writeCryptoKeyParams=function(n){return n.keyMethod+":"+n.keySalt+(n.lifeTime?"|"+n.lifeTime:"")+(n.mkiValue&&n.mkiLength?"|"+n.mkiValue+":"+n.mkiLength:"")};ae.getCryptoParameters=function(n,e){return ae.matchPrefix(n+e,"a=crypto:").map(ae.parseCryptoLine)};ae.getIceParameters=function(n,e){let t=ae.matchPrefix(n+e,"a=ice-ufrag:")[0],i=ae.matchPrefix(n+e,"a=ice-pwd:")[0];return t&&i?{usernameFragment:t.substring(12),password:i.substring(10)}:null};ae.writeIceParameters=function(n){let e="a=ice-ufrag:"+n.usernameFragment+`\r
a=ice-pwd:`+n.password+`\r
`;return n.iceLite&&(e+=`a=ice-lite\r
`),e};ae.parseRtpParameters=function(n){let e={codecs:[],headerExtensions:[],fecMechanisms:[],rtcp:[]},i=ae.splitLines(n)[0].split(" ");e.profile=i[2];for(let r=3;r<i.length;r++){let a=i[r],o=ae.matchPrefix(n,"a=rtpmap:"+a+" ")[0];if(o){let c=ae.parseRtpMap(o),l=ae.matchPrefix(n,"a=fmtp:"+a+" ");switch(c.parameters=l.length?ae.parseFmtp(l[0]):{},c.rtcpFeedback=ae.matchPrefix(n,"a=rtcp-fb:"+a+" ").map(ae.parseRtcpFb),e.codecs.push(c),c.name.toUpperCase()){case"RED":case"ULPFEC":e.fecMechanisms.push(c.name.toUpperCase());break;default:break}}}ae.matchPrefix(n,"a=extmap:").forEach(r=>{e.headerExtensions.push(ae.parseExtmap(r))});let s=ae.matchPrefix(n,"a=rtcp-fb:* ").map(ae.parseRtcpFb);return e.codecs.forEach(r=>{s.forEach(a=>{r.rtcpFeedback.find(c=>c.type===a.type&&c.parameter===a.parameter)||r.rtcpFeedback.push(a)})}),e};ae.writeRtpDescription=function(n,e){let t="";t+="m="+n+" ",t+=e.codecs.length>0?"9":"0",t+=" "+(e.profile||"UDP/TLS/RTP/SAVPF")+" ",t+=e.codecs.map(s=>s.preferredPayloadType!==void 0?s.preferredPayloadType:s.payloadType).join(" ")+`\r
`,t+=`c=IN IP4 0.0.0.0\r
`,t+=`a=rtcp:9 IN IP4 0.0.0.0\r
`,e.codecs.forEach(s=>{t+=ae.writeRtpMap(s),t+=ae.writeFmtp(s),t+=ae.writeRtcpFb(s)});let i=0;return e.codecs.forEach(s=>{s.maxptime>i&&(i=s.maxptime)}),i>0&&(t+="a=maxptime:"+i+`\r
`),e.headerExtensions&&e.headerExtensions.forEach(s=>{t+=ae.writeExtmap(s)}),t};ae.parseRtpEncodingParameters=function(n){let e=[],t=ae.parseRtpParameters(n),i=t.fecMechanisms.indexOf("RED")!==-1,s=t.fecMechanisms.indexOf("ULPFEC")!==-1,r=ae.matchPrefix(n,"a=ssrc:").map(u=>ae.parseSsrcMedia(u)).filter(u=>u.attribute==="cname"),a=r.length>0&&r[0].ssrc,o,c=ae.matchPrefix(n,"a=ssrc-group:FID").map(u=>u.substring(17).split(" ").map(f=>parseInt(f,10)));c.length>0&&c[0].length>1&&c[0][0]===a&&(o=c[0][1]),t.codecs.forEach(u=>{if(u.name.toUpperCase()==="RTX"&&u.parameters.apt){let h={ssrc:a,codecPayloadType:parseInt(u.parameters.apt,10)};a&&o&&(h.rtx={ssrc:o}),e.push(h),i&&(h=JSON.parse(JSON.stringify(h)),h.fec={ssrc:a,mechanism:s?"red+ulpfec":"red"},e.push(h))}}),e.length===0&&a&&e.push({ssrc:a});let l=ae.matchPrefix(n,"b=");return l.length&&(l[0].indexOf("b=TIAS:")===0?l=parseInt(l[0].substring(7),10):l[0].indexOf("b=AS:")===0?l=parseInt(l[0].substring(5),10)*1e3*.95-2e3*8:l=void 0,e.forEach(u=>{u.maxBitrate=l})),e};ae.parseRtcpParameters=function(n){let e={},t=ae.matchPrefix(n,"a=ssrc:").map(r=>ae.parseSsrcMedia(r)).filter(r=>r.attribute==="cname")[0];t&&(e.cname=t.value,e.ssrc=t.ssrc);let i=ae.matchPrefix(n,"a=rtcp-rsize");e.reducedSize=i.length>0,e.compound=i.length===0;let s=ae.matchPrefix(n,"a=rtcp-mux");return e.mux=s.length>0,e};ae.writeRtcpParameters=function(n){let e="";return n.reducedSize&&(e+=`a=rtcp-rsize\r
`),n.mux&&(e+=`a=rtcp-mux\r
`),n.ssrc!==void 0&&n.cname&&(e+="a=ssrc:"+n.ssrc+" cname:"+n.cname+`\r
`),e};ae.parseMsid=function(n){let e,t=ae.matchPrefix(n,"a=msid:");if(t.length===1)return e=t[0].substring(7).split(" "),{stream:e[0],track:e[1]};let i=ae.matchPrefix(n,"a=ssrc:").map(s=>ae.parseSsrcMedia(s)).filter(s=>s.attribute==="msid");if(i.length>0)return e=i[0].value.split(" "),{stream:e[0],track:e[1]}};ae.parseSctpDescription=function(n){let e=ae.parseMLine(n),t=ae.matchPrefix(n,"a=max-message-size:"),i;t.length>0&&(i=parseInt(t[0].substring(19),10)),isNaN(i)&&(i=65536);let s=ae.matchPrefix(n,"a=sctp-port:");if(s.length>0)return{port:parseInt(s[0].substring(12),10),protocol:e.fmt,maxMessageSize:i};let r=ae.matchPrefix(n,"a=sctpmap:");if(r.length>0){let a=r[0].substring(10).split(" ");return{port:parseInt(a[0],10),protocol:a[1],maxMessageSize:i}}};ae.writeSctpDescription=function(n,e){let t=[];return n.protocol!=="DTLS/SCTP"?t=["m="+n.kind+" 9 "+n.protocol+" "+e.protocol+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctp-port:"+e.port+`\r
`]:t=["m="+n.kind+" 9 "+n.protocol+" "+e.port+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctpmap:"+e.port+" "+e.protocol+` 65535\r
`],e.maxMessageSize!==void 0&&t.push("a=max-message-size:"+e.maxMessageSize+`\r
`),t.join("")};ae.generateSessionId=function(){return Math.random().toString().substr(2,22)};ae.writeSessionBoilerplate=function(n,e,t){let i,s=e!==void 0?e:2;return n?i=n:i=ae.generateSessionId(),`v=0\r
o=`+(t||"thisisadapterortc")+" "+i+" "+s+` IN IP4 127.0.0.1\r
s=-\r
t=0 0\r
`};ae.getDirection=function(n,e){let t=ae.splitLines(n);for(let i=0;i<t.length;i++)switch(t[i]){case"a=sendrecv":case"a=sendonly":case"a=recvonly":case"a=inactive":return t[i].substring(2);default:}return e?ae.getDirection(e):"sendrecv"};ae.getKind=function(n){return ae.splitLines(n)[0].split(" ")[0].substring(2)};ae.isRejected=function(n){return n.split(" ",2)[1]==="0"};ae.parseMLine=function(n){let t=ae.splitLines(n)[0].substring(2).split(" ");return{kind:t[0],port:parseInt(t[1],10),protocol:t[2],fmt:t.slice(3).join(" ")}};ae.parseOLine=function(n){let t=ae.matchPrefix(n,"o=")[0].substring(2).split(" ");return{username:t[0],sessionId:t[1],sessionVersion:parseInt(t[2],10),netType:t[3],addressType:t[4],address:t[5]}};ae.isValidSDP=function(n){if(typeof n!="string"||n.length===0)return!1;let e=ae.splitLines(n);for(let t=0;t<e.length;t++)if(e[t].length<2||e[t].charAt(1)!=="=")return!1;return!0};typeof Xf=="object"&&(Xf.exports=ae)});var ap=0,rh=1,op=2;var Bs=1,cp=2,Br=3,ds=0,$t=1,Dn=2,zs=0,zr=1,ah=2,oh=3,ch=4,lp=5;var ks=100,up=101,hp=102,fp=103,dp=104,pp=200,mp=201,gp=202,_p=203,lh=204,uh=205,xp=206,vp=207,yp=208,Mp=209,bp=210,Sp=211,Tp=212,Ep=213,Ap=214,pc=0,mc=1,gc=2,Tr=3,_c=4,xc=5,vc=6,yc=7,Xc=0,wp=1,Cp=2,bi=0,hh=1,fh=2,dh=3,ph=4,mh=5,gh=6,_h=7;var xh=300,Yi=301,ps=302,Ha=303,Wa=304,Mc=1e3,gi=1001,bc=1002,Tt=1003,$c=1004;var vh=1005;var gn=1006,Rp=1007;var Vs=1008;var Mn=1009,yh=1010,Mh=1011,kr=1012,Yc=1013,ai=1014,xn=1015,oi=1016,jc=1017,Zc=1018,Gs=1020,bh=35902,Sh=35899,Th=1021,Eh=1022,ci=1023,xi=1026,Si=1027,Vr=1028,Jc=1029,ms=1030,Kc=1031;var Qc=1033,qa=33776,Xa=33777,$a=33778,Ya=33779,el=35840,tl=35841,nl=35842,il=35843,sl=36196,rl=37492,al=37496,ol=37488,cl=37489,ja=37490,ll=37491,ul=37808,hl=37809,fl=37810,dl=37811,pl=37812,ml=37813,gl=37814,_l=37815,xl=37816,vl=37817,yl=37818,Ml=37819,bl=37820,Sl=37821,Tl=36492,El=36494,Al=36495,wl=36283,Cl=36284,Za=36285,Rl=36286;var ya=2300,Sc=2301,fc=2302,Ku=2303,Qu=2400,eh=2401,th=2402;var Pp=3200;var Ja=0,Ip=1,ji="",mn="srgb",Ma="srgb-linear",ba="linear",mt="srgb";var dc=7680;var Lp=519,Dp=512,Np=513,Up=514,Ah=515,Fp=516,Op=517,wh=518,Ch=519,Rh=35044;var Ph="300 es",Vn=2e3,Er=2001;function hg(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var fg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(fg.Float16Array=Float16Array);function dg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Sa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Bp(){let n=Sa("canvas");return n.style.display="block",n}var Rd={},Ar=null;function Ta(...n){let e="THREE."+n.shift();Ar?Ar("log",e,...n):console.log(e,...n)}function zp(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ge(...n){n=zp(n);let e="THREE."+n.shift();if(Ar)Ar("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Oe(...n){n=zp(n);let e="THREE."+n.shift();if(Ar)Ar("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function _i(...n){let e=n.join(" ");e in Rd||(Rd[e]=!0,Ge(...n))}function kp(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Vp={[pc]:pc,[gc]:vc,[_c]:_c,[Tr]:xc,[mc]:mc,[vc]:gc,[yc]:yc,[xc]:Tr},vi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var wu=Math.PI/180,Tc=180/Math.PI;function Hs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]+"-"+cn[e&255]+cn[e>>8&255]+"-"+cn[e>>16&15|64]+cn[e>>24&255]+"-"+cn[t&63|128]+cn[t>>8&255]+"-"+cn[t>>16&255]+cn[t>>24&255]+cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]).toLowerCase()}function ct(n,e,t){return Math.max(e,Math.min(t,n))}function pg(n,e){return(n%e+e)%e}function Cu(n,e,t){return(1-t)*n+t*e}function Pl(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Il(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Gp(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Il(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Hp(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Il(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Uh=class Uh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Uh.prototype.isVector2=!0;var Ne=Uh,Gn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],l=i[s+1],u=i[s+2],h=i[s+3],f=r[a+0],d=r[a+1],g=r[a+2],_=r[a+3];if(h!==_||c!==f||l!==d||u!==g){let m=c*f+l*d+u*g+h*_;m<0&&(f=-f,d=-d,g=-g,_=-_,m=-m);let p=1-o;if(m<.9995){let v=Math.acos(m),E=Math.sin(v);p=Math.sin(p*v)/E,o=Math.sin(o*v)/E,c=c*p+f*o,l=l*p+d*o,u=u*p+g*o,h=h*p+_*o}else{c=c*p+f*o,l=l*p+d*o,u=u*p+g*o,h=h*p+_*o;let v=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=v,l*=v,u*=v,h*=v}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],u=i[s+3],h=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return e[t]=o*g+u*h+c*d-l*f,e[t+1]=c*g+u*f+l*h-o*d,e[t+2]=l*g+u*d+o*f-c*h,e[t+3]=u*g-o*h-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),u=o(s/2),h=o(r/2),f=c(i/2),d=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"YZX":this._x=f*u*h+l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h-f*d*g;break;case"XZY":this._x=f*u*h-l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h+f*d*g;break;default:Ge("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=i+o+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(i>o&&i>h){let d=2*Math.sqrt(1+i-o-h);this._w=(u-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>h){let d=2*Math.sqrt(1+o-i-h);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-i-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-i*l,this._z=r*u+a*l+i*c-s*o,this._w=a*u-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Fh=class Fh{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Pd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Pd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*i),u=2*(o*t-r*s),h=2*(r*i-a*t);return this.x=t+c*l+a*h-o*u,this.y=i+c*u+o*l-r*h,this.z=s+c*h+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ru.copy(this).projectOnVector(e),this.sub(Ru)}reflect(e){return this.sub(Ru.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Fh.prototype.isVector3=!0;var L=Fh,Ru=new L,Pd=new Gn,Oh=class Oh{constructor(e,t,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l)}set(e,t,i,s,r,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],u=i[4],h=i[7],f=i[2],d=i[5],g=i[8],_=s[0],m=s[3],p=s[6],v=s[1],E=s[4],T=s[7],A=s[2],b=s[5],x=s[8];return r[0]=a*_+o*v+c*A,r[3]=a*m+o*E+c*b,r[6]=a*p+o*T+c*x,r[1]=l*_+u*v+h*A,r[4]=l*m+u*E+h*b,r[7]=l*p+u*T+h*x,r[2]=f*_+d*v+g*A,r[5]=f*m+d*E+g*b,r[8]=f*p+d*T+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-i*r*u+i*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=u*a-o*l,f=o*c-u*r,d=l*r-a*c,g=t*h+i*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=h*_,e[1]=(s*l-u*i)*_,e[2]=(o*i-s*a)*_,e[3]=f*_,e[4]=(u*t-s*c)*_,e[5]=(s*r-o*t)*_,e[6]=d*_,e[7]=(i*c-l*t)*_,e[8]=(a*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return _i("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Pu.makeScale(e,t)),this}rotate(e){return _i("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Pu.makeRotation(-e)),this}translate(e,t){return _i("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Pu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Oh.prototype.isMatrix3=!0;var He=Oh,Pu=new He,Id=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ld=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function mg(){let n={enabled:!0,workingColorSpace:Ma,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===mt&&(s.r=Gi(s.r),s.g=Gi(s.g),s.b=Gi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===mt&&(s.r=Sr(s.r),s.g=Sr(s.g),s.b=Sr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ji?ba:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ma]:{primaries:e,whitePoint:i,transfer:ba,toXYZ:Id,fromXYZ:Ld,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:mn},outputColorSpaceConfig:{drawingBufferColorSpace:mn}},[mn]:{primaries:e,whitePoint:i,transfer:mt,toXYZ:Id,fromXYZ:Ld,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:mn}}}),n}var ot=mg();function Gi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Sr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var rr,Ec=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{rr===void 0&&(rr=Sa("canvas")),rr.width=e.width,rr.height=e.height;let s=rr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=rr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Sa("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Gi(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Gi(t[i]/255)*255):t[i]=Gi(t[i]);return{data:t,width:e.width,height:e.height}}else return Ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},gg=0,wr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:gg++}),this.uuid=Hs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Iu(s[a].image)):r.push(Iu(s[a]))}else r=Iu(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Iu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ec.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ge("Texture: Unable to serialize Texture."),{})}var _g=0,Lu=new L,_n=class n extends vi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=gi,s=gi,r=gn,a=Vs,o=ci,c=Mn,l=n.DEFAULT_ANISOTROPY,u=ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_g++}),this.uuid=Hs(),this.name="",this.source=new wr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ne(0,0),this.repeat=new Ne(1,1),this.center=new Ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Lu).x}get height(){return this.source.getSize(Lu).y}get depth(){return this.source.getSize(Lu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ge(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ge(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==xh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Mc:e.x=e.x-Math.floor(e.x);break;case gi:e.x=e.x<0?0:1;break;case bc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Mc:e.y=e.y-Math.floor(e.y);break;case gi:e.y=e.y<0?0:1;break;case bc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=xh;_n.DEFAULT_ANISOTROPY=1;var Bh=class Bh{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ct(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(l+1)/2,T=(d+1)/2,A=(p+1)/2,b=(u+f)/4,x=(h+_)/4,S=(g+m)/4;return E>T&&E>A?E<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(E),s=b/i,r=x/i):T>A?T<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),i=b/s,r=S/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=x/r,s=S/r),this.set(i,s,r,t),this}let v=Math.sqrt((m-g)*(m-g)+(h-_)*(h-_)+(f-u)*(f-u));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(h-_)/v,this.z=(f-u)/v,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Bh.prototype.isVector4=!0;var yt=Bh,Ac=class extends vi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new yt(0,0,e,t),this.scissorTest=!1,this.viewport=new yt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new _n({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:gn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new wr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rn=class extends Ac{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ea=class extends _n{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var wc=class extends _n{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var qc=class qc{constructor(e,t,i,s,r,a,o,c,l,u,h,f,d,g,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l,u,h,f,d,g,_,m)}set(e,t,i,s,r,a,o,c,l,u,h,f,d,g,_,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qc().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/ar.setFromMatrixColumn(e,0).length(),r=1/ar.setFromMatrixColumn(e,1).length(),a=1/ar.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=a*u,d=a*h,g=o*u,_=o*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=d+g*l,t[5]=f-_*l,t[9]=-o*c,t[2]=_-f*l,t[6]=g+d*l,t[10]=a*c}else if(e.order==="YXZ"){let f=c*u,d=c*h,g=l*u,_=l*h;t[0]=f+_*o,t[4]=g*o-d,t[8]=a*l,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=d*o-g,t[6]=_+f*o,t[10]=a*c}else if(e.order==="ZXY"){let f=c*u,d=c*h,g=l*u,_=l*h;t[0]=f-_*o,t[4]=-a*h,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*u,t[9]=_-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let f=a*u,d=a*h,g=o*u,_=o*h;t[0]=c*u,t[4]=g*l-d,t[8]=f*l+_,t[1]=c*h,t[5]=_*l+f,t[9]=d*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let f=a*c,d=a*l,g=o*c,_=o*l;t[0]=c*u,t[4]=_-f*h,t[8]=g*h+d,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=d*h+g,t[10]=f-_*h}else if(e.order==="XZY"){let f=a*c,d=a*l,g=o*c,_=o*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+_,t[5]=a*u,t[9]=d*h-g,t[2]=g*h-d,t[6]=o*u,t[10]=_*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(xg,e,vg)}lookAt(e,t,i){let s=this.elements;return wn.subVectors(e,t),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),ts.crossVectors(i,wn),ts.lengthSq()===0&&(Math.abs(i.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),ts.crossVectors(i,wn)),ts.normalize(),Oo.crossVectors(wn,ts),s[0]=ts.x,s[4]=Oo.x,s[8]=wn.x,s[1]=ts.y,s[5]=Oo.y,s[9]=wn.y,s[2]=ts.z,s[6]=Oo.z,s[10]=wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],u=i[1],h=i[5],f=i[9],d=i[13],g=i[2],_=i[6],m=i[10],p=i[14],v=i[3],E=i[7],T=i[11],A=i[15],b=s[0],x=s[4],S=s[8],P=s[12],C=s[1],z=s[5],V=s[9],F=s[13],W=s[2],U=s[6],B=s[10],D=s[14],$=s[3],k=s[7],X=s[11],re=s[15];return r[0]=a*b+o*C+c*W+l*$,r[4]=a*x+o*z+c*U+l*k,r[8]=a*S+o*V+c*B+l*X,r[12]=a*P+o*F+c*D+l*re,r[1]=u*b+h*C+f*W+d*$,r[5]=u*x+h*z+f*U+d*k,r[9]=u*S+h*V+f*B+d*X,r[13]=u*P+h*F+f*D+d*re,r[2]=g*b+_*C+m*W+p*$,r[6]=g*x+_*z+m*U+p*k,r[10]=g*S+_*V+m*B+p*X,r[14]=g*P+_*F+m*D+p*re,r[3]=v*b+E*C+T*W+A*$,r[7]=v*x+E*z+T*U+A*k,r[11]=v*S+E*V+T*B+A*X,r[15]=v*P+E*F+T*D+A*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],d=e[14],g=e[3],_=e[7],m=e[11],p=e[15],v=c*d-l*f,E=o*d-l*h,T=o*f-c*h,A=a*d-l*u,b=a*f-c*u,x=a*h-o*u;return t*(_*v-m*E+p*T)-i*(g*v-m*A+p*b)+s*(g*E-_*A+p*x)-r*(g*T-_*b+m*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],u=e[10];return t*(a*u-o*l)-i*(r*u-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],d=e[11],g=e[12],_=e[13],m=e[14],p=e[15],v=t*o-i*a,E=t*c-s*a,T=t*l-r*a,A=i*c-s*o,b=i*l-r*o,x=s*l-r*c,S=u*_-h*g,P=u*m-f*g,C=u*p-d*g,z=h*m-f*_,V=h*p-d*_,F=f*p-d*m,W=v*F-E*V+T*z+A*C-b*P+x*S;if(W===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/W;return e[0]=(o*F-c*V+l*z)*U,e[1]=(s*V-i*F-r*z)*U,e[2]=(_*x-m*b+p*A)*U,e[3]=(f*b-h*x-d*A)*U,e[4]=(c*C-a*F-l*P)*U,e[5]=(t*F-s*C+r*P)*U,e[6]=(m*T-g*x-p*E)*U,e[7]=(u*x-f*T+d*E)*U,e[8]=(a*V-o*C+l*S)*U,e[9]=(i*C-t*V-r*S)*U,e[10]=(g*b-_*T+p*v)*U,e[11]=(h*T-u*b-d*v)*U,e[12]=(o*P-a*z-c*S)*U,e[13]=(t*z-i*P+s*S)*U,e[14]=(_*E-g*A-m*v)*U,e[15]=(u*A-h*E+f*v)*U,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+i,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,h=o+o,f=r*l,d=r*u,g=r*h,_=a*u,m=a*h,p=o*h,v=c*l,E=c*u,T=c*h,A=i.x,b=i.y,x=i.z;return s[0]=(1-(_+p))*A,s[1]=(d+T)*A,s[2]=(g-E)*A,s[3]=0,s[4]=(d-T)*b,s[5]=(1-(f+p))*b,s[6]=(m+v)*b,s[7]=0,s[8]=(g+E)*x,s[9]=(m-v)*x,s[10]=(1-(f+_))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=ar.set(s[0],s[1],s[2]).length(),o=ar.set(s[4],s[5],s[6]).length(),c=ar.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ei.copy(this);let l=1/a,u=1/o,h=1/c;return ei.elements[0]*=l,ei.elements[1]*=l,ei.elements[2]*=l,ei.elements[4]*=u,ei.elements[5]*=u,ei.elements[6]*=u,ei.elements[8]*=h,ei.elements[9]*=h,ei.elements[10]*=h,t.setFromRotationMatrix(ei),i.x=a,i.y=o,i.z=c,this}makePerspective(e,t,i,s,r,a,o=Vn,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(i-s),f=(t+e)/(t-e),d=(i+s)/(i-s),g,_;if(c)g=r/(a-r),_=a*r/(a-r);else if(o===Vn)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Er)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Vn,c=!1){let l=this.elements,u=2/(t-e),h=2/(i-s),f=-(t+e)/(t-e),d=-(i+s)/(i-s),g,_;if(c)g=1/(a-r),_=a/(a-r);else if(o===Vn)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===Er)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};qc.prototype.isMatrix4=!0;var gt=qc,ar=new L,ei=new gt,xg=new L(0,0,0),vg=new L(1,1,1),ts=new L,Oo=new L,wn=new L,Dd=new gt,Nd=new Gn,ri=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ct(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ct(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ct(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Dd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Dd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Nd.setFromEuler(this),this.setFromQuaternion(Nd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ri.DEFAULT_ORDER="XYZ";var Aa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},yg=0,Ud=new L,or=new Gn,Oi=new gt,Bo=new L,ha=new L,Mg=new L,bg=new Gn,Fd=new L(1,0,0),Od=new L(0,1,0),Bd=new L(0,0,1),zd={type:"added"},Sg={type:"removed"},cr={type:"childadded",child:null},Du={type:"childremoved",child:null},Nu=!0,Uu=!0,Gt=class n extends vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yg++}),this.uuid=Hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new L,t=new ri,i=new Gn,s=new L(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new gt},normalMatrix:{value:new He}}),this.matrix=new gt,this.matrixWorld=new gt,this.matrixAutoUpdate=Nu,this.matrixWorldAutoUpdate=Uu,this.matrixWorldNeedsUpdate=!1,this.layers=new Aa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return or.setFromAxisAngle(e,t),this.quaternion.multiply(or),this}rotateOnWorldAxis(e,t){return or.setFromAxisAngle(e,t),this.quaternion.premultiply(or),this}rotateX(e){return this.rotateOnAxis(Fd,e)}rotateY(e){return this.rotateOnAxis(Od,e)}rotateZ(e){return this.rotateOnAxis(Bd,e)}translateOnAxis(e,t){return Ud.copy(e).applyQuaternion(this.quaternion),this.position.add(Ud.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Fd,e)}translateY(e){return this.translateOnAxis(Od,e)}translateZ(e){return this.translateOnAxis(Bd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Oi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Bo.copy(e):Bo.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ha.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oi.lookAt(ha,Bo,this.up):Oi.lookAt(Bo,ha,this.up),this.quaternion.setFromRotationMatrix(Oi),s&&(Oi.extractRotation(s.matrixWorld),or.setFromRotationMatrix(Oi),this.quaternion.premultiply(or.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Oe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(zd),cr.child=e,this.dispatchEvent(cr),cr.child=null):Oe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Sg),Du.child=e,this.dispatchEvent(Du),Du.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(zd),cr.child=e,this.dispatchEvent(cr),cr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ha,e,Mg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ha,bg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return _i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Nu}static set DEFAULT_MATRIX_AUTO_UPDATE(e){_i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Nu=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return _i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Uu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){_i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Uu=e}};Gt.DEFAULT_UP=new L(0,1,0);var nn=class extends Gt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Tg={type:"move"},Cr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new nn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new nn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new nn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,i),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Tg)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new nn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Wp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ti={h:0,s:0,l:0},Is={h:0,s:0,l:0};function Fu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ue=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=ot.workingColorSpace){return this.r=e,this.g=t,this.b=i,ot.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=ot.workingColorSpace){if(e=pg(e,1),t=ct(t,0,1),i=ct(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Fu(a,r,e+1/3),this.g=Fu(a,r,e),this.b=Fu(a,r,e-1/3)}return ot.colorSpaceToWorking(this,s),this}setStyle(e,t=mn){function i(r){r!==void 0&&parseFloat(r)<1&&Ge("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ge("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ge("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mn){let i=Wp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ge("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Gi(e.r),this.g=Gi(e.g),this.b=Gi(e.b),this}copyLinearToSRGB(e){return this.r=Sr(e.r),this.g=Sr(e.g),this.b=Sr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mn){return ot.workingToColorSpace(ln.copy(this),e),Math.round(ct(ln.r*255,0,255))*65536+Math.round(ct(ln.g*255,0,255))*256+Math.round(ct(ln.b*255,0,255))}getHexString(e=mn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(ln.copy(this),t);let i=ln.r,s=ln.g,r=ln.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let h=a-o;switch(l=u<=.5?h/(a+o):h/(2-a-o),a){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(ln.copy(this),t),e.r=ln.r,e.g=ln.g,e.b=ln.b,e}getStyle(e=mn){ot.workingToColorSpace(ln.copy(this),e);let t=ln.r,i=ln.g,s=ln.b;return e!==mn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ti),this.setHSL(ti.h+e,ti.s+t,ti.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ti),e.getHSL(Is),ti.s===0&&(ti.h=Is.h),Is.s===0&&(Is.h=ti.h);let i=Cu(ti.h,Is.h,t),s=Cu(ti.s,Is.s,t),r=Cu(ti.l,Is.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new Ue;Ue.NAMES=Wp;var Rr=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ue(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},yi=class extends Gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ri,this.environmentIntensity=1,this.environmentRotation=new ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ni=new L,Bi=new L,Ou=new L,zi=new L,lr=new L,ur=new L,kd=new L,Bu=new L,zu=new L,ku=new L,Vu=new yt,Gu=new yt,Hu=new yt,Pr=class n{constructor(e=new L,t=new L,i=new L){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ni.subVectors(e,t),s.cross(ni);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){ni.subVectors(s,t),Bi.subVectors(i,t),Ou.subVectors(e,t);let a=ni.dot(ni),o=ni.dot(Bi),c=ni.dot(Ou),l=Bi.dot(Bi),u=Bi.dot(Ou),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(l*c-o*u)*f,g=(a*u-o*c)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,zi)===null?!1:zi.x>=0&&zi.y>=0&&zi.x+zi.y<=1}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,zi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,zi.x),c.addScaledVector(a,zi.y),c.addScaledVector(o,zi.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return Vu.setScalar(0),Gu.setScalar(0),Hu.setScalar(0),Vu.fromBufferAttribute(e,t),Gu.fromBufferAttribute(e,i),Hu.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Vu,r.x),a.addScaledVector(Gu,r.y),a.addScaledVector(Hu,r.z),a}static isFrontFacing(e,t,i,s){return ni.subVectors(i,t),Bi.subVectors(e,t),ni.cross(Bi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ni.subVectors(this.c,this.b),Bi.subVectors(this.a,this.b),ni.cross(Bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;lr.subVectors(s,i),ur.subVectors(r,i),Bu.subVectors(e,i);let c=lr.dot(Bu),l=ur.dot(Bu);if(c<=0&&l<=0)return t.copy(i);zu.subVectors(e,s);let u=lr.dot(zu),h=ur.dot(zu);if(u>=0&&h<=u)return t.copy(s);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),t.copy(i).addScaledVector(lr,a);ku.subVectors(e,r);let d=lr.dot(ku),g=ur.dot(ku);if(g>=0&&d<=g)return t.copy(r);let _=d*l-c*g;if(_<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(i).addScaledVector(ur,o);let m=u*g-d*h;if(m<=0&&h-u>=0&&d-g>=0)return kd.subVectors(r,s),o=(h-u)/(h-u+(d-g)),t.copy(s).addScaledVector(kd,o);let p=1/(m+_+f);return a=_*p,o=f*p,t.copy(i).addScaledVector(lr,a).addScaledVector(ur,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Hn=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ii.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ii.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ii.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ii):ii.fromBufferAttribute(r,a),ii.applyMatrix4(e.matrixWorld),this.expandByPoint(ii);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),zo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),zo.copy(i.boundingBox)),zo.applyMatrix4(e.matrixWorld),this.union(zo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ii),ii.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(fa),ko.subVectors(this.max,fa),hr.subVectors(e.a,fa),fr.subVectors(e.b,fa),dr.subVectors(e.c,fa),!Wu(Eg,hr,fr,dr,ko)))return!1;ns.subVectors(fr,hr),is.subVectors(dr,fr),Ls.subVectors(hr,dr);let t=[0,-ns.z,ns.y,0,-is.z,is.y,0,-Ls.z,Ls.y,ns.z,0,-ns.x,is.z,0,-is.x,Ls.z,0,-Ls.x,-ns.y,ns.x,0,-is.y,is.x,0,-Ls.y,Ls.x,0];return Wu(t,hr,fr,dr,ko)?(Vo.crossVectors(ns,is),t=[Vo.x,Vo.y,Vo.z],Wu(t,hr,fr,dr,ko)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ii).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ii).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ki),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ki=[new L,new L,new L,new L,new L,new L,new L,new L],ii=new L,zo=new Hn,hr=new L,fr=new L,dr=new L,ns=new L,is=new L,Ls=new L,fa=new L,ko=new L,Vo=new L,Ds=new L,Eg=[1,0,0,0,1,0,0,0,1];function Wu(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ds.fromArray(n,r);let o=s.x*Math.abs(Ds.x)+s.y*Math.abs(Ds.y)+s.z*Math.abs(Ds.z),c=e.dot(Ds),l=t.dot(Ds),u=i.dot(Ds);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var zt=new L,Go=new Ne,Ag=0,Vt=class extends vi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ag++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Rh,this.updateRanges=[],this.gpuType=xn,this.version=0,this._normalizationScale=e!==void 0?Il(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Go.fromBufferAttribute(this,t),Go.applyMatrix3(e),this.setXY(t,Go.x,Go.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix3(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Gp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Hp(e,this.array)}};var Ir=class extends Vt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Lr=class extends Vt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ht=class extends Vt{constructor(e,t,i){super(new Float32Array(e),t,i)}},wg=new Hn,da=new L,qu=new L,rs=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):wg.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;da.subVectors(e,this.center);let t=da.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(da,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(qu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(da.copy(e.center).add(qu)),this.expandByPoint(da.copy(e.center).sub(qu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Cg=0,kn=new gt,Xu=new Gt,pr=new L,Cn=new Hn,pa=new Hn,pi=new L,Ho=new L,Wo=new L,Kt=class n extends vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cg++}),this.uuid=Hs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hg(e)?Lr:Ir)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new He().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return kn.makeRotationFromQuaternion(e),this.applyMatrix4(kn),this}rotateX(e){return kn.makeRotationX(e),this.applyMatrix4(kn),this}rotateY(e){return kn.makeRotationY(e),this.applyMatrix4(kn),this}rotateZ(e){return kn.makeRotationZ(e),this.applyMatrix4(kn),this}translate(e,t,i){return kn.makeTranslation(e,t,i),this.applyMatrix4(kn),this}scale(e,t,i){return kn.makeScale(e,t,i),this.applyMatrix4(kn),this}lookAt(e){return Xu.lookAt(e),Xu.updateMatrix(),this.applyMatrix4(Xu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pr).negate(),this.translate(pr.x,pr.y,pr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ht(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Oe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Cn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ho.addVectors(this.boundingBox.min,Cn.min),Wo.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(Ho),this.boundingBox.expandByPoint(Wo)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Oe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Oe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let i=this.boundingSphere.center;if(Cn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];pa.setFromBufferAttribute(o),this.morphTargetsRelative?(Ho.addVectors(Cn.min,pa.min),Wo.addVectors(Cn.max,pa.max),Cn.expandByPoint(Ho),Cn.expandByPoint(Wo)):(Cn.expandByPoint(pa.min),Cn.expandByPoint(pa.max))}Cn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)pi.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(pi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)pi.fromBufferAttribute(o,l),c&&(pr.fromBufferAttribute(e,l),pi.add(pr)),s=Math.max(s,i.distanceToSquared(pi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Oe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Oe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Vt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(i.count);for(let P=0;P<i.count;P++)o[P]=new L,c[P]=new L;let u=new L,h=new L,f=new L,d=new Ne,g=new Ne,_=new Ne,m=new L,p=new L;function v(P,C,z){l[P]=l[C]=l[z]=1,u.fromBufferAttribute(i,P),h.fromBufferAttribute(i,C),f.fromBufferAttribute(i,z),d.fromBufferAttribute(r,P),g.fromBufferAttribute(r,C),_.fromBufferAttribute(r,z),h.sub(u),f.sub(u),g.sub(d),_.sub(d);let V=1/(g.x*_.y-_.x*g.y);isFinite(V)&&(m.copy(h).multiplyScalar(_.y).addScaledVector(f,-g.y).multiplyScalar(V),p.copy(f).multiplyScalar(g.x).addScaledVector(h,-_.x).multiplyScalar(V),o[P].add(m),o[C].add(m),o[z].add(m),c[P].add(p),c[C].add(p),c[z].add(p))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let P=0,C=E.length;P<C;++P){let z=E[P],V=z.start,F=z.count;for(let W=V,U=Math.min(e.count,V+F);W<U;W+=3)v(e.getX(W+0),e.getX(W+1),e.getX(W+2))}let T=new L,A=new L,b=new L,x=new L;function S(P){b.fromBufferAttribute(s,P),x.copy(b);let C=o[P];T.copy(C),T.sub(b.multiplyScalar(b.dot(C))).normalize(),T.lengthSq()===0&&(Math.abs(x.x)<.9?T.set(1,0,0):T.set(0,1,0),T.crossVectors(x,T).normalize()),A.crossVectors(x,C);let V=A.dot(c[P])<0?-1:1;a.setXYZW(P,T.x,T.y,T.z,V)}for(let P=0,C=i.count;P<C;++P)l[P]&&S(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Vt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new L,r=new L,a=new L,o=new L,c=new L,l=new L,u=new L,h=new L;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),_=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,m),o.add(u),c.add(u),l.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)pi.fromBufferAttribute(e,t),pi.normalize(),e.setXYZ(t,pi.x,pi.y,pi.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,h=o.normalized,f=new l.constructor(c.length*u),d=0,g=0;for(let _=0,m=c.length;_<m;_++){o.isInterleavedBufferAttribute?d=c[_]*o.data.stride+o.offset:d=c[_]*u;for(let p=0;p<u;p++)f[g++]=l[d++]}return new Vt(f,u,h)}if(this.index===null)return Ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,h=l.length;u<h;u++){let f=l[u],d=e(f,i);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},wa=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Rh,this.updateRanges=[],this.version=0,this.uuid=Hs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Vd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Vd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Vd(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Hs()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var pn=new L,Dr=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?Il(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix4(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)pn.fromBufferAttribute(this,t),pn.applyNormalMatrix(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)pn.fromBufferAttribute(this,t),pn.transformDirection(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ta("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Vt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ta("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Gp(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Hp(e,this.data.array)}},$u=new L,Rg=new L,Pg=new He,si=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=$u.subVectors(i,t).cross(Rg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta($u),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Pg.getNormalMatrix(e),s=this.coplanarPoint($u).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Ig=0,Mi=class extends vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ig++}),this.uuid=Hs(),this.name="",this.type="Material",this.blending=zr,this.side=ds,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lh,this.blendDst=uh,this.blendEquation=ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=Tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=dc,this.stencilZFail=dc,this.stencilZPass=dc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ge(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ge(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ue().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new si().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ne().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ne().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Nr=class extends Mi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},mr,ma=new L,gr=new L,_r=new L,xr=new Ne,ga=new Ne,qp=new gt,qo=new L,_a=new L,Xo=new L,Gd=new Ne,Yu=new Ne,Hd=new Ne,Ca=class extends Gt{constructor(e=new Nr){if(super(),this.isSprite=!0,this.type="Sprite",mr===void 0){mr=new Kt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new wa(t,5);mr.setIndex([0,1,2,0,2,3]),mr.setAttribute("position",new Dr(i,3,0,!1)),mr.setAttribute("uv",new Dr(i,2,3,!1))}this.geometry=mr,this.material=e,this.center=new Ne(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Oe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),gr.setFromMatrixScale(this.matrixWorld),qp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),_r.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&gr.multiplyScalar(-_r.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;$o(qo.set(-.5,-.5,0),_r,a,gr,s,r),$o(_a.set(.5,-.5,0),_r,a,gr,s,r),$o(Xo.set(.5,.5,0),_r,a,gr,s,r),Gd.set(0,0),Yu.set(1,0),Hd.set(1,1);let o=e.ray.intersectTriangle(qo,_a,Xo,!1,ma);if(o===null&&($o(_a.set(-.5,.5,0),_r,a,gr,s,r),Yu.set(0,1),o=e.ray.intersectTriangle(qo,Xo,_a,!1,ma),o===null))return;let c=e.ray.origin.distanceTo(ma);c<e.near||c>e.far||t.push({distance:c,point:ma.clone(),uv:Pr.getInterpolation(ma,qo,_a,Xo,Gd,Yu,Hd,new Ne),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function $o(n,e,t,i,s,r){xr.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(ga.x=r*xr.x-s*xr.y,ga.y=s*xr.x+r*xr.y):ga.copy(xr),n.copy(e),n.x+=ga.x,n.y+=ga.y,n.applyMatrix4(qp)}var Vi=new L,ju=new L,Yo=new L,jo=new L,Cc=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Vi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Vi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Vi.copy(this.origin).addScaledVector(this.direction,t),Vi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){ju.copy(e).add(t).multiplyScalar(.5),Yo.copy(t).sub(e).normalize(),jo.copy(this.origin).sub(ju);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Yo),o=jo.dot(this.direction),c=-jo.dot(Yo),l=jo.lengthSq(),u=Math.abs(1-a*a),h,f,d,g;if(u>0)if(h=a*c-o,f=a*o-c,g=r*u,h>=0)if(f>=-g)if(f<=g){let _=1/u;h*=_,f*=_,d=h*(h+a*f+2*o)+f*(a*h+f+2*c)+l}else f=r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*c)+l;else f<=-g?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=g?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(ju).addScaledVector(Yo,f),d}intersectSphere(e,t){if(e.radius<0)return null;Vi.subVectors(e.center,this.origin);let i=Vi.dot(this.direction),s=Vi.dot(Vi)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Vi)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,h=e.x-a.x,f=e.y-a.y,d=e.z-a.z,g=t.x-a.x,_=t.y-a.y,m=t.z-a.z,p=i.x-a.x,v=i.y-a.y,E=i.z-a.z,T=Math.abs(c),A=Math.abs(l),b=Math.abs(u),x,S,P,C,z,V,F,W,U,B,D,$;if(T>=A&&T>=b?(P=c,V=h,U=g,$=p,c>=0?(x=l,S=u,C=f,z=d,F=_,W=m,B=v,D=E):(x=u,S=l,C=d,z=f,F=m,W=_,B=E,D=v)):A>=b?(P=l,V=f,U=_,$=v,l>=0?(x=u,S=c,C=d,z=h,F=m,W=g,B=E,D=p):(x=c,S=u,C=h,z=d,F=g,W=m,B=p,D=E)):(P=u,V=d,U=m,$=E,u>=0?(x=c,S=l,C=h,z=f,F=g,W=_,B=p,D=v):(x=l,S=c,C=f,z=h,F=_,W=g,B=v,D=p)),P===0)return null;let k=x/P,X=S/P,re=1/P,te=C-k*V,Ce=z-X*V,j=F-k*U,oe=W-X*U,xe=B-k*$,Re=D-X*$,he=xe*oe-Re*j,Fe=te*Re-Ce*xe,Ot=j*Ce-oe*te;if(s){if(he<0||Fe<0||Ot<0)return null}else if((he<0||Fe<0||Ot<0)&&(he>0||Fe>0||Ot>0))return null;let Be=he+Fe+Ot;if(Be===0)return null;let xt=re*(he*V+Fe*U+Ot*$);return(Be>0?xt<0:xt>0)?null:this.at(xt/Be,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Wn=class extends Mi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.combine=Xc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Wd=new gt,Ns=new Cc,Zo=new rs,qd=new L,Jo=new L,Ko=new L,Qo=new L,Xd=new L,$d=new L,Yd=new L,ec=new Ne,tc=new Ne,nc=new Ne,Zu=new yt,ic=new yt,jd=new L,sc=new L,dt=class extends Gt{constructor(e=new Kt,t=new Wn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(a&&c){ic.setScalar(0);for(let l=0,u=a.length;l<u;l++){let h=c[l];h!==0&&(Zu.fromBufferAttribute(a[l],t),o?ic.addScaledVector(Zu,h):ic.addScaledVector(Zu.sub(i),h))}i.add(ic)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Zo.copy(i.boundingSphere),Zo.applyMatrix4(r),Ns.copy(e.ray).recast(e.near),!(Zo.containsPoint(Ns.origin)===!1&&(Ns.intersectSphere(Zo,qd)===null||Ns.origin.distanceToSquared(qd)>(e.far-e.near)**2))&&(Wd.copy(r).invert(),Ns.copy(e.ray).applyMatrix4(Wd),!(i.boundingBox!==null&&Ns.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ns)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){let m=f[g],p=a[m.materialIndex],v=Math.max(m.start,d.start),E=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let T=v,A=E;T<A;T+=3){let b=o.getX(T),x=o.getX(T+1),S=o.getX(T+2);s=rc(this,p,e,i,l,u,h,b,x,S),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){let v=o.getX(m),E=o.getX(m+1),T=o.getX(m+2);s=rc(this,a,e,i,l,u,h,v,E,T),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){let m=f[g],p=a[m.materialIndex],v=Math.max(m.start,d.start),E=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let T=v,A=E;T<A;T+=3){let b=T,x=T+1,S=T+2;s=rc(this,p,e,i,l,u,h,b,x,S),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){let v=m,E=m+1,T=m+2;s=rc(this,a,e,i,l,u,h,v,E,T),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Lg(n,e,t,i,s,r,a,o){let c;if(e.side===$t?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===ds,o),c===null)return null;sc.copy(o),sc.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(sc);return l<t.near||l>t.far?null:{distance:l,point:sc.clone(),object:n}}function rc(n,e,t,i,s,r,a,o,c,l){n.getVertexAttribute("position",o,Jo),n.getVertexAttribute("position",c,Ko),n.getVertexAttribute("position",l,Qo);let u=Lg(n,e,t,i,Jo,Ko,Qo,jd);if(u){let h=new L;Pr.getBarycoord(jd,Jo,Ko,Qo,h),s&&(n.getVertexAttribute("uv",o,ec),n.getVertexAttribute("uv",c,tc),n.getVertexAttribute("uv",l,nc),u.uv=new Ne().addScaledVector(ec,h.x).addScaledVector(tc,h.y).addScaledVector(nc,h.z)),r&&(n.getVertexAttribute("uv1",o,ec),n.getVertexAttribute("uv1",c,tc),n.getVertexAttribute("uv1",l,nc),u.uv1=new Ne().addScaledVector(ec,h.x).addScaledVector(tc,h.y).addScaledVector(nc,h.z)),a&&(n.getVertexAttribute("normal",o,Xd),n.getVertexAttribute("normal",c,$d),n.getVertexAttribute("normal",l,Yd),u.normal=new L().addScaledVector(Xd,h.x).addScaledVector($d,h.y).addScaledVector(Yd,h.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new L,materialIndex:0};Pr.getNormal(Jo,Ko,Qo,f.normal),u.face=f,u.barycoord=h}return u}var Fs=class extends _n{constructor(e=null,t=1,i=1,s,r,a,o,c,l=Tt,u=Tt,h,f){super(null,a,o,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ur=class extends Vt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},vr=new gt,Zd=new gt,ac=[],Jd=new Hn,Dg=new gt,xa=new dt,va=new rs,Pn=class extends dt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ur(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Dg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Hn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,vr),Jd.copy(e.boundingBox).applyMatrix4(vr),this.boundingBox.union(Jd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new rs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,vr),va.copy(e.boundingSphere).applyMatrix4(vr),this.boundingSphere.union(va)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(xa.geometry=this.geometry,xa.material=this.material,xa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),va.copy(this.boundingSphere),va.applyMatrix4(i),e.ray.intersectsSphere(va)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,vr),Zd.multiplyMatrices(i,vr),xa.matrixWorld=Zd,xa.raycast(e,ac);for(let a=0,o=ac.length;a<o;a++){let c=ac[a];c.instanceId=r,c.object=this,t.push(c)}ac.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ur(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Fs(new Float32Array(s*this.count),s,this.count,Vr,xn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Us=new rs,Ng=new Ne(.5,.5),oc=new L,as=class{constructor(e=new si,t=new si,i=new si,s=new si,r=new si,a=new si){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Vn,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],d=r[7],g=r[8],_=r[9],m=r[10],p=r[11],v=r[12],E=r[13],T=r[14],A=r[15];if(s[0].setComponents(l-a,d-u,p-g,A-v).normalize(),s[1].setComponents(l+a,d+u,p+g,A+v).normalize(),s[2].setComponents(l+o,d+h,p+_,A+E).normalize(),s[3].setComponents(l-o,d-h,p-_,A-E).normalize(),i)s[4].setComponents(c,f,m,T).normalize(),s[5].setComponents(l-c,d-f,p-m,A-T).normalize();else if(s[4].setComponents(l-c,d-f,p-m,A-T).normalize(),t===Vn)s[5].setComponents(l+c,d+f,p+m,A+T).normalize();else if(t===Er)s[5].setComponents(c,f,m,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Us.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Us.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Us)}intersectsSprite(e){Us.center.set(0,0,0);let t=Ng.distanceTo(e.center);return Us.radius=.7071067811865476+t,Us.applyMatrix4(e.matrixWorld),this.intersectsSphere(Us)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(oc.x=s.normal.x>0?e.max.x:e.min.x,oc.y=s.normal.y>0?e.max.y:e.min.y,oc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(oc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Kd=new gt,Rc=class n{constructor(){this.coordinateSystem=Vn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Kd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new as),i[s].setFromProjectionMatrix(Kd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new as),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Ra=class extends _n{constructor(e=[],t=Yi,i,s,r,a,o,c,l,u){super(e,t,i,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Pa=class extends _n{constructor(e,t,i,s,r,a,o,c,l){super(e,t,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Hi=class extends _n{constructor(e,t,i=ai,s,r,a,o=Tt,c=Tt,l,u=xi,h=1){if(u!==xi&&u!==Si)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,a,o,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new wr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ia=class extends Hi{constructor(e,t=ai,i=Yi,s,r,a=Tt,o=Tt,c,l=xi){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,s,r,a,o,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},La=class extends _n{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},os=class n extends Kt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],h=[],f=0,d=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new ht(l,3)),this.setAttribute("normal",new ht(u,3)),this.setAttribute("uv",new ht(h,2));function g(_,m,p,v,E,T,A,b,x,S,P){let C=T/x,z=A/S,V=T/2,F=A/2,W=b/2,U=x+1,B=S+1,D=0,$=0,k=new L;for(let X=0;X<B;X++){let re=X*z-F;for(let te=0;te<U;te++){let Ce=te*C-V;k[_]=Ce*v,k[m]=re*E,k[p]=W,l.push(k.x,k.y,k.z),k[_]=0,k[m]=0,k[p]=b>0?1:-1,u.push(k.x,k.y,k.z),h.push(te/x),h.push(1-X/S),D+=1}}for(let X=0;X<S;X++)for(let re=0;re<x;re++){let te=f+re+U*X,Ce=f+re+U*(X+1),j=f+(re+1)+U*(X+1),oe=f+(re+1)+U*X;c.push(te,Ce,oe),c.push(Ce,j,oe),$+=6}o.addGroup(d,$,P),d+=$,f+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Da=class n extends Kt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new L,u=new Ne;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let d=i+h/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),u.x=(a[f]/e+1)/2,u.y=(a[f+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new ht(a,3)),this.setAttribute("normal",new ht(o,3)),this.setAttribute("uv",new ht(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},cs=class n extends Kt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],g=0,_=[],m=i/2,p=0;v(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(u),this.setAttribute("position",new ht(h,3)),this.setAttribute("normal",new ht(f,3)),this.setAttribute("uv",new ht(d,2));function v(){let T=new L,A=new L,b=0,x=(t-e)/i;for(let S=0;S<=r;S++){let P=[],C=S/r,z=C*(t-e)+e;for(let V=0;V<=s;V++){let F=V/s,W=F*c+o,U=Math.sin(W),B=Math.cos(W);A.x=z*U,A.y=-C*i+m,A.z=z*B,h.push(A.x,A.y,A.z),T.set(U,x,B).normalize(),f.push(T.x,T.y,T.z),d.push(F,1-C),P.push(g++)}_.push(P)}for(let S=0;S<s;S++)for(let P=0;P<r;P++){let C=_[P][S],z=_[P+1][S],V=_[P+1][S+1],F=_[P][S+1];(e>0||P!==0)&&(u.push(C,z,F),b+=3),(t>0||P!==r-1)&&(u.push(z,V,F),b+=3)}l.addGroup(p,b,0),p+=b}function E(T){let A=g,b=new Ne,x=new L,S=0,P=T===!0?e:t,C=T===!0?1:-1;for(let V=1;V<=s;V++)h.push(0,m*C,0),f.push(0,C,0),d.push(.5,.5),g++;let z=g;for(let V=0;V<=s;V++){let W=V/s*c+o,U=Math.cos(W),B=Math.sin(W);x.x=P*B,x.y=m*C,x.z=P*U,h.push(x.x,x.y,x.z),f.push(0,C,0),b.x=U*.5+.5,b.y=B*.5*C+.5,d.push(b.x,b.y),g++}for(let V=0;V<s;V++){let F=A+V,W=z+V;T===!0?u.push(W,W+1,F):u.push(W+1,W,F),S+=3}l.addGroup(p,S,T===!0?1:2),p+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Os=class n extends cs{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Fr=class n extends Kt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),l(i),u(),this.setAttribute("position",new ht(r,3)),this.setAttribute("normal",new ht(r.slice(),3)),this.setAttribute("uv",new ht(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let E=new L,T=new L,A=new L;for(let b=0;b<t.length;b+=3)d(t[b+0],E),d(t[b+1],T),d(t[b+2],A),c(E,T,A,v)}function c(v,E,T,A){let b=A+1,x=[];for(let S=0;S<=b;S++){x[S]=[];let P=v.clone().lerp(T,S/b),C=E.clone().lerp(T,S/b),z=b-S;for(let V=0;V<=z;V++)V===0&&S===b?x[S][V]=P:x[S][V]=P.clone().lerp(C,V/z)}for(let S=0;S<b;S++)for(let P=0;P<2*(b-S)-1;P++){let C=Math.floor(P/2);P%2===0?(f(x[S][C+1]),f(x[S+1][C]),f(x[S][C])):(f(x[S][C+1]),f(x[S+1][C+1]),f(x[S+1][C]))}}function l(v){let E=new L;for(let T=0;T<r.length;T+=3)E.x=r[T+0],E.y=r[T+1],E.z=r[T+2],E.normalize().multiplyScalar(v),r[T+0]=E.x,r[T+1]=E.y,r[T+2]=E.z}function u(){let v=new L;for(let E=0;E<r.length;E+=3){v.x=r[E+0],v.y=r[E+1],v.z=r[E+2];let T=m(v)/2/Math.PI+.5,A=p(v)/Math.PI+.5;a.push(T,1-A)}g(),h()}function h(){for(let v=0;v<a.length;v+=6){let E=a[v+0],T=a[v+2],A=a[v+4],b=Math.max(E,T,A),x=Math.min(E,T,A);b>.9&&x<.1&&(E<.2&&(a[v+0]+=1),T<.2&&(a[v+2]+=1),A<.2&&(a[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,E){let T=v*3;E.x=e[T+0],E.y=e[T+1],E.z=e[T+2]}function g(){let v=new L,E=new L,T=new L,A=new L,b=new Ne,x=new Ne,S=new Ne;for(let P=0,C=0;P<r.length;P+=9,C+=6){v.set(r[P+0],r[P+1],r[P+2]),E.set(r[P+3],r[P+4],r[P+5]),T.set(r[P+6],r[P+7],r[P+8]),b.set(a[C+0],a[C+1]),x.set(a[C+2],a[C+3]),S.set(a[C+4],a[C+5]),A.copy(v).add(E).add(T).divideScalar(3);let z=m(A);_(b,C+0,v,z),_(x,C+2,E,z),_(S,C+4,T,z)}}function _(v,E,T,A){A<0&&v.x===1&&(a[E]=v.x-1),T.x===0&&T.z===0&&(a[E]=A/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}},Na=class n extends Fr{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Ua=class n extends Fr{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Fa=class n extends Fr{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Wi=class n extends Kt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,u=c+1,h=e/o,f=t/c,d=[],g=[],_=[],m=[];for(let p=0;p<u;p++){let v=p*f-a;for(let E=0;E<l;E++){let T=E*h-r;g.push(T,-v,0),_.push(0,0,1),m.push(E/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<o;v++){let E=v+l*p,T=v+l*(p+1),A=v+1+l*(p+1),b=v+1+l*p;d.push(E,T,b),d.push(T,A,b)}this.setIndex(d),this.setAttribute("position",new ht(g,3)),this.setAttribute("normal",new ht(_,3)),this.setAttribute("uv",new ht(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var qi=class n extends Kt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,u=[],h=new L,f=new L,d=[],g=[],_=[],m=[];for(let p=0;p<=i;p++){let v=[],E=p/i,T=a+E*o,A=e*Math.cos(T),b=Math.sqrt(e*e-A*A),x=0;p===0&&a===0?x=.5/t:p===i&&c===Math.PI&&(x=-.5/t);for(let S=0;S<=t;S++){let P=S/t,C=s+P*r;h.x=-b*Math.cos(C),h.y=A,h.z=b*Math.sin(C),g.push(h.x,h.y,h.z),f.copy(h).normalize(),_.push(f.x,f.y,f.z),m.push(P+x,1-E),v.push(l++)}u.push(v)}for(let p=0;p<i;p++)for(let v=0;v<t;v++){let E=u[p][v+1],T=u[p][v],A=u[p+1][v],b=u[p+1][v+1];(p!==0||a>0)&&d.push(E,T,b),(p!==i-1||c<Math.PI)&&d.push(T,A,b)}this.setIndex(d),this.setAttribute("position",new ht(g,3)),this.setAttribute("normal",new ht(_,3)),this.setAttribute("uv",new ht(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Oa=class n extends Kt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let c=[],l=[],u=[],h=[],f=new L,d=new L,g=new L;for(let _=0;_<=i;_++){let m=a+_/i*o;for(let p=0;p<=s;p++){let v=p/s*r;d.x=(e+t*Math.cos(m))*Math.cos(v),d.y=(e+t*Math.cos(m))*Math.sin(v),d.z=t*Math.sin(m),l.push(d.x,d.y,d.z),f.x=e*Math.cos(v),f.y=e*Math.sin(v),g.subVectors(d,f).normalize(),u.push(g.x,g.y,g.z),h.push(p/s),h.push(_/i)}}for(let _=1;_<=i;_++)for(let m=1;m<=s;m++){let p=(s+1)*_+m-1,v=(s+1)*(_-1)+m-1,E=(s+1)*(_-1)+m,T=(s+1)*_+m;c.push(p,v,T),c.push(v,E,T)}this.setIndex(c),this.setAttribute("position",new ht(l,3)),this.setAttribute("normal",new ht(u,3)),this.setAttribute("uv",new ht(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Ws(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Qd(s))s.isRenderTargetTexture?(Ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Qd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function un(n){let e={};for(let t=0;t<n.length;t++){let i=Ws(n[t]);for(let s in i)e[s]=i[s]}return e}function Qd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Ug(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Ih(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}var Ll={clone:Ws,merge:un},Fg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Og=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,In=class extends Mi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fg,this.fragmentShader=Og,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ws(e.uniforms),this.uniformsGroups=Ug(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Ue().setHex(s.value);break;case"v2":this.uniforms[i].value=new Ne().fromArray(s.value);break;case"v3":this.uniforms[i].value=new L().fromArray(s.value);break;case"v4":this.uniforms[i].value=new yt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new He().fromArray(s.value);break;case"m4":this.uniforms[i].value=new gt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Pc=class extends In{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ba=class extends Mi{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Ue(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ja,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var ls=class extends Mi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ja,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.combine=Xc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ic=class extends Mi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Pp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Lc=class extends Mi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function yr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function cc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var us=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Dc=class extends us{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Qu,endingEnd:Qu}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case eh:r=e,o=2*t-i;break;case th:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case eh:a=e,c=2*i-t;break;case th:a=1,c=i+s[1]-s[0];break;default:a=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(i-t)/(s-t),_=g*g,m=_*g,p=-f*m+2*f*_-f*g,v=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*g+1,E=(-1-d)*m+(1.5+d)*_+.5*g,T=d*m-d*_;for(let A=0;A!==o;++A)r[A]=p*a[u+A]+v*a[l+A]+E*a[c+A]+T*a[h+A];return r}},Nc=class extends us{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(i-t)/(s-t),h=1-u;for(let f=0;f!==o;++f)r[f]=a[l+f]*h+a[c+f]*u;return r}},Uc=class extends us{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Fc=class extends us{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let g=(i-t)/(s-t),_=1-g;for(let m=0;m!==o;++m)r[m]=a[l+m]*_+a[c+m]*g;return r}let f=o*2,d=e-1;for(let g=0;g!==o;++g){let _=a[l+g],m=a[c+g],p=d*f+g*2,v=h[p],E=h[p+1],T=e*f+g*2,A=u[T],b=u[T+1],x=zg(i,t,v,A,s);r[g]=Xp(x,_,E,b,m)}return r}};function Xp(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Bg(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function zg(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=Xp(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let c=Bg(r,e,t,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Ln=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=yr(t,this.TimeBufferType),this.values=yr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:yr(e.times,Array),values:yr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),cc(e.settings)&&(i.settings={inTangents:yr(e.settings.inTangents,Array),outTangents:yr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Uc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Nc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Dc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Fc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ya:t=this.InterpolantFactoryMethodDiscrete;break;case Sc:t=this.InterpolantFactoryMethodLinear;break;case fc:t=this.InterpolantFactoryMethodSmooth;break;case Ku:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ge("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ya;case this.InterpolantFactoryMethodLinear:return Sc;case this.InterpolantFactoryMethodSmooth:return fc;case this.InterpolantFactoryMethodBezier:return Ku}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;cc(this.settings)&&(ep(this.settings.inTangents,e),ep(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;cc(this.settings)&&(tp(this.settings.inTangents,e),tp(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Oe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Oe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){Oe("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){Oe("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&dg(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Oe("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===fc,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(s)c=!0;else{let h=o*i,f=h-i,d=h+i;for(let g=0;g!==i;++g){let _=t[h+g];if(_!==t[f+g]||_!==t[d+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let h=o*i,f=a*i;for(let d=0;d!==i;++d)t[f+d]=t[h+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,cc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ep(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function tp(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Ln.prototype.ValueTypeName="";Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=Sc;var hs=class extends Ln{constructor(e,t,i){super(e,t,i)}};hs.prototype.ValueTypeName="bool";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=ya;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var Oc=class extends Ln{constructor(e,t,i,s){super(e,t,i,s)}};Oc.prototype.ValueTypeName="color";var Bc=class extends Ln{constructor(e,t,i,s){super(e,t,i,s)}};Bc.prototype.ValueTypeName="number";var zc=class extends us{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(s-t),l=e*o;for(let u=l+o;l!==u;l+=4)Gn.slerpFlat(r,0,a,l-o,a,l,c);return r}},za=class extends Ln{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new zc(this.times,this.values,this.getValueSize(),e)}};za.prototype.ValueTypeName="quaternion";za.prototype.InterpolantFactoryMethodSmooth=void 0;var fs=class extends Ln{constructor(e,t,i){super(e,t,i)}};fs.prototype.ValueTypeName="string";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=ya;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var kc=class extends Ln{constructor(e,t,i,s){super(e,t,i,s)}};kc.prototype.ValueTypeName="vector";var Vc=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],g=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},$p=new Vc,Gc=class{constructor(e){this.manager=e!==void 0?e:$p,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Gc.DEFAULT_MATERIAL_NAME="__DEFAULT";var ka=class extends Gt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Xi=class extends ka{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ju=new gt,np=new L,ip=new L,Hc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ne(512,512),this.mapType=Mn,this.map=null,this.mapPass=null,this.matrix=new gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new as,this._frameExtents=new Ne(1,1),this._viewportCount=1,this._viewports=[new yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;np.setFromMatrixPosition(e.matrixWorld),t.position.copy(np),ip.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ip),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Ju.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Ju,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Er||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Ju)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},lc=new L,uc=new Gn,mi=new L,Va=class extends Gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new gt,this.projectionMatrix=new gt,this.projectionMatrixInverse=new gt,this.coordinateSystem=Vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(lc,uc,mi),mi.x===1&&mi.y===1&&mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lc,uc,mi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(lc,uc,mi),mi.x===1&&mi.y===1&&mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lc,uc,mi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ss=new L,sp=new Ne,rp=new Ne,kt=class extends Va{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Tc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(wu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Tc*2*Math.atan(Math.tan(wu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ss.x,ss.y).multiplyScalar(-e/ss.z),ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ss.x,ss.y).multiplyScalar(-e/ss.z)}getViewSize(e,t){return this.getViewBounds(e,sp,rp),t.subVectors(rp,sp)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(wu*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Ga=class extends Va{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},nh=class extends Hc{constructor(){super(new Ga(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$i=class extends ka{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.target=new Gt,this.shadow=new nh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Mr=-90,br=1,Or=class extends Gt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new kt(Mr,br,e,t);s.layers=this.layers,this.add(s);let r=new kt(Mr,br,e,t);r.layers=this.layers,this.add(r);let a=new kt(Mr,br,e,t);a.layers=this.layers,this.add(a);let o=new kt(Mr,br,e,t);o.layers=this.layers,this.add(o);let c=new kt(Mr,br,e,t);c.layers=this.layers,this.add(c);let l=new kt(Mr,br,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Vn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Er)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Wc=class extends kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Lh="\\[\\]\\.:\\/",kg=new RegExp("["+Lh+"]","g"),Dh="[^"+Lh+"]",Vg="[^"+Lh.replace("\\.","")+"]",Gg=/((?:WC+[\/:])*)/.source.replace("WC",Dh),Hg=/(WCOD+)?/.source.replace("WCOD",Vg),Wg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Dh),qg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Dh),Xg=new RegExp("^"+Gg+Hg+Wg+qg+"$"),$g=["material","materials","bones","map"],hc=["__proto__","constructor","prototype"],ih=class{constructor(e,t,i){let s=i||St.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},St=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(kg,"")}static parseTrackName(e){let t=Xg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);$g.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ge("PropertyBinding: No target node found for track: "+this.path+".");return}if(hc.includes(i)||hc.includes(t.objectIndex)||hc.includes(s)||hc.includes(r)){Oe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){Oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Oe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Oe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Oe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Oe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){Oe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;Oe("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Oe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};St.Composite=ih;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ab=new Float32Array(1);var zh=class zh{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};zh.prototype.isMatrix2=!0;var sh=zh;function Nh(n,e,t,i){let s=Yg(i);switch(t){case Th:return n*e;case Vr:return n*e/s.components*s.byteLength;case Jc:return n*e/s.components*s.byteLength;case ms:return n*e*2/s.components*s.byteLength;case Kc:return n*e*2/s.components*s.byteLength;case Eh:return n*e*3/s.components*s.byteLength;case ci:return n*e*4/s.components*s.byteLength;case Qc:return n*e*4/s.components*s.byteLength;case qa:case Xa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case $a:case Ya:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case tl:case il:return Math.max(n,16)*Math.max(e,8)/4;case el:case nl:return Math.max(n,8)*Math.max(e,8)/2;case sl:case rl:case ol:case cl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case al:case ja:case ll:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ul:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case hl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case fl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case dl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case pl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ml:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case gl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case _l:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case xl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case vl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case yl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ml:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case bl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Sl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Tl:case El:case Al:return Math.ceil(n/4)*Math.ceil(e/4)*16;case wl:case Cl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Za:case Rl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Yg(n){switch(n){case Mn:case yh:return{byteLength:1,components:1};case kr:case Mh:case oi:return{byteLength:2,components:1};case jc:case Zc:return{byteLength:2,components:4};case ai:case Yc:case xn:return{byteLength:4,components:1};case bh:case Sh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function mm(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function e_(n){let e=new WeakMap;function t(c,l){let u=c.array,h=c.usage,f=u.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,u,h),c.onUploadCallback();let g;if(u instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)g=n.HALF_FLOAT;else if(u instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=n.SHORT;else if(u instanceof Uint32Array)g=n.UNSIGNED_INT;else if(u instanceof Int32Array)g=n.INT;else if(u instanceof Int8Array)g=n.BYTE;else if(u instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:f}}function i(c,l,u){let h=l.array,f=l.updateRanges;if(n.bindBuffer(u,c),f.length===0)n.bufferSubData(u,0,h);else{f.sort(s);let d=0;for(let g=1;g<f.length;g++){let _=f[d],m=f[g];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++d,f[d]=m)}f.length=d+1;for(let g=0,_=f.length;g<_;g++){let m=f[g];n.bufferSubData(u,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(n.deleteBuffer(l.buffer),e.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let h=e.get(c);(!h||h.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let u=e.get(c);if(u===void 0)e.set(c,t(c,l));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,c,l),u.version=c.version}}return{get:r,remove:a,update:o}}var t_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,n_=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,i_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,s_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,r_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,a_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,o_=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,c_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,l_=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,u_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,h_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,f_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,d_=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,p_=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,m_=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,g_=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,__=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,x_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,v_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,y_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,M_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,b_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,S_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,T_=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,E_=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,A_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,w_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,C_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,R_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,P_="gl_FragColor = linearToOutputTexel( gl_FragColor );",I_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,L_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,D_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,N_=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,U_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,F_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,O_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,B_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,z_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,k_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,V_=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,G_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,H_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,W_=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,q_=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,X_=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,$_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Y_=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,j_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Z_=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,J_=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,K_=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Q_=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ex=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,tx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,nx=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,ix=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ax=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ox=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,ux=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,px=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,mx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gx=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,_x=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,vx=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,yx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Sx=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Tx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ex=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ax=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rx=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Px=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ix=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Nx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ux=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Ox=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Bx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,zx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,kx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vx=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Gx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hx=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Wx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$x=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Yx=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,jx=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Zx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Jx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Kx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Qx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ev=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tv=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,iv=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,av=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,ov=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,cv=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,lv=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,uv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fv=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,dv=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,pv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,mv=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gv=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,_v=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xv=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,vv=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,yv=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Mv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,bv=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Sv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tv=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Ev=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Av=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,wv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Cv=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Rv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Pv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Iv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Lv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Dv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ye={alphahash_fragment:t_,alphahash_pars_fragment:n_,alphamap_fragment:i_,alphamap_pars_fragment:s_,alphatest_fragment:r_,alphatest_pars_fragment:a_,aomap_fragment:o_,aomap_pars_fragment:c_,batching_pars_vertex:l_,batching_vertex:u_,begin_vertex:h_,beginnormal_vertex:f_,bsdfs:d_,iridescence_fragment:p_,bumpmap_pars_fragment:m_,clipping_planes_fragment:g_,clipping_planes_pars_fragment:__,clipping_planes_pars_vertex:x_,clipping_planes_vertex:v_,color_fragment:y_,color_pars_fragment:M_,color_pars_vertex:b_,color_vertex:S_,common:T_,defaultnormal_vertex:E_,displacementmap_pars_vertex:A_,displacementmap_vertex:w_,emissivemap_fragment:C_,emissivemap_pars_fragment:R_,colorspace_fragment:P_,colorspace_pars_fragment:I_,envmap_fragment:L_,envmap_common_pars_fragment:D_,envmap_pars_fragment:N_,envmap_pars_vertex:U_,envmap_physical_pars_fragment:X_,envmap_vertex:F_,fog_vertex:O_,fog_pars_vertex:B_,fog_fragment:z_,fog_pars_fragment:k_,gradientmap_pars_fragment:V_,lightmap_pars_fragment:G_,lights_lambert_fragment:H_,lights_lambert_pars_fragment:W_,lights_pars_begin:q_,lights_toon_fragment:$_,lights_toon_pars_fragment:Y_,lights_phong_fragment:j_,lights_phong_pars_fragment:Z_,lights_physical_fragment:J_,lights_physical_pars_fragment:K_,lights_fragment_begin:Q_,lights_fragment_maps:ex,lights_fragment_end:tx,lightprobes_pars_fragment:nx,logdepthbuf_fragment:ix,logdepthbuf_pars_fragment:sx,logdepthbuf_pars_vertex:rx,logdepthbuf_vertex:ax,map_fragment:ox,map_pars_fragment:cx,map_particle_fragment:lx,map_particle_pars_fragment:ux,metalnessmap_fragment:hx,metalnessmap_pars_fragment:fx,morphinstance_vertex:dx,morphcolor_vertex:px,morphnormal_vertex:mx,morphtarget_pars_vertex:gx,morphtarget_vertex:_x,normal_fragment_begin:xx,normal_fragment_maps:vx,normal_pars_fragment:yx,normal_pars_vertex:Mx,normal_vertex:bx,normalmap_pars_fragment:Sx,clearcoat_normal_fragment_begin:Tx,clearcoat_normal_fragment_maps:Ex,clearcoat_pars_fragment:Ax,iridescence_pars_fragment:wx,opaque_fragment:Cx,packing:Rx,premultiplied_alpha_fragment:Px,project_vertex:Ix,dithering_fragment:Lx,dithering_pars_fragment:Dx,roughnessmap_fragment:Nx,roughnessmap_pars_fragment:Ux,shadowmap_pars_fragment:Fx,shadowmap_pars_vertex:Ox,shadowmap_vertex:Bx,shadowmask_pars_fragment:zx,skinbase_vertex:kx,skinning_pars_vertex:Vx,skinning_vertex:Gx,skinnormal_vertex:Hx,specularmap_fragment:Wx,specularmap_pars_fragment:qx,tonemapping_fragment:Xx,tonemapping_pars_fragment:$x,transmission_fragment:Yx,transmission_pars_fragment:jx,uv_pars_fragment:Zx,uv_pars_vertex:Jx,uv_vertex:Kx,worldpos_vertex:Qx,background_vert:ev,background_frag:tv,backgroundCube_vert:nv,backgroundCube_frag:iv,cube_vert:sv,cube_frag:rv,depth_vert:av,depth_frag:ov,distance_vert:cv,distance_frag:lv,equirect_vert:uv,equirect_frag:hv,linedashed_vert:fv,linedashed_frag:dv,meshbasic_vert:pv,meshbasic_frag:mv,meshlambert_vert:gv,meshlambert_frag:_v,meshmatcap_vert:xv,meshmatcap_frag:vv,meshnormal_vert:yv,meshnormal_frag:Mv,meshphong_vert:bv,meshphong_frag:Sv,meshphysical_vert:Tv,meshphysical_frag:Ev,meshtoon_vert:Av,meshtoon_frag:wv,points_vert:Cv,points_frag:Rv,shadow_vert:Pv,shadow_frag:Iv,sprite_vert:Lv,sprite_frag:Dv},eo=class extends Rn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Ra(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new os(5,5,5),r=new In({name:"CubemapFromEquirect",uniforms:Ws(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:$t,blending:zs});r.uniforms.tEquirect.value=t;let a=new dt(s,r),o=t.minFilter;return t.minFilter===Vs&&(t.minFilter=gn),new Or(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Ul=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Or(1,10,null),this._boxMesh=new dt(new os(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Yi||e.mapping===ps?(this._cubemapMaterial===null&&(this._cubemapMaterial=jp(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Yp(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Fl(n,e,t){return new eo(n,{minFilter:Vs,generateMipmaps:e,type:oi,colorSpace:Ma,depthBuffer:t})}function Hr(n,e,t){return new In({name:n,uniforms:e,vertexShader:Ye.cube_vert,fragmentShader:t,side:$t,blending:zs,depthTest:!1,depthWrite:!1})}function Yp(n){return Hr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function jp(n){return Hr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Nv=256,Zp=256,Uv=512,Gh=class{constructor(e){this._cubeMapGenerator=new Ul(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Pl(6/r),16),Nv),o=Math.min(2*a,Zp),c=2/o,l=2/a,u=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Fl(a,!1,!1),i.texture.minFilter=gn);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Fv());let f=this._blurMaterial.uniforms;return f.envMap.value=h.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(h.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Yi||e.mapping===ps?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Pl(s),Zp),Uv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Fl(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Fv(){return Hr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var ve={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new Ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new Ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},Ei={basic:{uniforms:un([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:un([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Ue(0)},envMapIntensity:{value:1}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:un([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:un([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:un([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new Ue(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:un([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:un([ve.points,ve.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:un([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:un([ve.common,ve.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:un([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:un([ve.sprite,ve.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distance:{uniforms:un([ve.common,ve.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distance_vert,fragmentShader:Ye.distance_frag},shadow:{uniforms:un([ve.lights,ve.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};Ei.physical={uniforms:un([Ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new Ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new He},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new Ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new Ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};var Dl={r:0,b:0,g:0},Ov=new gt,gm=new He;gm.set(-1,0,0,0,1,0,0,0,1);function Bv(n,e,t,i,s,r){let a=new Ue(0),o=s===!0?0:1,c,l,u=null,h=0,f=null,d=new WeakMap,g=null;function _(A){let b=A.isScene===!0?A.background:null;if(b&&b.isTexture){let x=b.mapping;(x===Yi||x===ps||x===Ha||x===Wa)&&A.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(A):b=e.get(b)}return b}function m(A){let b=A.background,x=d.get(A);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(A,x));let S=A.backgroundBlurriness;if(x.texture!==b||x.version!==b.pmremVersion||x.blurriness!==S){let P=b.image;if(!(P&&(b.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;g===null&&(g=new Gh(n)),x.renderTarget=g.fromTexture(b,S,x.renderTarget),x.texture!==b&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),b.addEventListener("dispose",x.onTextureDispose),x.texture=b),x.version=b.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function p(A){let b=!1,x=_(A);x===null?E(a,o):x&&x.isColor&&(E(x,1),b=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(A,b){let x=_(b);x&&x.isCubeTexture?(l===void 0&&(l=new dt(new os(1,1,1),new In({name:"BackgroundCubeMaterial",uniforms:Ws(Ei.backgroundCube.uniforms),vertexShader:Ei.backgroundCube.vertexShader,fragmentShader:Ei.backgroundCube.fragmentShader,side:$t,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,P,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=x,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Ov.makeRotationFromEuler(b.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(gm),l.material.toneMapped=ot.getTransfer(x.colorSpace)!==mt,(u!==x||h!==x.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=x,h=x.version,f=n.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new dt(new Wi(2,2),new In({name:"BackgroundMaterial",uniforms:Ws(Ei.background.uniforms),vertexShader:Ei.background.vertexShader,fragmentShader:Ei.background.fragmentShader,side:ds,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=ot.getTransfer(x.colorSpace)!==mt,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||h!==x.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=x,h=x.version,f=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function E(A,b){A.getRGB(Dl,Ih(n)),t.buffers.color.setClear(Dl.r,Dl.g,Dl.b,b,r)}function T(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),d=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(A,b=1){a.set(A),o=b,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,E(a,o)},render:p,addToRenderList:v,dispose:T}}function zv(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(z,V,F,W,U){let B=!1,D=h(z,W,F,V);r!==D&&(r=D,l(r.object)),B=d(z,W,F,U),B&&g(z,W,F,U),U!==null&&e.update(U,n.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,T(z,V,F,W),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function c(){return n.createVertexArray()}function l(z){return n.bindVertexArray(z)}function u(z){return n.deleteVertexArray(z)}function h(z,V,F,W){let U=W.wireframe===!0,B=i[V.id];B===void 0&&(B={},i[V.id]=B);let D=z.isInstancedMesh===!0?z.id:0,$=B[D];$===void 0&&($={},B[D]=$);let k=$[F.id];k===void 0&&(k={},$[F.id]=k);let X=k[U];return X===void 0&&(X=f(c()),k[U]=X),X}function f(z){let V=[],F=[],W=[];for(let U=0;U<t;U++)V[U]=0,F[U]=0,W[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:F,attributeDivisors:W,object:z,attributes:{},index:null}}function d(z,V,F,W){let U=r.attributes,B=V.attributes,D=0,$=F.getAttributes();for(let k in $)if($[k].location>=0){let re=U[k],te=B[k];if(te===void 0&&(k==="instanceMatrix"&&z.instanceMatrix&&(te=z.instanceMatrix),k==="instanceColor"&&z.instanceColor&&(te=z.instanceColor)),re===void 0||re.attribute!==te||te&&re.data!==te.data)return!0;D++}return r.attributesNum!==D||r.index!==W}function g(z,V,F,W){let U={},B=V.attributes,D=0,$=F.getAttributes();for(let k in $)if($[k].location>=0){let re=B[k];re===void 0&&(k==="instanceMatrix"&&z.instanceMatrix&&(re=z.instanceMatrix),k==="instanceColor"&&z.instanceColor&&(re=z.instanceColor));let te={};te.attribute=re,re&&re.data&&(te.data=re.data),U[k]=te,D++}r.attributes=U,r.attributesNum=D,r.index=W}function _(){let z=r.newAttributes;for(let V=0,F=z.length;V<F;V++)z[V]=0}function m(z){p(z,0)}function p(z,V){let F=r.newAttributes,W=r.enabledAttributes,U=r.attributeDivisors;F[z]=1,W[z]===0&&(n.enableVertexAttribArray(z),W[z]=1),U[z]!==V&&(n.vertexAttribDivisor(z,V),U[z]=V)}function v(){let z=r.newAttributes,V=r.enabledAttributes;for(let F=0,W=V.length;F<W;F++)V[F]!==z[F]&&(n.disableVertexAttribArray(F),V[F]=0)}function E(z,V,F,W,U,B,D){D===!0?n.vertexAttribIPointer(z,V,F,U,B):n.vertexAttribPointer(z,V,F,W,U,B)}function T(z,V,F,W){_();let U=W.attributes,B=F.getAttributes(),D=V.defaultAttributeValues;for(let $ in B){let k=B[$];if(k.location>=0){let X=U[$];if(X===void 0&&($==="instanceMatrix"&&z.instanceMatrix&&(X=z.instanceMatrix),$==="instanceColor"&&z.instanceColor&&(X=z.instanceColor)),X!==void 0){let re=X.normalized,te=X.itemSize,Ce=e.get(X);if(Ce===void 0)continue;let j=Ce.buffer,oe=Ce.type,xe=Ce.bytesPerElement,Re=oe===n.INT||oe===n.UNSIGNED_INT||X.gpuType===Yc;if(X.isInterleavedBufferAttribute){let he=X.data,Fe=he.isInterleavedBuffer===!0?he.stride:he.itemSize,Ot=X.offset;if(he.isInstancedInterleavedBuffer||he.isInstancedBufferAttribute){for(let Be=0;Be<k.locationSize;Be++)p(k.location+Be,he.meshPerAttribute);z.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Be=0;Be<k.locationSize;Be++)m(k.location+Be);n.bindBuffer(n.ARRAY_BUFFER,j);for(let Be=0;Be<k.locationSize;Be++)E(k.location+Be,te/k.locationSize,oe,re,Fe*xe,(Ot+te/k.locationSize*Be)*xe,Re)}else{if(X.isInstancedBufferAttribute){for(let he=0;he<k.locationSize;he++)p(k.location+he,X.meshPerAttribute);z.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let he=0;he<k.locationSize;he++)m(k.location+he);n.bindBuffer(n.ARRAY_BUFFER,j);for(let he=0;he<k.locationSize;he++)E(k.location+he,te/k.locationSize,oe,re,te*xe,te/k.locationSize*he*xe,Re)}}else if(D!==void 0){let re=D[$];if(re!==void 0)switch(re.length){case 2:n.vertexAttrib2fv(k.location,re);break;case 3:n.vertexAttrib3fv(k.location,re);break;case 4:n.vertexAttrib4fv(k.location,re);break;default:n.vertexAttrib1fv(k.location,re)}}}}v()}function A(){P();for(let z in i){let V=i[z];for(let F in V){let W=V[F];for(let U in W){let B=W[U];for(let D in B)u(B[D].object),delete B[D];delete W[U]}}delete i[z]}}function b(z){if(i[z.id]===void 0)return;let V=i[z.id];for(let F in V){let W=V[F];for(let U in W){let B=W[U];for(let D in B)u(B[D].object),delete B[D];delete W[U]}}delete i[z.id]}function x(z){for(let V in i){let F=i[V];for(let W in F){let U=F[W];if(U[z.id]===void 0)continue;let B=U[z.id];for(let D in B)u(B[D].object),delete B[D];delete U[z.id]}}}function S(z){for(let V in i){let F=i[V],W=z.isInstancedMesh===!0?z.id:0,U=F[W];if(U!==void 0){for(let B in U){let D=U[B];for(let $ in D)u(D[$].object),delete D[$];delete U[B]}delete F[W],Object.keys(F).length===0&&delete i[V]}}}function P(){C(),a=!0,r!==s&&(r=s,l(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:C,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function kv(n,e,t){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function a(c,l,u){u!==0&&(n.drawArraysInstanced(i,c,l,u),t.update(l,i,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,u);let f=0;for(let d=0;d<u;d++)f+=l[d];t.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Vv(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==ci&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let S=x===oi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Mn&&x!==xn&&!S&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(Ge("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Ge("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),T=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:E,maxFragmentUniforms:T,maxSamples:A,samples:b}}function Gv(n){let e=this,t=null,i=0,s=!1,r=!1,a=new si,o=new He,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||i!==0||s;return s=f,i=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let g=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,p=n.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{let v=r?0:i,E=v*4,T=p.clippingState||null;c.value=T,T=u(g,f,E,d);for(let A=0;A!==E;++A)T[A]=t[A];p.clippingState=T,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,d,g){let _=h!==null?h.length:0,m=null;if(_!==0){if(m=c.value,g!==!0||m===null){let p=d+_*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let E=0,T=d;E!==_;++E,T+=4)a.copy(h[E]).applyMatrix4(v,o),a.normal.toArray(m,T),m[T+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var Jp=256,Hv=3,Wv=20,_m=256,xm=16,qv=3,Xv=new L,$v=new Ue,Ol=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ul(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=Xv}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,f=c.autoClearColor,d=c.autoClearDepth,g=c.autoClearStencil,_=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(e.background=c.getClearColor($v));let m=new Or(i,s,u);return m.position.copy(o),m.update(c,e),c.autoClear=h,c.autoClearColor=f,c.autoClearDepth=d,c.autoClearStencil=g,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Jp,Pl(e))}_fromTexture(e,t){e.mapping===Yi||e.mapping===ps?this._setSize(e.image.length===0?Jp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Fl(e,!1,!1),i=Math.log2(e)-Hv;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Fl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Yv(),this._integrationMaterial=jv());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/xm);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-qv)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(_m*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Zv());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function Yv(){return Hr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${_m}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function jv(){return Hr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:xm}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Zv(){return Hr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Wv}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Jv(n){let e=new WeakMap,t=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Ha||d===Wa)if(e.has(f)){let g=e.get(f).texture;return o(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let _=new eo(g.height);return _.fromEquirectangularTexture(n,f),e.set(f,_),f.addEventListener("dispose",l),o(_.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,g=d===Ha||d===Wa,_=d===Yi||d===ps;if(g||_){let m=t.get(f),p=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return i===null&&(i=new Ol(n)),m=g?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let v=f.image;return g&&v&&v.height>0||_&&v&&c(v)?(i===null&&(i=new Ol(n)),m=g?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",u),m.texture):null}}}return f}function o(f,d){return d===Ha?f.mapping=Yi:d===Wa&&(f.mapping=ps),f}function c(f){let d=0,g=6;for(let _=0;_<g;_++)f[_]!==void 0&&d++;return d===g}function l(f){let d=f.target;d.removeEventListener("dispose",l);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function Kv(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&_i("WebGLRenderer: "+i+" extension not supported."),s}}}function Qv(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let _=r.get(g);_&&(e.remove(_),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function u(g){let _=g.attributes;for(let m in _)e.update(_[m],n.ARRAY_BUFFER)}function h(g){let _=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let v=_!==null?_.count:m.count-1,E=m.count>=65535?Lr:Ir,T=new E(Math.ceil(v/3)*6,1),A=T.array;if(_!==null){let x=_.array;p=_.version;for(let S=0,P=0;S<v;S+=3){let C=x[S+0],z=x[S+1],V=x[S+2];A[P++]=C,A[P++]=z,A[P++]=z,A[P++]=V,A[P++]=V,A[P++]=C}}else{p=m.version;for(let x=0,S=0;x<v;x+=3){let P=x+0,C=x+1,z=x+2;A[S++]=P,A[S++]=C,A[S++]=C,A[S++]=z,A[S++]=z,A[S++]=P}}T.version=p;let b=r.get(g);b&&e.remove(b),r.set(g,T)}function f(g){let _=r.get(g);if(_){let m=g.index;m!==null&&_.version<m.version&&h(g)}else h(g);return r.get(g)}function d(){for(let g in s){let _=s[g].deref();_!==void 0&&c(_)}}return{get:l,update:u,getWireframeAttribute:f,dispose:d}}function ey(n,e,t){let i;function s(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function c(h,f){n.drawElements(i,f,r,h*a),t.update(f,i,1)}function l(h,f,d){d!==0&&(n.drawElementsInstanced(i,f,r,h*a,d),t.update(f,i,d))}function u(h,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,h,0,d);let _=0;for(let m=0;m<d;m++)_+=f[m];t.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function ty(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Oe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function ny(n,e,t){let i=new WeakMap,s=new yt;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,f=i.get(o);if(f===void 0||f.count!==h){let P=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",P)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],E=0;d===!0&&(E=1),g===!0&&(E=2),_===!0&&(E=3);let T=o.attributes.position.count*E,A=1;T>e.maxTextureSize&&(A=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);let b=new Float32Array(T*A*4*h),x=new Ea(b,T,A,h);x.type=xn,x.needsUpdate=!0;let S=E*4;for(let C=0;C<h;C++){let z=m[C],V=p[C],F=v[C],W=T*A*4*C;for(let U=0;U<z.count;U++){let B=U*S;d===!0&&(s.fromBufferAttribute(z,U),b[W+B+0]=s.x,b[W+B+1]=s.y,b[W+B+2]=s.z,b[W+B+3]=0),g===!0&&(s.fromBufferAttribute(V,U),b[W+B+4]=s.x,b[W+B+5]=s.y,b[W+B+6]=s.z,b[W+B+7]=0),_===!0&&(s.fromBufferAttribute(F,U),b[W+B+8]=s.x,b[W+B+9]=s.y,b[W+B+10]=s.z,b[W+B+11]=F.itemSize===4?s.w:1)}}f={count:h,texture:x,size:new Ne(T,A)},i.set(o,f),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let d=0;for(let _=0;_<l.length;_++)d+=l[_];let g=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function iy(n,e,t,i,s){let r=new WeakMap;function a(l){let u=s.render.frame,h=l.geometry,f=e.get(l,h);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function o(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var sy={[hh]:"LINEAR_TONE_MAPPING",[fh]:"REINHARD_TONE_MAPPING",[dh]:"CINEON_TONE_MAPPING",[ph]:"ACES_FILMIC_TONE_MAPPING",[gh]:"AGX_TONE_MAPPING",[_h]:"NEUTRAL_TONE_MAPPING",[mh]:"CUSTOM_TONE_MAPPING"};function ry(n,e,t,i,s,r){let a=new Rn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,u=new Kt;u.setAttribute("position",new ht([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ht([0,2,0,0,2,0],2));let h=new Pc({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new dt(u,h),d=new Ga(-1,1,1,-1,0,1),g=null,_=null,m=!1,p,v=null,E=[],T=!1,A=performance.now();this.setSize=function(b,x){a.setSize(b,x),o!==null&&o.setSize(b,x),c!==null&&c.setSize(b,x);for(let S=0;S<E.length;S++){let P=E[S];P.setSize&&P.setSize(b,x)}},this.setEffects=function(b){E=b,T=E.length>0&&E[0].isRenderPass===!0;let x=a.width,S=a.height;E.length>0&&o===null&&(o=new Rn(x,S,{type:oi,depthBuffer:!1,stencilBuffer:!1}),c=new Rn(x,S,{type:oi,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&E.some(C=>C.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&l===null&&(l=new Hi(x,S),r===!0&&(l.format=Si,l.type=Gs)),a.dispose(),a.depthTexture=P?l:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let C=0;C<E.length;C++){let z=E[C];z.setSize&&z.setSize(x,S),P&&z.needsDepthTexture===!0&&z.setDepthTexture&&z.setDepthTexture(l)}},this.begin=function(b,x){if(m||b.toneMapping===bi&&E.length===0)return!1;if(v=x,x!==null){let S=x.width,P=x.height;(a.width!==S||a.height!==P)&&this.setSize(S,P)}return T===!1&&b.setRenderTarget(a),p=b.toneMapping,b.toneMapping=bi,!0},this.hasRenderPass=function(){return T},this.end=function(b){b.toneMapping=p,m=!0;let x=performance.now(),S=(x-A)/1e3;A=x;let P=a,C=o;for(let z=0;z<E.length;z++){let V=E[z];V.enabled!==!1&&(V.render(b,C,P,S),V.needsSwap!==!1&&(P=C,C=C===o?c:o))}if(g!==b.outputColorSpace||_!==b.toneMapping){g=b.outputColorSpace,_=b.toneMapping,h.defines={},ot.getTransfer(g)===mt&&(h.defines.SRGB_TRANSFER="");let z=sy[_];z&&(h.defines[z]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=P.texture,b.setRenderTarget(v),b.render(f,d),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var vm=new _n,ym=new Hi(1,1),Mm=new Ia(1),bm=new Ea,Sm=new wc,Tm=new Ra,Kp=[],Qp=[],em=new Float32Array(16),tm=new Float32Array(9),nm=new Float32Array(4);function Wr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Kp[s];if(r===void 0&&(r=new Float32Array(s),Kp[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Yt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function jt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Bl(n,e){let t=Qp[e];t===void 0&&(t=new Int32Array(e),Qp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function ay(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function oy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;n.uniform2fv(this.addr,e),jt(t,e)}}function cy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Yt(t,e))return;n.uniform3fv(this.addr,e),jt(t,e)}}function ly(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;n.uniform4fv(this.addr,e),jt(t,e)}}function uy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Yt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),jt(t,e)}else{if(Yt(t,i))return;nm.set(i),n.uniformMatrix2fv(this.addr,!1,nm),jt(t,i)}}function hy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Yt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),jt(t,e)}else{if(Yt(t,i))return;tm.set(i),n.uniformMatrix3fv(this.addr,!1,tm),jt(t,i)}}function fy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Yt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),jt(t,e)}else{if(Yt(t,i))return;em.set(i),n.uniformMatrix4fv(this.addr,!1,em),jt(t,i)}}function dy(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function py(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;n.uniform2iv(this.addr,e),jt(t,e)}}function my(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;n.uniform3iv(this.addr,e),jt(t,e)}}function gy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;n.uniform4iv(this.addr,e),jt(t,e)}}function _y(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function xy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;n.uniform2uiv(this.addr,e),jt(t,e)}}function vy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;n.uniform3uiv(this.addr,e),jt(t,e)}}function yy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;n.uniform4uiv(this.addr,e),jt(t,e)}}function zl(n){return n.version===0&&(n.compareFunction=Ch,n.needsUpdate=!0),n}function My(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=zl(ym):r=vm,t.setTexture2D(e||r,s)}function by(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Sm,s)}function Sy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=zl(Mm):r=Tm,t.setTextureCube(e||r,s)}function Ty(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||bm,s)}function Ey(n){switch(n){case 5126:return ay;case 35664:return oy;case 35665:return cy;case 35666:return ly;case 35674:return uy;case 35675:return hy;case 35676:return fy;case 5124:case 35670:return dy;case 35667:case 35671:return py;case 35668:case 35672:return my;case 35669:case 35673:return gy;case 5125:return _y;case 36294:return xy;case 36295:return vy;case 36296:return yy;case 35678:case 36198:case 36298:case 36306:case 35682:return My;case 35679:case 36299:case 36307:return by;case 35680:case 36300:case 36308:case 36293:return Sy;case 36289:case 36303:case 36311:case 36292:return Ty}}function Ay(n,e){n.uniform1fv(this.addr,e)}function wy(n,e){let t=Wr(e,this.size,2);n.uniform2fv(this.addr,t)}function Cy(n,e){let t=Wr(e,this.size,3);n.uniform3fv(this.addr,t)}function Ry(n,e){let t=Wr(e,this.size,4);n.uniform4fv(this.addr,t)}function Py(n,e){let t=Wr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Iy(n,e){let t=Wr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Ly(n,e){let t=Wr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Dy(n,e){n.uniform1iv(this.addr,e)}function Ny(n,e){n.uniform2iv(this.addr,e)}function Uy(n,e){n.uniform3iv(this.addr,e)}function Fy(n,e){n.uniform4iv(this.addr,e)}function Oy(n,e){n.uniform1uiv(this.addr,e)}function By(n,e){n.uniform2uiv(this.addr,e)}function zy(n,e){n.uniform3uiv(this.addr,e)}function ky(n,e){n.uniform4uiv(this.addr,e)}function Vy(n,e,t){let i=this.cache,s=e.length,r=Bl(t,s);Yt(i,r)||(n.uniform1iv(this.addr,r),jt(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=zl(ym):a=vm;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Gy(n,e,t){let i=this.cache,s=e.length,r=Bl(t,s);Yt(i,r)||(n.uniform1iv(this.addr,r),jt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Sm,r[a])}function Hy(n,e,t){let i=this.cache,s=e.length,r=Bl(t,s);Yt(i,r)||(n.uniform1iv(this.addr,r),jt(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=zl(Mm):a=Tm;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Wy(n,e,t){let i=this.cache,s=e.length,r=Bl(t,s);Yt(i,r)||(n.uniform1iv(this.addr,r),jt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||bm,r[a])}function qy(n){switch(n){case 5126:return Ay;case 35664:return wy;case 35665:return Cy;case 35666:return Ry;case 35674:return Py;case 35675:return Iy;case 35676:return Ly;case 5124:case 35670:return Dy;case 35667:case 35671:return Ny;case 35668:case 35672:return Uy;case 35669:case 35673:return Fy;case 5125:return Oy;case 36294:return By;case 36295:return zy;case 36296:return ky;case 35678:case 36198:case 36298:case 36306:case 35682:return Vy;case 35679:case 36299:case 36307:return Gy;case 35680:case 36300:case 36308:case 36293:return Hy;case 36289:case 36303:case 36311:case 36292:return Wy}}var Hh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Ey(t.type)}},Wh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=qy(t.type)}},qh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},kh=/(\w+)(\])?(\[|\.)?/g;function im(n,e){n.seq.push(e),n.map[e.id]=e}function Xy(n,e,t){let i=n.name,s=i.length;for(kh.lastIndex=0;;){let r=kh.exec(i),a=kh.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){im(t,l===void 0?new Hh(o,n,e):new Wh(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new qh(o),im(t,h)),t=h}}}var Gr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);Xy(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function sm(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var $y=37297,Yy=0;function jy(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var rm=new He;function Zy(n){ot._getMatrix(rm,ot.workingColorSpace,n);let e=`mat3( ${rm.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(n)){case ba:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return Ge("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function am(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+jy(n.getShaderSource(e),o)}else return r}function Jy(n,e){let t=Zy(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ky={[hh]:"Linear",[fh]:"Reinhard",[dh]:"Cineon",[ph]:"ACESFilmic",[gh]:"AgX",[_h]:"Neutral",[mh]:"Custom"};function Qy(n,e){let t=Ky[e];return t===void 0?(Ge("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Nl=new L;function e1(){ot.getLuminanceCoefficients(Nl);let n=Nl.x.toFixed(4),e=Nl.y.toFixed(4),t=Nl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function t1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qa).join(`
`)}function n1(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function i1(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Qa(n){return n!==""}function om(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function cm(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var s1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xh(n){return n.replace(s1,r1)}function r1(n,e){let t=Ye[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Xh(t)}var a1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lm(n){return n.replace(a1,o1)}function o1(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function um(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var c1={[Bs]:"SHADOWMAP_TYPE_PCF",[Br]:"SHADOWMAP_TYPE_VSM"};function l1(n){return c1[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var u1={[ps]:"ENVMAP_MODE_REFRACTION"};function h1(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":u1[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var f1={[Xc]:"ENVMAP_BLENDING_MULTIPLY",[wp]:"ENVMAP_BLENDING_MIX",[Cp]:"ENVMAP_BLENDING_ADD"};function d1(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":f1[n.combine]||"ENVMAP_BLENDING_NONE"}function p1(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=l1(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=h1(t),h=d1(t),f=t1(t),d=n1(r),g=s.createProgram(),_,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Qa).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Qa).join(`
`),m.length>0&&(m+=`
`)):(_=[um(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qa).join(`
`),m=[um(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==bi?"#define TONE_MAPPING":"",t.toneMapping!==bi?Ye.tonemapping_pars_fragment:"",t.toneMapping!==bi?Qy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,Jy("linearToOutputTexel",t.outputColorSpace),e1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Qa).join(`
`)),a=Xh(a),a=om(a,t),a=cm(a,t),o=Xh(o),o=om(o,t),o=cm(o,t),a=lm(a),o=lm(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===Ph?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ph?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=p+_+a,E=p+m+o,T=sm(s,s.VERTEX_SHADER,v),A=sm(s,s.FRAGMENT_SHADER,E);s.attachShader(g,T),s.attachShader(g,A),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function b(C){if(n.debug.checkShaderErrors){let z=s.getProgramInfoLog(g)||"",V=s.getShaderInfoLog(T)||"",F=s.getShaderInfoLog(A)||"",W=z.trim(),U=V.trim(),B=F.trim(),D=!0,$=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(D=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,T,A);else{let k=am(s,T,"vertex"),X=am(s,A,"fragment");Oe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+W+`
`+k+`
`+X)}else W!==""?Ge("WebGLProgram: Program Info Log:",W):(U===""||B==="")&&($=!1);$&&(C.diagnostics={runnable:D,programLog:W,vertexShader:{log:U,prefix:_},fragmentShader:{log:B,prefix:m}})}s.deleteShader(T),s.deleteShader(A),x=new Gr(s,g),S=i1(s,g)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(g,$y)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Yy++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=T,this.fragmentShader=A,this}var m1=0,$h=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Yh(e),t.set(e,i)),i}},Yh=class{constructor(e){this.id=m1++,this.code=e,this.usedTimes=0}};function g1(n){return n===ms||n===ja||n===Za}function _1(n,e,t,i,s,r){let a=new Aa,o=new $h,c=new Set,l=[],u=new Map,h=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return c.add(x),x===0?"uv":`uv${x}`}function g(x,S,P,C,z,V){let F=C.fog,W=z.geometry,U=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,D=e.get(x.envMap||U,B),$=f[x.type],k=i.precision;x.precision!==null&&(k=i.getMaxPrecision(x.precision),k!==x.precision&&Ge("WebGLProgram.getParameters:",x.precision,"not supported, using",k,"instead."));let X=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,re=X!==void 0?X.length:0,te=0;W.morphAttributes.position!==void 0&&(te=1),W.morphAttributes.normal!==void 0&&(te=2),W.morphAttributes.color!==void 0&&(te=3);let Ce,j,oe,xe;if($){let Me=Ei[$];Ce=Me.vertexShader,j=Me.fragmentShader}else{Ce=x.vertexShader,j=x.fragmentShader;let Me=o.getVertexShaderStage(x),Je=o.getFragmentShaderStage(x);o.update(x,Me,Je),oe=Me.id,xe=Je.id}let Re=n.getRenderTarget(),he=n.state.buffers.depth.getReversed(),Fe=z.isInstancedMesh===!0,Ot=z.isBatchedMesh===!0,Be=!!x.map,xt=!!x.matcap,At=!!D,rt=At&&D.isPMREMTexture===!0,en=!!x.aoMap,Lt=!!x.lightMap,Fn=!!x.bumpMap&&x.wireframe===!1,wt=!!x.normalMap,Jn=!!x.displacementMap,tn=!!x.emissiveMap,An=!!x.metalnessMap,On=!!x.roughnessMap,Bn=x.anisotropy>0,O=x.clearcoat>0,zn=x.diffuseRoughness>0,Ct=x.dispersion>0,Rt=x.retroreflectivity>0,de=x.iridescence>0,qt=x.sheen>0,ze=x.transmission>0,We=Bn&&!!x.anisotropyMap,w=O&&!!x.clearcoatMap,y=O&&!!x.clearcoatNormalMap,G=O&&!!x.clearcoatRoughnessMap,ne=zn&&!!x.diffuseRoughnessMap,Q=de&&!!x.iridescenceMap,le=de&&!!x.iridescenceThicknessMap,pe=qt&&!!x.sheenColorMap,J=qt&&!!x.sheenRoughnessMap,K=!!x.specularMap,ue=!!x.specularColorMap,Se=!!x.specularIntensityMap,R=ze&&!!x.transmissionMap,Z=ze&&!!x.thicknessMap,ie=!!x.gradientMap,ce=!!x.alphaMap,_e=x.alphaTest>0,ye=!!x.alphaHash,ke=!!x.extensions,se=bi;x.toneMapped&&(Re===null||Re.isXRRenderTarget===!0)&&(se=n.toneMapping);let Ze=rt?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,Ie={shaderID:$,shaderType:x.type,shaderName:x.name,vertexShader:Ce,fragmentShader:j,defines:x.defines,customVertexShaderID:oe,customFragmentShaderID:xe,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:k,batching:Ot,batchingColor:Ot&&z._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&z.instanceColor!==null,instancingMorph:Fe&&z.morphTexture!==null,outputColorSpace:Re===null?n.outputColorSpace:Re.isXRRenderTarget===!0?Re.texture.colorSpace:ot.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Be,matcap:xt,envMap:At,envMapMode:At&&D.mapping,envMapPMREM:rt,envMapMaxLod:rt?Ze.length-1:null,envMapSize:rt?Ze[0].width:null,aoMap:en,lightMap:Lt,bumpMap:Fn,normalMap:wt,displacementMap:Jn,emissiveMap:tn,normalMapObjectSpace:wt&&x.normalMapType===Ip,normalMapTangentSpace:wt&&x.normalMapType===Ja,packedNormalMap:wt&&x.normalMapType===Ja&&g1(x.normalMap.format),metalnessMap:An,roughnessMap:On,anisotropy:Bn,anisotropyMap:We,clearcoat:O,clearcoatMap:w,clearcoatNormalMap:y,clearcoatRoughnessMap:G,diffuseRoughness:zn,diffuseRoughnessMap:ne,dispersion:Ct,retroreflection:Rt,iridescence:de,iridescenceMap:Q,iridescenceThicknessMap:le,sheen:qt,sheenColorMap:pe,sheenRoughnessMap:J,specularMap:K,specularColorMap:ue,specularIntensityMap:Se,transmission:ze,transmissionMap:R,thicknessMap:Z,gradientMap:ie,opaque:x.transparent===!1&&x.blending===zr&&x.alphaToCoverage===!1,alphaMap:ce,alphaTest:_e,alphaHash:ye,combine:x.combine,mapUv:Be&&d(x.map.channel),aoMapUv:en&&d(x.aoMap.channel),lightMapUv:Lt&&d(x.lightMap.channel),bumpMapUv:Fn&&d(x.bumpMap.channel),normalMapUv:wt&&d(x.normalMap.channel),displacementMapUv:Jn&&d(x.displacementMap.channel),emissiveMapUv:tn&&d(x.emissiveMap.channel),metalnessMapUv:An&&d(x.metalnessMap.channel),roughnessMapUv:On&&d(x.roughnessMap.channel),anisotropyMapUv:We&&d(x.anisotropyMap.channel),clearcoatMapUv:w&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:y&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ne&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:le&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:J&&d(x.sheenRoughnessMap.channel),specularMapUv:K&&d(x.specularMap.channel),specularColorMapUv:ue&&d(x.specularColorMap.channel),specularIntensityMapUv:Se&&d(x.specularIntensityMap.channel),transmissionMapUv:R&&d(x.transmissionMap.channel),thicknessMapUv:Z&&d(x.thicknessMap.channel),alphaMapUv:ce&&d(x.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(wt||Bn),vertexNormals:!!W.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!W.attributes.uv&&(Be||ce),fog:!!F,useFog:x.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||W.attributes.normal===void 0&&wt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:he,skinning:z.isSkinnedMesh===!0,hasPositionAttribute:W.attributes.position!==void 0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:te,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:V.filter(Me=>Me.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:se,decodeVideoTexture:Be&&x.map.isVideoTexture===!0&&ot.getTransfer(x.map.colorSpace)===mt,decodeVideoTextureEmissive:tn&&x.emissiveMap.isVideoTexture===!0&&ot.getTransfer(x.emissiveMap.colorSpace)===mt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Dn,flipSided:x.side===$t,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ke&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&x.extensions.multiDraw===!0||Ot)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ie.vertexUv1s=c.has(1),Ie.vertexUv2s=c.has(2),Ie.vertexUv3s=c.has(3),c.clear(),Ie}function _(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)S.push(P),S.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(m(S,x),p(S,x)),S.push(x.customProgramCacheKey),S.join()}function m(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function p(x,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let S=f[x.type],P;if(S){let C=Ei[S];P=Ll.clone(C.uniforms)}else P=x.uniforms;return P}function E(x,S){let P=u.get(S);return P!==void 0?++P.usedTimes:(P=new p1(n,S,x,s),l.push(P),u.set(S,P)),P}function T(x){if(--x.usedTimes===0){let S=l.indexOf(x);l[S]=l[l.length-1],l.pop(),u.delete(x.cacheKey),x.destroy()}}function A(x){o.remove(x)}function b(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:v,acquireProgram:E,releaseProgram:T,releaseShaderCache:A,programs:l,dispose:b}}function x1(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function v1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function hm(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function fm(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,g,_,m,p){let v=n[e];return v===void 0?(v={id:f.id,object:f,geometry:d,material:g,materialVariant:a(f),groupOrder:_,renderOrder:f.renderOrder,z:m,group:p},n[e]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=g,v.materialVariant=a(f),v.groupOrder=_,v.renderOrder=f.renderOrder,v.z=m,v.group=p),e++,v}function c(f,d,g,_,m,p,v){v.reversedDepth===!0&&(m=-m);let E=o(f,d,g,_,m,p);g.transmission>0?i.push(E):g.transparent===!0?s.push(E):t.push(E)}function l(f,d,g,_,m,p){let v=o(f,d,g,_,m,p);g.transmission>0?i.unshift(v):g.transparent===!0?s.unshift(v):t.unshift(v)}function u(f,d){t.length>1&&t.sort(f||v1),i.length>1&&i.sort(d||hm),s.length>1&&s.sort(d||hm)}function h(){for(let f=e,d=n.length;f<d;f++){let g=n[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:h,sort:u}}function y1(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new fm,n.set(i,[a])):s>=r.length?(a=new fm,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function M1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new L,color:new Ue};break;case"SpotLight":t={position:new L,direction:new L,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new L,halfWidth:new L,halfHeight:new L};break}return n[e.id]=t,t}}}function b1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var S1=0;function T1(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function E1(n){let e=new M1,t=b1(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new L,r=new gt,a=new gt;function o(l){let u=0,h=0,f=0,d=0,g=0,_=0,m=0,p=0,v=0,E=0,T=0,A=0,b=0,x=0,S=0,P=0;l.sort(T1);for(let z=0,V=l.length;z<V;z++){let F=l[z],W=F.color,U=F.intensity,B=F.distance,D=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===ms?D=F.shadow.map.texture:D=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)u+=W.r*U,h+=W.g*U,f+=W.b*U;else if(F.isSunLight){let $=e.get(F);if($.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let k=F.shadow,X=t.get(F);X.shadowIntensity=k.intensity,X.shadowBias=k.bias,X.shadowNormalBias=k.normalBias,X.shadowRadius=k.radius,X.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),i.sunShadow[g]=X,i.sunShadowMap[g]=D;let re=k.getViewportCount();for(let te=0;te<re;te++)i.sunShadowMatrix[_+te]=k.getMatrix(te),i.sunShadowCascade[_+te]=k._cascadeData[te];_+=re,g++}i.sun[d]=$,d++}else if(F.isDirectionalLight){let $=e.get(F);if($.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let k=F.shadow,X=t.get(F);X.shadowIntensity=k.intensity,X.shadowBias=k.bias,X.shadowNormalBias=k.normalBias,X.shadowRadius=k.radius,X.shadowMapSize=k.mapSize,i.directionalShadow[m]=X,i.directionalShadowMap[m]=D,i.directionalShadowMatrix[m]=F.shadow.matrix,A++}i.directional[m]=$,m++}else if(F.isSpotLight){let $=e.get(F);$.position.setFromMatrixPosition(F.matrixWorld),$.color.copy(W).multiplyScalar(U),$.distance=B,$.coneCos=Math.cos(F.angle),$.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),$.decay=F.decay,i.spot[v]=$;let k=F.shadow;if(F.map&&(i.spotLightMap[S]=F.map,S++,k.updateMatrices(F),F.castShadow&&P++),i.spotLightMatrix[v]=k.matrix,F.castShadow){let X=t.get(F);X.shadowIntensity=k.intensity,X.shadowBias=k.bias,X.shadowNormalBias=k.normalBias,X.shadowRadius=k.radius,X.shadowMapSize=k.mapSize,i.spotShadow[v]=X,i.spotShadowMap[v]=D,x++}v++}else if(F.isRectAreaLight){let $=e.get(F);$.color.copy(W).multiplyScalar(U),$.halfWidth.set(F.width*.5,0,0),$.halfHeight.set(0,F.height*.5,0),i.rectArea[E]=$,E++}else if(F.isPointLight){let $=e.get(F);if($.color.copy(F.color).multiplyScalar(F.intensity),$.distance=F.distance,$.decay=F.decay,F.castShadow){let k=F.shadow,X=t.get(F);X.shadowIntensity=k.intensity,X.shadowBias=k.bias,X.shadowNormalBias=k.normalBias,X.shadowRadius=k.radius,X.shadowMapSize=k.mapSize,X.shadowCameraNear=k.camera.near,X.shadowCameraFar=k.camera.far,i.pointShadow[p]=X,i.pointShadowMap[p]=D,i.pointShadowMatrix[p]=F.shadow.matrix,b++}i.point[p]=$,p++}else if(F.isHemisphereLight){let $=e.get(F);$.skyColor.copy(F.color).multiplyScalar(U),$.groundColor.copy(F.groundColor).multiplyScalar(U),i.hemi[T]=$,T++}}E>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ve.LTC_FLOAT_1,i.rectAreaLTC2=ve.LTC_FLOAT_2):(i.rectAreaLTC1=ve.LTC_HALF_1,i.rectAreaLTC2=ve.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;let C=i.hash;(C.sunLength!==d||C.directionalLength!==m||C.pointLength!==p||C.spotLength!==v||C.rectAreaLength!==E||C.hemiLength!==T||C.numSunShadows!==g||C.numDirectionalShadows!==A||C.numPointShadows!==b||C.numSpotShadows!==x||C.numSpotMaps!==S)&&(i.sun.length=d,i.directional.length=m,i.spot.length=v,i.rectArea.length=E,i.point.length=p,i.hemi.length=T,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+S-P,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=P,C.sunLength=d,C.directionalLength=m,C.pointLength=p,C.spotLength=v,C.rectAreaLength=E,C.hemiLength=T,C.numSunShadows=g,C.numDirectionalShadows=A,C.numPointShadows=b,C.numSpotShadows=x,C.numSpotMaps=S,i.version=S1++)}function c(l,u){let h=0,f=0,d=0,g=0,_=0,m=0,p=u.matrixWorldInverse;for(let v=0,E=l.length;v<E;v++){let T=l[v];if(T.isSunLight){let A=i.sun[h];A.direction.setFromMatrixPosition(T.matrixWorld),A.direction.transformDirection(p),h++}else if(T.isDirectionalLight){let A=i.directional[f];A.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),f++}else if(T.isSpotLight){let A=i.spot[g];A.position.setFromMatrixPosition(T.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),g++}else if(T.isRectAreaLight){let A=i.rectArea[_];A.position.setFromMatrixPosition(T.matrixWorld),A.position.applyMatrix4(p),a.identity(),r.copy(T.matrixWorld),r.premultiply(p),a.extractRotation(r),A.halfWidth.set(T.width*.5,0,0),A.halfHeight.set(0,T.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),_++}else if(T.isPointLight){let A=i.point[d];A.position.setFromMatrixPosition(T.matrixWorld),A.position.applyMatrix4(p),d++}else if(T.isHemisphereLight){let A=i.hemi[m];A.direction.setFromMatrixPosition(T.matrixWorld),A.direction.transformDirection(p),m++}}}return{setup:o,setupView:c,state:i}}function dm(n){let e=new E1(n),t=[],i=[],s=[];function r(h){u.camera=h,t.length=0,i.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function o(h){i.push(h)}function c(){e.setup(t),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function l(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function A1(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new dm(n),e.set(s,[o])):r>=a.length?(o=new dm(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var w1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,C1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,R1=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],P1=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],pm=new gt,Ka=new L,Vh=new L;function I1(n,e,t){let i=new as,s=new Ne,r=new Ne,a=new yt,o=new Ic,c=new Lc,l={},u=t.maxTextureSize,h={[ds]:$t,[$t]:ds,[Dn]:Dn},f=new In({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ne},radius:{value:4}},vertexShader:w1,fragmentShader:C1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Kt;g.setAttribute("position",new Vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new dt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bs;let p=this.type;this.render=function(b,x,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===cp&&(Ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Bs);let P=n.getRenderTarget(),C=n.getActiveCubeFace(),z=n.getActiveMipmapLevel(),V=n.state;V.setBlending(zs),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let F=p!==this.type;F&&x.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(U=>U.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,U=b.length;W<U;W++){let B=b[W],D=B.shadow;if(D===void 0){Ge("WebGLShadowMap:",B,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let $=D.getFrameExtents();s.multiply($),r.copy(D.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/$.x),s.x=r.x*$.x,D.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/$.y),s.y=r.y*$.y,D.mapSize.y=r.y));let k=n.state.buffers.depth.getReversed();if(D.camera._reversedDepth=k,D.map===null||F===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===Br){if(B.isPointLight){Ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new Rn(s.x,s.y,{format:ms,type:oi,minFilter:gn,magFilter:gn,generateMipmaps:!1}),D.map.texture.name=B.name+".shadowMap",D.map.depthTexture=new Hi(s.x,s.y,xn),D.map.depthTexture.name=B.name+".shadowMapDepth",D.map.depthTexture.format=xi,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=Tt,D.map.depthTexture.magFilter=Tt}else B.isPointLight?(D.map=new eo(s.x),D.map.depthTexture=new Ia(s.x,ai)):(D.map=new Rn(s.x,s.y),D.map.depthTexture=new Hi(s.x,s.y,ai)),D.map.depthTexture.name=B.name+".shadowMap",D.map.depthTexture.format=xi,this.type===Bs?(D.map.depthTexture.compareFunction=k?wh:Ah,D.map.depthTexture.minFilter=gn,D.map.depthTexture.magFilter=gn):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=Tt,D.map.depthTexture.magFilter=Tt);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==s.x||D.map.height!==s.y)&&D.map.setSize(s.x,s.y);let X=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();B.isPointLight!==!0&&D.updateMatrices(B,S);let re=(D.camera.layers.mask&4294967294)!==0?D.camera.layers:S.layers;for(let te=0;te<X;te++){let Ce=D.getCamera(te);if(B.isPointLight){let j=D.camera,oe=D.matrix,xe=B.distance||j.far;xe!==j.far&&(j.far=xe,j.updateProjectionMatrix()),Ka.setFromMatrixPosition(B.matrixWorld),j.position.copy(Ka),Vh.copy(j.position),Vh.add(R1[te]),j.up.copy(P1[te]),j.lookAt(Vh),j.updateMatrixWorld(),oe.makeTranslation(-Ka.x,-Ka.y,-Ka.z),pm.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),D._frustum.setFromProjectionMatrix(pm,j.coordinateSystem,j.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)n.setRenderTarget(D.map,te),n.clear();else{te===0&&(n.setRenderTarget(D.map),n.clear());let j=D.getViewport(te);a.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),V.viewport(a)}i=D.getFrustum(te),T(x,S,Ce,B,re,this.type)}D.isPointLightShadow!==!0&&this.type===Br&&v(D,S),D.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(P,C,z)};function v(b,x){let S=e.update(_);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new Rn(s.x,s.y,{format:ms,type:oi}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(x,null,S,f,_,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(x,null,S,d,_,null)}function E(b,x,S,P){let C=null,z=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(z!==void 0)C=z;else if(C=S.isPointLight===!0?c:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let V=C.uuid,F=x.uuid,W=l[V];W===void 0&&(W={},l[V]=W);let U=W[F];U===void 0&&(U=C.clone(),W[F]=U,x.addEventListener("dispose",A)),C=U}if(C.visible=x.visible,C.wireframe=x.wireframe,P===Br?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:h[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,S.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let V=n.properties.get(C);V.light=S}return C}function T(b,x,S,P,C,z){if(b.visible===!1)return;if(b.layers.test(C)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&z===Br)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let W=e.update(b),U=b.material;if(Array.isArray(U)){let B=W.groups;for(let D=0,$=B.length;D<$;D++){let k=B[D],X=U[k.materialIndex];if(X&&X.visible){let re=E(b,X,P,z);b.onBeforeShadow(n,b,x,S,W,re,k),n.renderBufferDirect(S,null,W,re,b,k),b.onAfterShadow(n,b,x,S,W,re,k)}}}else if(U.visible){let B=E(b,U,P,z);b.onBeforeShadow(n,b,x,S,W,B,null),n.renderBufferDirect(S,null,W,B,b,null),b.onAfterShadow(n,b,x,S,W,B,null)}}let F=b.children;for(let W=0,U=F.length;W<U;W++)T(F[W],x,S,P,C,z)}function A(b){b.target.removeEventListener("dispose",A);for(let S in l){let P=l[S],C=b.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}function L1(n,e){function t(){let R=!1,Z=new yt,ie=null,ce=new yt(0,0,0,0);return{setMask:function(_e){ie!==_e&&!R&&(n.colorMask(_e,_e,_e,_e),ie=_e)},setLocked:function(_e){R=_e},setClear:function(_e,ye,ke,se,Ze){Ze===!0&&(_e*=se,ye*=se,ke*=se),Z.set(_e,ye,ke,se),ce.equals(Z)===!1&&(n.clearColor(_e,ye,ke,se),ce.copy(Z))},reset:function(){R=!1,ie=null,ce.set(-1,0,0,0)}}}function i(){let R=!1,Z=!1,ie=null,ce=null,_e=null;return{setReversed:function(ye){if(Z!==ye){let ke=e.get("EXT_clip_control");ye?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),Z=ye;let se=_e;_e=null,this.setClear(se)}},getReversed:function(){return Z},setTest:function(ye){ye?he(n.DEPTH_TEST):Fe(n.DEPTH_TEST)},setMask:function(ye){ie!==ye&&!R&&(n.depthMask(ye),ie=ye)},setFunc:function(ye){if(Z&&(ye=Vp[ye]),ce!==ye){switch(ye){case pc:n.depthFunc(n.NEVER);break;case mc:n.depthFunc(n.ALWAYS);break;case gc:n.depthFunc(n.LESS);break;case Tr:n.depthFunc(n.LEQUAL);break;case _c:n.depthFunc(n.EQUAL);break;case xc:n.depthFunc(n.GEQUAL);break;case vc:n.depthFunc(n.GREATER);break;case yc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ce=ye}},setLocked:function(ye){R=ye},setClear:function(ye){_e!==ye&&(_e=ye,Z&&(ye=1-ye),n.clearDepth(ye))},reset:function(){R=!1,ie=null,ce=null,_e=null,Z=!1}}}function s(){let R=!1,Z=null,ie=null,ce=null,_e=null,ye=null,ke=null,se=null,Ze=null;return{setTest:function(Ie){R||(Ie?he(n.STENCIL_TEST):Fe(n.STENCIL_TEST))},setMask:function(Ie){Z!==Ie&&!R&&(n.stencilMask(Ie),Z=Ie)},setFunc:function(Ie,Me,Je){(ie!==Ie||ce!==Me||_e!==Je)&&(n.stencilFunc(Ie,Me,Je),ie=Ie,ce=Me,_e=Je)},setOp:function(Ie,Me,Je){(ye!==Ie||ke!==Me||se!==Je)&&(n.stencilOp(Ie,Me,Je),ye=Ie,ke=Me,se=Je)},setLocked:function(Ie){R=Ie},setClear:function(Ie){Ze!==Ie&&(n.clearStencil(Ie),Ze=Ie)},reset:function(){R=!1,Z=null,ie=null,ce=null,_e=null,ye=null,ke=null,se=null,Ze=null}}}let r=new t,a=new i,o=new s,c={},l=new WeakMap,u={},h={},f={},d=new WeakMap,g=[],_=null,m=!1,p=null,v=null,E=null,T=null,A=null,b=null,x=null,S=new Ue(0,0,0),P=0,C=!1,z=null,V=null,F=null,W=null,U=null,B=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,$=0,k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(k)[1]),D=$>=1):k.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),D=$>=2);let X=null,re={},te=n.getParameter(n.SCISSOR_BOX),Ce=n.getParameter(n.VIEWPORT),j=new yt().fromArray(te),oe=new yt().fromArray(Ce);function xe(R,Z,ie,ce){let _e=new Uint8Array(4),ye=n.createTexture();n.bindTexture(R,ye),n.texParameteri(R,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(R,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ke=0;ke<ie;ke++)R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY?n.texImage3D(Z,0,n.RGBA,1,1,ce,0,n.RGBA,n.UNSIGNED_BYTE,_e):n.texImage2D(Z+ke,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,_e);return ye}let Re={};Re[n.TEXTURE_2D]=xe(n.TEXTURE_2D,n.TEXTURE_2D,1),Re[n.TEXTURE_CUBE_MAP]=xe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Re[n.TEXTURE_2D_ARRAY]=xe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Re[n.TEXTURE_3D]=xe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),he(n.DEPTH_TEST),a.setFunc(Tr),wt(!1),Jn(rh),he(n.CULL_FACE),Lt(zs);function he(R){u[R]!==!0&&(n.enable(R),u[R]=!0)}function Fe(R){u[R]!==!1&&(n.disable(R),u[R]=!1)}function Ot(R,Z){return R===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===Z&&f[n.READ_FRAMEBUFFER]===Z?!1:(n.bindFramebuffer(n.FRAMEBUFFER,Z),f[n.DRAW_FRAMEBUFFER]=Z,f[n.READ_FRAMEBUFFER]=Z,!0):f[R]===Z?!1:(n.bindFramebuffer(R,Z),f[R]=Z,!0)}function Be(R){return R===n.FRAMEBUFFER&&(R=n.DRAW_FRAMEBUFFER),f[R]||null}function xt(R,Z){let ie=g,ce=!1;if(R){ie=d.get(Z),ie===void 0&&(ie=[],d.set(Z,ie));let _e=R.textures;if(ie.length!==_e.length||ie[0]!==n.COLOR_ATTACHMENT0){for(let ye=0,ke=_e.length;ye<ke;ye++)ie[ye]=n.COLOR_ATTACHMENT0+ye;ie.length=_e.length,ce=!0}}else ie[0]!==n.BACK&&(ie[0]=n.BACK,ce=!0);ce&&n.drawBuffers(ie)}function At(R){return _!==R?(n.useProgram(R),_=R,!0):!1}let rt={[ks]:n.FUNC_ADD,[up]:n.FUNC_SUBTRACT,[hp]:n.FUNC_REVERSE_SUBTRACT};rt[fp]=n.MIN,rt[dp]=n.MAX;let en={[pp]:n.ZERO,[mp]:n.ONE,[gp]:n.SRC_COLOR,[lh]:n.SRC_ALPHA,[bp]:n.SRC_ALPHA_SATURATE,[yp]:n.DST_COLOR,[xp]:n.DST_ALPHA,[_p]:n.ONE_MINUS_SRC_COLOR,[uh]:n.ONE_MINUS_SRC_ALPHA,[Mp]:n.ONE_MINUS_DST_COLOR,[vp]:n.ONE_MINUS_DST_ALPHA,[Sp]:n.CONSTANT_COLOR,[Tp]:n.ONE_MINUS_CONSTANT_COLOR,[Ep]:n.CONSTANT_ALPHA,[Ap]:n.ONE_MINUS_CONSTANT_ALPHA};function Lt(R,Z,ie,ce,_e,ye,ke,se,Ze,Ie){if(R===zs){m===!0&&(Fe(n.BLEND),m=!1);return}if(m===!1&&(he(n.BLEND),m=!0),R!==lp){if(R!==p||Ie!==C){if((v!==ks||A!==ks)&&(n.blendEquation(n.FUNC_ADD),v=ks,A=ks),Ie)switch(R){case zr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ah:n.blendFunc(n.ONE,n.ONE);break;case oh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ch:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Oe("WebGLState: Invalid blending: ",R);break}else switch(R){case zr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ah:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case oh:Oe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ch:Oe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Oe("WebGLState: Invalid blending: ",R);break}E=null,T=null,b=null,x=null,S.set(0,0,0),P=0,p=R,C=Ie}return}_e=_e||Z,ye=ye||ie,ke=ke||ce,(Z!==v||_e!==A)&&(n.blendEquationSeparate(rt[Z],rt[_e]),v=Z,A=_e),(ie!==E||ce!==T||ye!==b||ke!==x)&&(n.blendFuncSeparate(en[ie],en[ce],en[ye],en[ke]),E=ie,T=ce,b=ye,x=ke),(se.equals(S)===!1||Ze!==P)&&(n.blendColor(se.r,se.g,se.b,Ze),S.copy(se),P=Ze),p=R,C=!1}function Fn(R,Z){R.side===Dn?Fe(n.CULL_FACE):he(n.CULL_FACE);let ie=R.side===$t;Z&&(ie=!ie),wt(ie),R.blending===zr&&R.transparent===!1?Lt(zs):Lt(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),a.setFunc(R.depthFunc),a.setTest(R.depthTest),a.setMask(R.depthWrite),r.setMask(R.colorWrite);let ce=R.stencilWrite;o.setTest(ce),ce&&(o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),An(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?he(n.SAMPLE_ALPHA_TO_COVERAGE):Fe(n.SAMPLE_ALPHA_TO_COVERAGE)}function wt(R){z!==R&&(R?n.frontFace(n.CW):n.frontFace(n.CCW),z=R)}function Jn(R){R!==ap?(he(n.CULL_FACE),R!==V&&(R===rh?n.cullFace(n.BACK):R===op?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Fe(n.CULL_FACE),V=R}function tn(R){R!==F&&(D&&n.lineWidth(R),F=R)}function An(R,Z,ie){R?(he(n.POLYGON_OFFSET_FILL),(W!==Z||U!==ie)&&(W=Z,U=ie,a.getReversed()&&(Z=-Z,ie=-ie),n.polygonOffset(Z,ie))):Fe(n.POLYGON_OFFSET_FILL)}function On(R){R?he(n.SCISSOR_TEST):Fe(n.SCISSOR_TEST)}function Bn(R){R===void 0&&(R=n.TEXTURE0+B-1),X!==R&&(n.activeTexture(R),X=R)}function O(R,Z,ie){ie===void 0&&(X===null?ie=n.TEXTURE0+B-1:ie=X);let ce=re[ie];ce===void 0&&(ce={type:void 0,texture:void 0},re[ie]=ce),(ce.type!==R||ce.texture!==Z)&&(X!==ie&&(n.activeTexture(ie),X=ie),n.bindTexture(R,Z||Re[R]),ce.type=R,ce.texture=Z)}function zn(){let R=re[X];R!==void 0&&R.type!==void 0&&(n.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function Ct(){try{n.compressedTexImage2D(...arguments)}catch(R){Oe("WebGLState:",R)}}function Rt(){try{n.compressedTexImage3D(...arguments)}catch(R){Oe("WebGLState:",R)}}function de(){try{n.texSubImage2D(...arguments)}catch(R){Oe("WebGLState:",R)}}function qt(){try{n.texSubImage3D(...arguments)}catch(R){Oe("WebGLState:",R)}}function ze(){try{n.compressedTexSubImage2D(...arguments)}catch(R){Oe("WebGLState:",R)}}function We(){try{n.compressedTexSubImage3D(...arguments)}catch(R){Oe("WebGLState:",R)}}function w(){try{n.texStorage2D(...arguments)}catch(R){Oe("WebGLState:",R)}}function y(){try{n.texStorage3D(...arguments)}catch(R){Oe("WebGLState:",R)}}function G(){try{n.texImage2D(...arguments)}catch(R){Oe("WebGLState:",R)}}function ne(){try{n.texImage3D(...arguments)}catch(R){Oe("WebGLState:",R)}}function Q(R){return h[R]!==void 0?h[R]:n.getParameter(R)}function le(R,Z){h[R]!==Z&&(n.pixelStorei(R,Z),h[R]=Z)}function pe(R){j.equals(R)===!1&&(n.scissor(R.x,R.y,R.z,R.w),j.copy(R))}function J(R){oe.equals(R)===!1&&(n.viewport(R.x,R.y,R.z,R.w),oe.copy(R))}function K(R,Z){let ie=l.get(Z);ie===void 0&&(ie=new WeakMap,l.set(Z,ie));let ce=ie.get(R);ce===void 0&&(ce=n.getUniformBlockIndex(Z,R.name),n.uniformBlockBinding(Z,ce,ce),ie.set(R,ce))}function ue(R,Z,ie){let _e=l.get(Z).get(R);c[_e]!==ie&&(n.bindBufferBase(n.UNIFORM_BUFFER,_e,ie),c[_e]=ie)}function Se(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},X=null,re={},f={},c={},d=new WeakMap,g=[],_=null,m=!1,p=null,v=null,E=null,T=null,A=null,b=null,x=null,S=new Ue(0,0,0),P=0,C=!1,z=null,V=null,F=null,W=null,U=null,j.set(0,0,n.canvas.width,n.canvas.height),oe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:he,disable:Fe,bindFramebuffer:Ot,getBoundFramebuffer:Be,drawBuffers:xt,useProgram:At,setBlending:Lt,setMaterial:Fn,setFlipSided:wt,setCullFace:Jn,setLineWidth:tn,setPolygonOffset:An,setScissorTest:On,activeTexture:Bn,bindTexture:O,unbindTexture:zn,compressedTexImage2D:Ct,compressedTexImage3D:Rt,texImage2D:G,texImage3D:ne,pixelStorei:le,getParameter:Q,updateUBOMapping:K,uniformBlockBinding:ue,texStorage2D:w,texStorage3D:y,texSubImage2D:de,texSubImage3D:qt,compressedTexSubImage2D:ze,compressedTexSubImage3D:We,scissor:pe,viewport:J,reset:Se}}function D1(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ne,u=new WeakMap,h=new Set,f,d=new WeakMap,g=new Set,_=new FinalizationRegistry(w=>g.delete(w)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(w,y){return m?new OffscreenCanvas(w,y):Sa("canvas")}function v(w,y,G){let ne=1,Q=We(w);if((Q.width>G||Q.height>G)&&(ne=G/Math.max(Q.width,Q.height)),ne<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let le=Math.floor(ne*Q.width),pe=Math.floor(ne*Q.height);f===void 0&&(f=p(le,pe));let J=y?p(le,pe):f;return J.width=le,J.height=pe,J.getContext("2d").drawImage(w,0,0,le,pe),Ge("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+le+"x"+pe+")."),J}else return"data"in w&&Ge("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),w;return w}function E(w){return w.type===xn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:w.generateMipmaps}function T(w){n.generateMipmap(w)}function A(w){return w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?n.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(w,y,G,ne,Q,le=!1){if(w!==null){if(n[w]!==void 0)return n[w];Ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let pe;ne&&(pe=e.get("EXT_texture_norm16"),pe||Ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=y;if(y===n.RED&&(G===n.FLOAT&&(J=n.R32F),G===n.HALF_FLOAT&&(J=n.R16F),G===n.UNSIGNED_BYTE&&(J=n.R8),G===n.UNSIGNED_SHORT&&pe&&(J=pe.R16_EXT),G===n.SHORT&&pe&&(J=pe.R16_SNORM_EXT)),y===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.R8UI),G===n.UNSIGNED_SHORT&&(J=n.R16UI),G===n.UNSIGNED_INT&&(J=n.R32UI),G===n.BYTE&&(J=n.R8I),G===n.SHORT&&(J=n.R16I),G===n.INT&&(J=n.R32I)),y===n.RG&&(G===n.FLOAT&&(J=n.RG32F),G===n.HALF_FLOAT&&(J=n.RG16F),G===n.UNSIGNED_BYTE&&(J=n.RG8),G===n.UNSIGNED_SHORT&&pe&&(J=pe.RG16_EXT),G===n.SHORT&&pe&&(J=pe.RG16_SNORM_EXT)),y===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.RG8UI),G===n.UNSIGNED_SHORT&&(J=n.RG16UI),G===n.UNSIGNED_INT&&(J=n.RG32UI),G===n.BYTE&&(J=n.RG8I),G===n.SHORT&&(J=n.RG16I),G===n.INT&&(J=n.RG32I)),y===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.RGB8UI),G===n.UNSIGNED_SHORT&&(J=n.RGB16UI),G===n.UNSIGNED_INT&&(J=n.RGB32UI),G===n.BYTE&&(J=n.RGB8I),G===n.SHORT&&(J=n.RGB16I),G===n.INT&&(J=n.RGB32I)),y===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),G===n.UNSIGNED_INT&&(J=n.RGBA32UI),G===n.BYTE&&(J=n.RGBA8I),G===n.SHORT&&(J=n.RGBA16I),G===n.INT&&(J=n.RGBA32I)),y===n.RGB&&(G===n.UNSIGNED_SHORT&&pe&&(J=pe.RGB16_EXT),G===n.SHORT&&pe&&(J=pe.RGB16_SNORM_EXT),G===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),y===n.RGBA){let K=le?ba:ot.getTransfer(Q);G===n.FLOAT&&(J=n.RGBA32F),G===n.HALF_FLOAT&&(J=n.RGBA16F),G===n.UNSIGNED_BYTE&&(J=K===mt?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT&&pe&&(J=pe.RGBA16_EXT),G===n.SHORT&&pe&&(J=pe.RGBA16_SNORM_EXT),G===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function x(w,y){let G;return w?y===null||y===ai||y===Gs?G=n.DEPTH24_STENCIL8:y===xn?G=n.DEPTH32F_STENCIL8:y===kr&&(G=n.DEPTH24_STENCIL8,Ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===ai||y===Gs?G=n.DEPTH_COMPONENT24:y===xn?G=n.DEPTH_COMPONENT32F:y===kr&&(G=n.DEPTH_COMPONENT16),G}function S(w,y){return E(w)===!0||w.isFramebufferTexture&&w.minFilter!==Tt&&w.minFilter!==gn?Math.log2(Math.max(y.width,y.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?y.mipmaps.length:1}function P(w){let y=new WeakRef(w);i.get(w).__ref=y,g.add(y),_.register(w,y,y)}function C(w){let y=i.get(w).__ref;y!==void 0&&(g.delete(y),_.unregister(y))}function z(w){F(w.target)}function V(w){W(w.target)}function F(w){w.removeEventListener("dispose",z),C(w),B(w),w.isVideoTexture&&u.delete(w),w.isHTMLTexture&&h.delete(w)}function W(w){w.removeEventListener("dispose",V),C(w),$(w)}function U(){for(let w of g){let y=w.deref();y!==void 0&&(y.isRenderTarget===!0?W(y):F(y))}g.clear(),h.clear()}function B(w){let y=i.get(w);if(y.__webglInit===void 0)return;let G=w.source,ne=d.get(G);if(ne){let Q=ne[y.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&D(w),Object.keys(ne).length===0&&d.delete(G)}i.remove(w)}function D(w){let y=i.get(w);n.deleteTexture(y.__webglTexture);let G=w.source,ne=d.get(G);delete ne[y.__cacheKey],a.memory.textures--}function $(w){let y=i.get(w);y.__depthDisposeCallback&&y.__depthDisposeCallback();let G=w.depthTexture;if(G&&G.renderTarget===w&&F(G),w.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(y.__webglFramebuffer[Q]))for(let le=0;le<y.__webglFramebuffer[Q].length;le++)n.deleteFramebuffer(y.__webglFramebuffer[Q][le]);else n.deleteFramebuffer(y.__webglFramebuffer[Q]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[Q])}else{if(Array.isArray(y.__webglFramebuffer))for(let Q=0;Q<y.__webglFramebuffer.length;Q++)n.deleteFramebuffer(y.__webglFramebuffer[Q]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let Q=0;Q<y.__webglColorRenderbuffer.length;Q++)y.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[Q]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let ne=w.textures;for(let Q=0,le=ne.length;Q<le;Q++){let pe=i.get(ne[Q]);pe.__webglTexture&&(n.deleteTexture(pe.__webglTexture),a.memory.textures--),i.remove(ne[Q])}i.remove(w)}let k=0;function X(){k=0}function re(){return k}function te(w){k=w}function Ce(){let w=k;return w>=s.maxTextures&&Ge("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,w}function j(w){let y=[];return y.push(w.wrapS),y.push(w.wrapT),y.push(w.wrapR||0),y.push(w.magFilter),y.push(w.minFilter),y.push(w.anisotropy),y.push(w.internalFormat),y.push(w.format),y.push(w.type),y.push(w.generateMipmaps),y.push(w.mipmapsAutoUpdate),y.push(w.premultiplyAlpha),y.push(w.flipY),y.push(w.unpackAlignment),y.push(w.colorSpace),y.join()}function oe(w,y){let G=i.get(w);if(w.isVideoTexture&&qt(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&G.__version!==w.version){let ne=w.image;if(ne===null)Ge("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)Ge("WebGLRenderer: Texture marked for update but image is incomplete");else{Lt(G,w,y);return}}else w.isExternalTexture&&(G.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+y)}function xe(w,y){let G=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&G.__version!==w.version){Lt(G,w,y);return}else w.isExternalTexture&&(G.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+y)}function Re(w,y){let G=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&G.__version!==w.version){Lt(G,w,y);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+y)}function he(w,y){let G=i.get(w);if(w.version>0&&G.__version!==w.version){Fn(G,w,y);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+y)}let Fe={[Mc]:n.REPEAT,[gi]:n.CLAMP_TO_EDGE,[bc]:n.MIRRORED_REPEAT},Ot={[Tt]:n.NEAREST,[$c]:n.NEAREST_MIPMAP_NEAREST,[vh]:n.NEAREST_MIPMAP_LINEAR,[gn]:n.LINEAR,[Rp]:n.LINEAR_MIPMAP_NEAREST,[Vs]:n.LINEAR_MIPMAP_LINEAR},Be={[Dp]:n.NEVER,[Ch]:n.ALWAYS,[Np]:n.LESS,[Ah]:n.LEQUAL,[Up]:n.EQUAL,[wh]:n.GEQUAL,[Fp]:n.GREATER,[Op]:n.NOTEQUAL};function xt(w,y){let G=y.magFilter,ne=y.minFilter;if(y.type===xn&&y.format!==xi&&y.format!==Si&&e.has("OES_texture_float_linear")===!1&&((G!==Tt||ne!==Tt&&ne!==$c)&&_i("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=Tt,ne=ne!==Tt&&ne!==gn&&y.mipmaps.length>0?$c:Tt),n.texParameteri(w,n.TEXTURE_WRAP_S,Fe[y.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,Fe[y.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,Fe[y.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,Ot[G]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,Ot[ne]),y.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,Be[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Tt||y.minFilter!==vh&&y.minFilter!==Vs||y.type===xn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let Q=e.get("EXT_texture_filter_anisotropic");n.texParameterf(w,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function At(w,y){let G=!1;w.__webglInit===void 0&&(w.__webglInit=!0,y.addEventListener("dispose",z),P(y));let ne=y.source,Q=d.get(ne);Q===void 0&&(Q={},d.set(ne,Q));let le=j(y);if(le!==w.__cacheKey){Q[le]===void 0&&(Q[le]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,G=!0),Q[le].usedTimes++;let pe=Q[w.__cacheKey];pe!==void 0&&(Q[w.__cacheKey].usedTimes--,pe.usedTimes===0&&D(y)),w.__cacheKey=le,w.__webglTexture=Q[le].texture}return G}function rt(w,y,G){return Math.floor(Math.floor(w/G)/y)}function en(w,y,G,ne){let le=w.updateRanges;if(le.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,G,ne,y.data);else{le.sort((Se,R)=>Se.start-R.start);let pe=0;for(let Se=1;Se<le.length;Se++){let R=le[pe],Z=le[Se],ie=R.start+R.count,ce=rt(Z.start,y.width,4),_e=rt(R.start,y.width,4);Z.start<=ie+1&&ce===_e&&rt(Z.start+Z.count-1,y.width,4)===ce?R.count=Math.max(R.count,Z.start+Z.count-R.start):(++pe,le[pe]=Z)}le.length=pe+1;let J=t.getParameter(n.UNPACK_ROW_LENGTH),K=t.getParameter(n.UNPACK_SKIP_PIXELS),ue=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let Se=0,R=le.length;Se<R;Se++){let Z=le[Se],ie=Math.floor(Z.start/4),ce=Math.ceil(Z.count/4),_e=ie%y.width,ye=Math.floor(ie/y.width),ke=ce,se=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,_e),t.pixelStorei(n.UNPACK_SKIP_ROWS,ye),t.texSubImage2D(n.TEXTURE_2D,0,_e,ye,ke,se,G,ne,y.data)}w.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,J),t.pixelStorei(n.UNPACK_SKIP_PIXELS,K),t.pixelStorei(n.UNPACK_SKIP_ROWS,ue)}}function Lt(w,y,G){let ne=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(ne=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(ne=n.TEXTURE_3D);let Q=At(w,y),le=y.source;t.bindTexture(ne,w.__webglTexture,n.TEXTURE0+G);let pe=i.get(le);if(le.version!==pe.__version||Q===!0){if(t.activeTexture(n.TEXTURE0+G),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let se=ot.getPrimaries(ot.workingColorSpace),Ze=y.colorSpace===ji?null:ot.getPrimaries(y.colorSpace),Ie=y.colorSpace===ji||se===Ze?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie)}t.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment);let K=v(y.image,!1,s.maxTextureSize);K=ze(y,K);let ue=r.convert(y.format,y.colorSpace),Se=r.convert(y.type),R=b(y.internalFormat,ue,Se,y.normalized,y.colorSpace,y.isVideoTexture);xt(ne,y);let Z,ie=y.mipmaps,ce=y.isVideoTexture!==!0,_e=pe.__version===void 0||Q===!0,ye=le.dataReady,ke=S(y,K);if(y.isDepthTexture)R=x(y.format===Si,y.type),_e&&(ce?t.texStorage2D(n.TEXTURE_2D,1,R,K.width,K.height):t.texImage2D(n.TEXTURE_2D,0,R,K.width,K.height,0,ue,Se,null));else if(y.isDataTexture)if(ie.length>0){ce&&_e&&t.texStorage2D(n.TEXTURE_2D,ke,R,ie[0].width,ie[0].height);for(let se=0,Ze=ie.length;se<Ze;se++)Z=ie[se],ce?ye&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,Z.width,Z.height,ue,Se,Z.data):t.texImage2D(n.TEXTURE_2D,se,R,Z.width,Z.height,0,ue,Se,Z.data);y.generateMipmaps=!1}else ce?(_e&&t.texStorage2D(n.TEXTURE_2D,ke,R,K.width,K.height),ye&&en(y,K,ue,Se)):t.texImage2D(n.TEXTURE_2D,0,R,K.width,K.height,0,ue,Se,K.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){ce&&_e&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ke,R,ie[0].width,ie[0].height,K.depth);for(let se=0,Ze=ie.length;se<Ze;se++)if(Z=ie[se],y.format!==ci)if(ue!==null)if(ce){if(ye)if(y.layerUpdates.size>0){let Ie=Nh(Z.width,Z.height,y.format,y.type);for(let Me of y.layerUpdates){let Je=Z.data.subarray(Me*Ie/Z.data.BYTES_PER_ELEMENT,(Me+1)*Ie/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,Me,Z.width,Z.height,1,ue,Je)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,Z.width,Z.height,K.depth,ue,Z.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,se,R,Z.width,Z.height,K.depth,0,Z.data,0,0);else Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?ye&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,Z.width,Z.height,K.depth,ue,Se,Z.data):t.texImage3D(n.TEXTURE_2D_ARRAY,se,R,Z.width,Z.height,K.depth,0,ue,Se,Z.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{ce&&_e&&t.texStorage2D(n.TEXTURE_2D,ke,R,ie[0].width,ie[0].height);for(let se=0,Ze=ie.length;se<Ze;se++)Z=ie[se],y.format!==ci?ue!==null?ce?ye&&t.compressedTexSubImage2D(n.TEXTURE_2D,se,0,0,Z.width,Z.height,ue,Z.data):t.compressedTexImage2D(n.TEXTURE_2D,se,R,Z.width,Z.height,0,Z.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?ye&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,Z.width,Z.height,ue,Se,Z.data):t.texImage2D(n.TEXTURE_2D,se,R,Z.width,Z.height,0,ue,Se,Z.data)}else if(y.isDataArrayTexture)if(ce){if(_e&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ke,R,K.width,K.height,K.depth),ye)if(y.layerUpdates.size>0){let se=Nh(K.width,K.height,y.format,y.type);for(let Ze of y.layerUpdates){let Ie=K.data.subarray(Ze*se/K.data.BYTES_PER_ELEMENT,(Ze+1)*se/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ze,K.width,K.height,1,ue,Se,Ie)}y.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ue,Se,K.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,R,K.width,K.height,K.depth,0,ue,Se,K.data);else if(y.isData3DTexture)ce?(_e&&t.texStorage3D(n.TEXTURE_3D,ke,R,K.width,K.height,K.depth),ye&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ue,Se,K.data)):t.texImage3D(n.TEXTURE_3D,0,R,K.width,K.height,K.depth,0,ue,Se,K.data);else if(y.isFramebufferTexture){if(_e)if(ce)t.texStorage2D(n.TEXTURE_2D,ke,R,K.width,K.height);else{let se=K.width,Ze=K.height;for(let Ie=0;Ie<ke;Ie++)t.texImage2D(n.TEXTURE_2D,Ie,R,se,Ze,0,ue,Se,null),se>>=1,Ze>>=1}}else if(y.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let se=n.canvas;if(se.getAttribute("content")!=="drawable"&&se.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==se){se.appendChild(K),h.add(y),se.onpaint=Je=>{let Bt=Je.changedElements;for(let Kn of h)Bt.includes(Kn.image)&&(Kn.needsUpdate=!0)},se.requestPaint();return}let Ze;try{Ze=se.getElementImageDefaultSize(K)}catch(Je){if(Je.name!=="InvalidStateError")throw Je;se.requestPaint();return}let Ie=Math.ceil(Ze.width),Me=Math.ceil(Ze.height);if(Ie===0||Me===0)return;(_e||w.__width!==Ie||w.__height!==Me)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ie,Me,0,n.RGBA,n.UNSIGNED_BYTE,null),w.__width=Ie,w.__height=Me),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,K,{width:Ie,height:Me}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ie.length>0){if(ce&&_e){let se=We(ie[0]);t.texStorage2D(n.TEXTURE_2D,ke,R,se.width,se.height)}for(let se=0,Ze=ie.length;se<Ze;se++)Z=ie[se],ce?ye&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,ue,Se,Z):t.texImage2D(n.TEXTURE_2D,se,R,ue,Se,Z);y.generateMipmaps=!1}else if(ce){if(_e){let se=We(K);t.texStorage2D(n.TEXTURE_2D,ke,R,se.width,se.height)}ye&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ue,Se,K)}else t.texImage2D(n.TEXTURE_2D,0,R,ue,Se,K);E(y)&&y.mipmapsAutoUpdate===!0&&T(ne),pe.__version=le.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function Fn(w,y,G){if(y.image.length!==6)return;let ne=At(w,y),Q=y.source;t.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+G);let le=i.get(Q);if(Q.version!==le.__version||ne===!0){t.activeTexture(n.TEXTURE0+G);let pe=ot.getPrimaries(ot.workingColorSpace),J=y.colorSpace===ji?null:ot.getPrimaries(y.colorSpace),K=y.colorSpace===ji||pe===J?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let ue=y.isCompressedTexture||y.image[0].isCompressedTexture,Se=y.image[0]&&y.image[0].isDataTexture,R=[];for(let Me=0;Me<6;Me++)!ue&&!Se?R[Me]=v(y.image[Me],!0,s.maxCubemapSize):R[Me]=Se?y.image[Me].image:y.image[Me],R[Me]=ze(y,R[Me]);let Z=R[0],ie=r.convert(y.format,y.colorSpace),ce=r.convert(y.type),_e=b(y.internalFormat,ie,ce,y.normalized,y.colorSpace),ye=y.isVideoTexture!==!0,ke=le.__version===void 0||ne===!0,se=Q.dataReady,Ze=S(y,Z);xt(n.TEXTURE_CUBE_MAP,y);let Ie;if(y.isDepthTexture){if(_e=x(y.format===Si,y.type),ke)if(ye)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,_e,Z.width,Z.height);else for(let Me=0;Me<6;Me++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,_e,Z.width,Z.height,0,ie,ce,null)}else if(ue){ye&&ke&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ze,_e,Z.width,Z.height);for(let Me=0;Me<6;Me++){Ie=R[Me].mipmaps;for(let Je=0;Je<Ie.length;Je++){let Bt=Ie[Je];y.format!==ci?ie!==null?ye?se&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Je,0,0,Bt.width,Bt.height,ie,Bt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Je,_e,Bt.width,Bt.height,0,Bt.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ye?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Je,0,0,Bt.width,Bt.height,ie,ce,Bt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Je,_e,Bt.width,Bt.height,0,ie,ce,Bt.data)}}}else{if(Ie=y.mipmaps,ye&&ke){Ie.length>0&&Ze++;let Me=We(R[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ze,_e,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(Se){ye?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,R[Me].width,R[Me].height,ie,ce,R[Me].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,_e,R[Me].width,R[Me].height,0,ie,ce,R[Me].data);for(let Je=0;Je<Ie.length;Je++){let Kn=Ie[Je].image[Me].image;ye?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Je+1,0,0,Kn.width,Kn.height,ie,ce,Kn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Je+1,_e,Kn.width,Kn.height,0,ie,ce,Kn.data)}}else{ye?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,ie,ce,R[Me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,_e,ie,ce,R[Me]);for(let Je=0;Je<Ie.length;Je++){let Bt=Ie[Je];ye?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Je+1,0,0,ie,ce,Bt.image[Me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Je+1,_e,ie,ce,Bt.image[Me])}}}E(y)&&y.mipmapsAutoUpdate===!0&&T(n.TEXTURE_CUBE_MAP),le.__version=Q.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function wt(w,y,G,ne,Q,le){let pe=r.convert(G.format,G.colorSpace),J=r.convert(G.type),K=b(G.internalFormat,pe,J,G.normalized,G.colorSpace),ue=i.get(y),Se=i.get(G);if(Se.__renderTarget=y,!ue.__hasExternalTextures){let R=Math.max(1,y.width>>le),Z=Math.max(1,y.height>>le);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?t.texImage3D(Q,le,K,R,Z,y.depth,0,pe,J,null):t.texImage2D(Q,le,K,R,Z,0,pe,J,null)}t.bindFramebuffer(n.FRAMEBUFFER,w),de(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ne,Q,Se.__webglTexture,0,Rt(y)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ne,Q,Se.__webglTexture,le),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Jn(w,y,G){if(n.bindRenderbuffer(n.RENDERBUFFER,w),y.depthBuffer){let ne=y.depthTexture,Q=ne&&ne.isDepthTexture?ne.type:null,le=x(y.stencilBuffer,Q),pe=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;de(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Rt(y),le,y.width,y.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,Rt(y),le,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,le,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,pe,n.RENDERBUFFER,w)}else{let ne=y.textures;for(let Q=0;Q<ne.length;Q++){let le=ne[Q],pe=r.convert(le.format,le.colorSpace),J=r.convert(le.type),K=b(le.internalFormat,pe,J,le.normalized,le.colorSpace);de(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Rt(y),K,y.width,y.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,Rt(y),K,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,K,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function tn(w,y,G){let ne=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,w),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=i.get(y.depthTexture);Q.__renderTarget=y;let le=ne?y.depthTexture.image[0]:y.depthTexture.image;(!Q.__webglTexture||le.width!==y.width||le.height!==y.height)&&(le.width=y.width,le.height=y.height,y.depthTexture.needsUpdate=!0),ne?he(y.depthTexture,0):oe(y.depthTexture,0);let pe=Q.__webglTexture,J=Rt(y),K=ne?n.TEXTURE_CUBE_MAP_POSITIVE_X+G:n.TEXTURE_2D,ue=y.depthTexture.format===Si?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(y.depthTexture.format===xi)de(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,K,pe,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,ue,K,pe,0);else if(y.depthTexture.format===Si)de(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,K,pe,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,ue,K,pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function An(w){let y=i.get(w),G=w.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==w.depthTexture){let ne=w.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),ne){let Q=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,ne.removeEventListener("dispose",Q)};ne.addEventListener("dispose",Q),y.__depthDisposeCallback=Q}y.__boundDepthTexture=ne}if(w.depthTexture&&!y.__autoAllocateDepthBuffer)if(G)for(let ne=0;ne<6;ne++)tn(y.__webglFramebuffer[ne],w,ne);else w.texture.mipmaps.length>0?tn(y.__webglFramebuffer[0],w,0):tn(y.__webglFramebuffer,w,0);else if(G){y.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[ne]),y.__webglDepthbuffer[ne]===void 0)y.__webglDepthbuffer[ne]=n.createRenderbuffer(),Jn(y.__webglDepthbuffer[ne],w,!1);else{let Q=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=y.__webglDepthbuffer[ne];n.bindRenderbuffer(n.RENDERBUFFER,le),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,le)}}else if(w.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),Jn(y.__webglDepthbuffer,w,!1);else{let Q=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,le),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,le)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function On(w,y,G){let ne=i.get(w);y!==void 0&&wt(ne.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&An(w)}function Bn(w){let y=w.texture,G=i.get(w),ne=i.get(y);w.addEventListener("dispose",V),P(w);let Q=w.textures,le=w.isWebGLCubeRenderTarget===!0,pe=Q.length>1;if(pe||(ne.__webglTexture===void 0&&(ne.__webglTexture=n.createTexture()),ne.__version=y.version,a.memory.textures++),le){G.__webglFramebuffer=[];for(let J=0;J<6;J++)if(y.mipmaps.length>0){G.__webglFramebuffer[J]=[];for(let K=0;K<y.mipmaps.length;K++)G.__webglFramebuffer[J][K]=n.createFramebuffer()}else G.__webglFramebuffer[J]=n.createFramebuffer()}else{if(y.mipmaps.length>0){G.__webglFramebuffer=[];for(let J=0;J<y.mipmaps.length;J++)G.__webglFramebuffer[J]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(pe)for(let J=0,K=Q.length;J<K;J++){let ue=i.get(Q[J]);ue.__webglTexture===void 0&&(ue.__webglTexture=n.createTexture(),a.memory.textures++)}if(w.samples>0&&de(w)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let J=0;J<Q.length;J++){let K=Q[J];G.__webglColorRenderbuffer[J]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[J]);let ue=r.convert(K.format,K.colorSpace),Se=r.convert(K.type),R=b(K.internalFormat,ue,Se,K.normalized,K.colorSpace,w.isXRRenderTarget===!0),Z=Rt(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,Z,R,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+J,n.RENDERBUFFER,G.__webglColorRenderbuffer[J])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),Jn(G.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(le){t.bindTexture(n.TEXTURE_CUBE_MAP,ne.__webglTexture),xt(n.TEXTURE_CUBE_MAP,y);for(let J=0;J<6;J++)if(y.mipmaps.length>0)for(let K=0;K<y.mipmaps.length;K++)wt(G.__webglFramebuffer[J][K],w,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,K);else wt(G.__webglFramebuffer[J],w,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);E(y)?T(n.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(pe){for(let J=0,K=Q.length;J<K;J++){let ue=Q[J],Se=i.get(ue),R=n.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(R=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(R,Se.__webglTexture),xt(R,ue),wt(G.__webglFramebuffer,w,ue,n.COLOR_ATTACHMENT0+J,R,0),E(ue)&&T(R)}t.unbindTexture()}else{let J=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(J=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(J,ne.__webglTexture),xt(J,y),y.mipmaps.length>0)for(let K=0;K<y.mipmaps.length;K++)wt(G.__webglFramebuffer[K],w,y,n.COLOR_ATTACHMENT0,J,K);else wt(G.__webglFramebuffer,w,y,n.COLOR_ATTACHMENT0,J,0);E(y)?T(J):y.mipmaps.length>0&&n.texParameteri(J,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}w.depthBuffer&&An(w)}function O(w){let y=w.textures;for(let G=0,ne=y.length;G<ne;G++){let Q=y[G];if(E(Q)&&Q.mipmapsAutoUpdate===!0){let le=A(w),pe=i.get(Q).__webglTexture;t.bindTexture(le,pe),T(le),t.unbindTexture()}}}let zn=[];function Ct(w){if(w.samples>0){if(de(w)===!1){let y=w.textures,G=w.width,ne=w.height,Q=n.COLOR_BUFFER_BIT,le=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=i.get(w),J=y.length>1;if(J)for(let ue=0;ue<y.length;ue++)t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let ue=0;ue<y.length;ue++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),J){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,pe.__webglColorRenderbuffer[ue]);let Se=i.get(y[ue]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Se,0)}n.blitFramebuffer(0,0,G,ne,0,0,G,ne,Q,n.NEAREST),c===!0&&(zn.length=0,zn.push(n.COLOR_ATTACHMENT0+ue),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&zn.push(le),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,zn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),J)for(let ue=0;ue<y.length;ue++){t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,pe.__webglColorRenderbuffer[ue]);let Se=i.get(y[ue]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,Se,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&c){let y=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function Rt(w){return Math.min(s.maxSamples,w.samples)}function de(w){let y=i.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function qt(w){let y=a.render.frame;u.get(w)!==y&&(u.set(w,y),w.update())}function ze(w,y){let G=w.colorSpace,ne=w.format,Q=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||G!==Ma&&G!==ji&&(ot.getTransfer(G)===mt?(ne!==ci||Q!==Mn)&&Ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Oe("WebGLTextures: Unsupported texture color space:",G)),y}function We(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(l.width=w.naturalWidth||w.width,l.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(l.width=w.displayWidth,l.height=w.displayHeight):(l.width=w.width,l.height=w.height),l}this.allocateTextureUnit=Ce,this.resetTextureUnits=X,this.getTextureUnits=re,this.setTextureUnits=te,this.setTexture2D=oe,this.setTexture2DArray=xe,this.setTexture3D=Re,this.setTextureCube=he,this.rebindTextures=On,this.setupRenderTarget=Bn,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Ct,this.setupDepthRenderbuffer=An,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=de,this.dispose=U}function N1(n,e){function t(i,s=ji){let r,a=ot.getTransfer(s);if(i===Mn)return n.UNSIGNED_BYTE;if(i===jc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Zc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===bh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Sh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===yh)return n.BYTE;if(i===Mh)return n.SHORT;if(i===kr)return n.UNSIGNED_SHORT;if(i===Yc)return n.INT;if(i===ai)return n.UNSIGNED_INT;if(i===xn)return n.FLOAT;if(i===oi)return n.HALF_FLOAT;if(i===Th)return n.ALPHA;if(i===Eh)return n.RGB;if(i===ci)return n.RGBA;if(i===xi)return n.DEPTH_COMPONENT;if(i===Si)return n.DEPTH_STENCIL;if(i===Vr)return n.RED;if(i===Jc)return n.RED_INTEGER;if(i===ms)return n.RG;if(i===Kc)return n.RG_INTEGER;if(i===Qc)return n.RGBA_INTEGER;if(i===qa||i===Xa||i===$a||i===Ya)if(a===mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===qa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===$a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===qa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Xa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===$a)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ya)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===el||i===tl||i===nl||i===il)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===el)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===tl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===nl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===il)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===sl||i===rl||i===al||i===ol||i===cl||i===ja||i===ll)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===sl||i===rl)return a===mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===al)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ol)return r.COMPRESSED_R11_EAC;if(i===cl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ja)return r.COMPRESSED_RG11_EAC;if(i===ll)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ul||i===hl||i===fl||i===dl||i===pl||i===ml||i===gl||i===_l||i===xl||i===vl||i===yl||i===Ml||i===bl||i===Sl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ul)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===hl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===fl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===dl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===pl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ml)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===gl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===_l)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===xl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===vl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===yl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ml)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===bl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Sl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Tl||i===El||i===Al)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Tl)return a===mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===El)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Al)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===wl||i===Cl||i===Za||i===Rl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===wl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Cl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Za)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Rl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Gs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var U1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,F1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,jh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new La(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new In({vertexShader:U1,fragmentShader:F1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new dt(new Wi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zh=class extends vi{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,g=null,_=typeof XRWebGLBinding<"u",m=new jh,p={},v=t.getContextAttributes(),E=null,T=null,A=[],b=[],x=new Ne,S=null,P=null,C=new kt;C.viewport=new yt;let z=new kt;z.viewport=new yt;let V=[C,z],F=new Wc,W=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let oe=A[j];return oe===void 0&&(oe=new Cr,A[j]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(j){let oe=A[j];return oe===void 0&&(oe=new Cr,A[j]=oe),oe.getGripSpace()},this.getHand=function(j){let oe=A[j];return oe===void 0&&(oe=new Cr,A[j]=oe),oe.getHandSpace()};function B(j){let oe=b.indexOf(j.inputSource);if(oe===-1)return;let xe=A[oe];xe!==void 0&&(xe.update(j.inputSource,j.frame,l||a),xe.dispatchEvent({type:j.type,data:j.inputSource}))}function D(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",$);for(let j=0;j<A.length;j++){let oe=b[j];oe!==null&&(b[j]=null,A[j].disconnect(oe))}W=null,U=null,m.reset();for(let j in p)delete p[j];if(e.setRenderTarget(E),d=null,f=null,h=null,s=null,T=null,Ce.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(x.width,x.height,!1),P!==null){let j=P.camera;j.fov=P.fov,j.zoom=P.zoom,j.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&Ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,i.isPresenting===!0&&Ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",D),s.addEventListener("inputsourceschange",$),v.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,Re=null,he=null;v.depth&&(he=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=v.stencil?Si:xi,Re=v.stencil?Gs:ai);let Fe={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Fe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),T=new Rn(f.textureWidth,f.textureHeight,{format:ci,type:Mn,depthTexture:new Hi(f.textureWidth,f.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let xe={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,xe),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),T=new Rn(d.framebufferWidth,d.framebufferHeight,{format:ci,type:Mn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Ce.setContext(s),Ce.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function $(j){for(let oe=0;oe<j.removed.length;oe++){let xe=j.removed[oe],Re=b.indexOf(xe);Re>=0&&(b[Re]=null,A[Re].disconnect(xe))}for(let oe=0;oe<j.added.length;oe++){let xe=j.added[oe],Re=b.indexOf(xe);if(Re===-1){for(let Fe=0;Fe<A.length;Fe++)if(Fe>=b.length){b.push(xe),Re=Fe;break}else if(b[Fe]===null){b[Fe]=xe,Re=Fe;break}if(Re===-1)break}let he=A[Re];he&&he.connect(xe)}}function k(j,oe){oe===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(oe.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let oe=j.near,xe=j.far;m.texture!==null&&(m.depthNear>0&&(oe=m.depthNear),m.depthFar>0&&(xe=m.depthFar)),F.near=z.near=C.near=oe,F.far=z.far=C.far=xe,(W!==F.near||U!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),W=F.near,U=F.far),F.layers.mask=j.layers.mask|6,C.layers.mask=F.layers.mask&-5,z.layers.mask=F.layers.mask&-3;let Re=j.parent,he=F.cameras;k(F,Re);for(let Fe=0;Fe<he.length;Fe++)k(he[Fe],Re);F.projectionMatrix.copy(C.projectionMatrix),F.projectionMatrixInverse.copy(C.projectionMatrixInverse),P===null&&j.isPerspectiveCamera&&(P={camera:j,fov:j.fov,zoom:j.zoom}),X(j,F,Re)};function X(j,oe,xe){xe===null?j.matrix.copy(oe.matrixWorld):(j.matrix.copy(xe.matrixWorld),j.matrix.invert(),j.matrix.multiply(oe.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(oe.projectionMatrix),j.projectionMatrixInverse.copy(oe.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Tc*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(j){c=j,f!==null&&(f.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(j){return p[j]};let re=null;function te(j,oe){if(u=oe.getViewerPose(l||a),g=oe,u!==null){let xe=u.views;d!==null&&(e.setRenderTargetFramebuffer(T,d.framebuffer),e.setRenderTarget(T));let Re=!1;xe.length!==F.cameras.length&&(F.cameras.length=0,Re=!0);for(let Be=0;Be<xe.length;Be++){let xt=xe[Be],At=null;if(d!==null)At=d.getViewport(xt);else{let en=h.getViewSubImage(f,xt);At=en.viewport,Be===0&&(e.setRenderTargetTextures(T,en.colorTexture,en.depthStencilTexture),e.setRenderTarget(T))}let rt=V[Be];rt===void 0&&(rt=new kt,rt.layers.enable(Be),rt.viewport=new yt,V[Be]=rt),rt.matrix.fromArray(xt.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(xt.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(At.x,At.y,At.width,At.height),Be===0&&(F.matrix.copy(rt.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Re===!0&&F.cameras.push(rt)}let he=s.enabledFeatures;if(he&&he.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=i.getBinding();let Be=h.getDepthInformation(xe[0]);Be&&Be.isValid&&Be.texture&&m.init(Be,s.renderState)}if(he&&he.includes("camera-access")&&_){e.state.unbindTexture(),h=i.getBinding();for(let Be=0;Be<xe.length;Be++){let xt=xe[Be].camera;if(xt){let At=p[xt];At||(At=new La,p[xt]=At);let rt=h.getCameraImage(xt);At.sourceTexture=rt}}}}for(let xe=0;xe<A.length;xe++){let Re=b[xe],he=A[xe];Re!==null&&he!==void 0&&he.update(Re,oe,l||a)}re&&re(j,oe),oe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:oe}),g=null}let Ce=new mm;Ce.setAnimationLoop(te),this.setAnimationLoop=function(j){re=j},this.dispose=function(){}}},O1=new gt,Em=new He;Em.set(-1,0,0,0,1,0,0,0,1);function B1(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Ih(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,E,T){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,T)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,v,E):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===$t&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===$t&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=e.get(p),E=v.envMap,T=v.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(O1.makeRotationFromEuler(T)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Em),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,v,E){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=E*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,v){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===$t&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function z1(n,e,t,i){let s={},r={};function a(v,E){let T=E.program;i.uniformBlockBinding(v,T,s[v.id])}function o(v,E){let T=s[v.id];T===void 0&&(g(v),T=c(v),s[v.id]=T,v.addEventListener("dispose",m));let A=E.program;i.updateUBOMapping(v,A);let b=e.render.frame;r[v.id]!==b&&(l(v),r[v.id]=b)}function c(v){let E=n.createBuffer(),T=v.__size,A=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,T,A),n.bindBuffer(n.UNIFORM_BUFFER,null),E}function l(v){let E=s[v.id],T=v.uniforms,A=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let b=0,x=T.length;b<x;b++){let S=T[b];if(Array.isArray(S))for(let P=0,C=S.length;P<C;P++)u(S[P],b,P,A);else u(S,b,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(v,E,T,A){if(f(v,E,T,A)===!0){let b=v.__offset,x=v.value;if(Array.isArray(x)){let S=0;for(let P=0;P<x.length;P++){let C=x[P],z=_(C,!0);h(C,v.__data,S),S+=z.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,v.__data)}}function h(v,E,T){typeof v=="number"||typeof v=="boolean"?E[T]=v:v.isMatrix3?(E[T]=v.elements[0],E[T+1]=v.elements[1],E[T+2]=v.elements[2],E[T+3]=0,E[T+4]=v.elements[3],E[T+5]=v.elements[4],E[T+6]=v.elements[5],E[T+7]=0,E[T+8]=v.elements[6],E[T+9]=v.elements[7],E[T+10]=v.elements[8],E[T+11]=0):ArrayBuffer.isView(v)?E.set(v.subarray(0,E.length-T),T):v.toArray(E,T)}function f(v,E,T,A){let b=v.value,x=E+"_"+T;if(Array.isArray(b)){A[x]===void 0&&(A[x]=[]);let S=A[x],P=!1;for(let C=0;C<b.length;C++)d(b[C],S,C)===!0&&(P=!0);return P}return d(b,A,x)}function d(v,E,T){if(E[T]===void 0)return typeof v=="number"||typeof v=="boolean"?E[T]=v:ArrayBuffer.isView(v)?E[T]=v.slice():E[T]=v.clone(),!0;{let A=E[T];if(typeof v=="number"||typeof v=="boolean"){if(A!==v)return E[T]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(A.equals(v)===!1)return A.copy(v),!0}}return!1}function g(v){let E=v.uniforms,T=0,A=16;for(let x=0,S=E.length;x<S;x++){let P=Array.isArray(E[x])?E[x]:[E[x]];for(let C=0,z=P.length;C<z;C++){let V=P[C],F=Array.isArray(V.value)?V.value:[V.value],W=Array.isArray(E[x])||Array.isArray(V.value),U=T;for(let D=0,$=F.length;D<$;D++){let k=F[D],X=_(k,W),re=T%A,te=re%X.boundary,Ce=re+te;T+=te,Ce!==0&&A-Ce<X.storage&&(T+=A-Ce),D===0&&(U=T),T+=X.storage}let B=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new B((T-U)/Float32Array.BYTES_PER_ELEMENT),V.__offset=U}}let b=T%A;return b>0&&(T+=A-b),v.__size=T,v.__cache={},this}function _(v,E){let T={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(T.boundary=4,T.storage=4):v.isVector2?(T.boundary=8,T.storage=8):v.isVector3||v.isColor?(T.boundary=16,T.storage=12):v.isVector4?(T.boundary=16,T.storage=16):v.isMatrix3?(T.boundary=16,T.storage=48):v.isMatrix4?(T.boundary=16,T.storage=64):v.isTexture?Ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(T.boundary=16,T.storage=v.byteLength):Ge("WebGLRenderer: Unsupported uniform value type.",v),E===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function m(v){let E=v.target;E.removeEventListener("dispose",m),n.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function p(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:p}}var k1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ti=null;function V1(){return Ti===null&&(Ti=new Fs(k1,16,16,ms,oi),Ti.name="DFG_LUT",Ti.minFilter=gn,Ti.magFilter=gn,Ti.wrapS=gi,Ti.wrapT=gi,Ti.generateMipmaps=!1,Ti.needsUpdate=!0),Ti}var qs=class{constructor(e={}){let{canvas:t=Bp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Mn}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let _=d,m=new Set([Qc,Kc,Jc]),p=new Set([Mn,ai,kr,Gs,jc,Zc]),v=new Uint32Array(4),E=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,b=null,x=[],S=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,z=!1,V=null,F=null,W=null,U=null;this._outputColorSpace=mn;let B=0,D=0,$=null,k=-1,X=null,re=new yt,te=new yt,Ce=null,j=new Ue(0),oe=0,xe=t.width,Re=t.height,he=1,Fe=null,Ot=null,Be=new yt(0,0,xe,Re),xt=new yt(0,0,xe,Re),At=!1,rt=new as,en=new Rc,Lt=!1,Fn=!1,wt=new gt,Jn=new L,tn=new yt,An={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},On=!1;function Bn(){return $===null?he:1}let O=i;function zn(M,I){return t.getContext(M,I)}let Ct,Rt,de,qt,ze,We,w,y,G,ne,Q,le,pe,J,K,ue,Se,R,Z,ie,ce,_e,ye;try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ze,!1),t.addEventListener("webglcontextrestored",Ie,!1),t.addEventListener("webglcontextcreationerror",Me,!1),O===null){let I="webgl2";if(O=zn(I,M),O===null)throw zn(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ke()}catch(M){throw t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),Oe("WebGLRenderer: "+M.message),M}function ke(){Ct=new Kv(O),Ct.init(),ce=new N1(O,Ct),Rt=new Vv(O,Ct,e,ce),de=new L1(O,Ct),Rt.reversedDepthBuffer&&f&&de.buffers.depth.setReversed(!0),F=O.createFramebuffer(),W=O.createFramebuffer(),U=O.createFramebuffer(),qt=new ty(O),ze=new x1,We=new D1(O,Ct,de,ze,Rt,ce,qt),w=new Jv(C),y=new e_(O),_e=new zv(O,y),G=new Qv(O,y,qt,_e),ne=new iy(O,G,y,_e,qt),R=new ny(O,Rt,We),K=new Gv(ze),Q=new _1(C,w,Ct,Rt,_e,K),le=new B1(C,ze),pe=new y1,J=new A1(Ct),Se=new Bv(C,w,de,ne,g,c),ue=new I1(C,ne,Rt),ye=new z1(O,qt,Rt,de),Z=new kv(O,Ct,qt),ie=new ey(O,Ct,qt),qt.programs=Q.programs,C.capabilities=Rt,C.extensions=Ct,C.properties=ze,C.renderLists=pe,C.shadowMap=ue,C.state=de,C.info=qt}_!==Mn&&(P=new ry(_,t.width,t.height,o,s,r));let se=new Zh(C,O);this.xr=se,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let M=Ct.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=Ct.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(M){M===void 0||M===he||(he=M,this.setSize(xe,Re,!1))},this.getSize=function(M){return M.set(xe,Re)},this.setSize=function(M,I,Y=!0){if(se.isPresenting){Ge("WebGLRenderer: Can't change size while VR device is presenting.");return}xe=M,Re=I,t.width=Math.floor(M*he),t.height=Math.floor(I*he),Y===!0&&(t.style.width=M+"px",t.style.height=I+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,M,I)},this.getDrawingBufferSize=function(M){return M.set(xe*he,Re*he).floor()},this.setDrawingBufferSize=function(M,I,Y){xe=M,Re=I,he=Y,t.width=Math.floor(M*Y),t.height=Math.floor(I*Y),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,M,I)},this.setEffects=function(M){if(_===Mn){Oe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let I=0;I<M.length;I++)if(M[I].isOutputPass===!0){Ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(re)},this.getViewport=function(M){return M.copy(Be)},this.setViewport=function(M,I,Y,H){M.isVector4?Be.set(M.x,M.y,M.z,M.w):Be.set(M,I,Y,H),de.viewport(re.copy(Be).multiplyScalar(Bn()).round())},this.getScissor=function(M){return M.copy(xt)},this.setScissor=function(M,I,Y,H){M.isVector4?xt.set(M.x,M.y,M.z,M.w):xt.set(M,I,Y,H),de.scissor(te.copy(xt).multiplyScalar(Bn()).round())},this.getScissorTest=function(){return At},this.setScissorTest=function(M){de.setScissorTest(At=M)},this.setOpaqueSort=function(M){Fe=M},this.setTransparentSort=function(M){Ot=M},this.getClearColor=function(M){return M.copy(Se.getClearColor())},this.setClearColor=function(){Se.setClearColor(...arguments)},this.getClearAlpha=function(){return Se.getClearAlpha()},this.setClearAlpha=function(){Se.setClearAlpha(...arguments)},this.clear=function(M=!0,I=!0,Y=!0){let H=0;if(M){let q=!1;if($!==null){let me=$.texture.format;q=m.has(me)}if(q){let me=$.texture.type,Te=p.has(me),ge=Se.getClearColor(),be=Se.getClearAlpha(),De=ge.r,Ve=ge.g,at=ge.b;Te?(v[0]=De,v[1]=Ve,v[2]=at,v[3]=be,O.clearBufferuiv(O.COLOR,0,v)):(E[0]=De,E[1]=Ve,E[2]=at,E[3]=be,O.clearBufferiv(O.COLOR,0,E))}else H|=O.COLOR_BUFFER_BIT}I&&(H|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(H|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&O.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),V=M},this.dispose=function(){t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),P!==null&&P.dispose(),Se.dispose(),pe.dispose(),J.dispose(),We.dispose(),ze.dispose(),w.dispose(),ne.dispose(),G.dispose(),_e.dispose(),ye.dispose(),Q.dispose(),se.dispose(),se.removeEventListener("sessionstart",xd),se.removeEventListener("sessionend",vd),Cs.stop()};function Ze(M){M.preventDefault(),Ta("WebGLRenderer: Context Lost."),z=!0}function Ie(){Ta("WebGLRenderer: Context Restored."),z=!1;let M=qt.autoReset,I=ue.enabled,Y=ue.autoUpdate,H=ue.needsUpdate,q=ue.type;ke(),qt.autoReset=M,ue.enabled=I,ue.autoUpdate=Y,ue.needsUpdate=H,ue.type=q}function Me(M){Oe("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Je(M){let I=M.target;I.removeEventListener("dispose",Je),Bt(I)}function Bt(M){Kn(M),ze.remove(M)}function Kn(M){let I=ze.get(M).programs;I!==void 0&&(I.forEach(function(Y){Q.releaseProgram(Y)}),(M.isShaderMaterial||M.isNodeMaterial)&&Q.releaseShaderCache(M))}this.renderBufferDirect=function(M,I,Y,H,q,me){I===null&&(I=An);let Te=q.isMesh&&q.matrixWorld.determinantAffine()<0,ge=tg(M,I,Y,H,q);de.setMaterial(H,Te);let be=Y.index,De=1;if(H.wireframe===!0){if(be=G.getWireframeAttribute(Y),be===void 0)return;De=2}let Ve=Y.drawRange,at=Y.attributes.position,Pe=Ve.start*De,et=(Ve.start+Ve.count)*De;me!==null&&(Pe=Math.max(Pe,me.start*De),et=Math.min(et,(me.start+me.count)*De)),be!==null?(Pe=Math.max(Pe,0),et=Math.min(et,be.count)):at!=null&&(Pe=Math.max(Pe,0),et=Math.min(et,at.count));let Dt=et-Pe;if(Dt<0||Dt===1/0)return;_e.setup(q,H,ge,Y,be);let Mt,vt=Z;if(be!==null&&(Mt=y.get(be),vt=ie,vt.setIndex(Mt)),q.isMesh)H.wireframe===!0?(de.setLineWidth(H.wireframeLinewidth*Bn()),vt.setMode(O.LINES)):vt.setMode(O.TRIANGLES);else if(q.isLine){let an=H.linewidth;an===void 0&&(an=1),de.setLineWidth(an*Bn()),q.isLineSegments?vt.setMode(O.LINES):q.isLineLoop?vt.setMode(O.LINE_LOOP):vt.setMode(O.LINE_STRIP)}else q.isPoints?vt.setMode(O.POINTS):q.isSprite&&vt.setMode(O.TRIANGLES);if(q.isBatchedMesh)if(Ct.get("WEBGL_multi_draw"))vt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let an=q._multiDrawStarts,Ee=q._multiDrawCounts,dn=q._multiDrawCount,ft=be?y.get(be).bytesPerElement:1,Rs=ze.get(H).currentProgram.getUniforms();for(let on=0;on<dn;on++)Rs.setValue(O,"_gl_DrawID",on),vt.render(an[on]/ft,Ee[on])}else if(q.isInstancedMesh)vt.renderInstances(Pe,Dt,q.count);else if(Y.isInstancedBufferGeometry){let an=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ee=Math.min(Y.instanceCount,an);vt.renderInstances(Pe,Dt,Ee)}else vt.render(Pe,Dt)};function _d(M,I,Y,H){V!==null&&M.isNodeMaterial&&V.setObject(H,M),Lt===!0&&K.setState(M,Y,!1),M.transparent===!0&&M.side===Dn&&M.forceSinglePass===!1?(M.side=$t,M.needsUpdate=!0,ua(M,I,H),M.side=ds,M.needsUpdate=!0,ua(M,I,H),M.side=Dn):ua(M,I,H)}this.compile=function(M,I,Y=null){Y===null&&(Y=M),V!==null&&V.renderStart(M,I,Y),b=J.get(Y),b.init(I),S.push(b),Y.traverseVisible(function(q){q.isLight&&q.layers.test(I.layers)&&(b.pushLight(q),q.castShadow&&b.pushShadow(q))}),M!==Y&&M.traverseVisible(function(q){q.isLight&&q.layers.test(I.layers)&&(b.pushLight(q),q.castShadow&&b.pushShadow(q))}),b.setupLights(),V!==null&&V.updateLights(b.state.lightsArray),Fn=this.localClippingEnabled,Lt=K.init(this.clippingPlanes,Fn),Lt===!0&&K.setGlobalState(this.clippingPlanes,I),V!==null&&ue.render(b.state.shadowsArray,Y,I);let H=new Set;return M.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let me=q.material;if(me)if(Array.isArray(me))for(let Te=0;Te<me.length;Te++){let ge=me[Te];_d(ge,Y,I,q),H.add(ge)}else _d(me,Y,I,q),H.add(me)}),b=S.pop(),V!==null&&V.renderEnd(),H},this.compileAsync=function(M,I,Y=null){let H=this.compile(M,I,Y);return new Promise(q=>{function me(){if(H.forEach(function(Te){let be=ze.get(Te).currentProgram;(be===void 0||be.isReady())&&H.delete(Te)}),H.size===0){q(M);return}setTimeout(me,10)}Ct.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let Tu=null;function Q0(M){Tu&&Tu(M)}function xd(){Cs.stop()}function vd(){Cs.start()}let Cs=new mm;Cs.setAnimationLoop(Q0),typeof self<"u"&&Cs.setContext(self),this.setAnimationLoop=function(M){Tu=M,se.setAnimationLoop(M),M===null?Cs.stop():Cs.start()},se.addEventListener("sessionstart",xd),se.addEventListener("sessionend",vd),this.render=function(M,I){if(I!==void 0&&I.isCamera!==!0){Oe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;V!==null&&V.renderStart(M,I);let Y=se.enabled===!0&&se.isPresenting===!0,H=P!==null&&($===null||Y)&&P.begin(C,$);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(I),I=se.getCamera()),M.isScene===!0&&M.onBeforeRender(C,M,I,$),b=J.get(M,S.length),b.init(I),b.state.textureUnits=We.getTextureUnits(),S.push(b),wt.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?en.setFromArrayCamera(I):rt.setFromProjectionMatrix(wt,Vn,I.reversedDepth),Fn=this.localClippingEnabled,Lt=K.init(this.clippingPlanes,Fn),A=pe.get(M,x.length),A.init(),x.push(A),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){let Te=C.xr.getDepthSensingMesh();Te!==null&&Eu(Te,I,-1/0,C.sortObjects)}Eu(M,I,0,C.sortObjects),A.finish(),V!==null&&V.updateLights(b.state.lightsArray),C.sortObjects===!0&&A.sort(Fe,Ot),On=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,On&&Se.addToRenderList(A,M),this.info.autoReset===!0&&this.info.reset(),Lt===!0&&K.beginShadows();let q=b.state.shadowsArray;if(ue.render(q,M,I),Lt===!0&&K.endShadows(),(H&&P.hasRenderPass())===!1){let Te=A.opaque,ge=A.transmissive;if(b.setupLights(),I.isArrayCamera){let be=I.cameras;if(ge.length>0)for(let De=0,Ve=be.length;De<Ve;De++){let at=be[De];Md(Te,ge,M,at)}On&&Se.render(M);for(let De=0,Ve=be.length;De<Ve;De++){let at=be[De];yd(A,M,at,at.viewport)}}else ge.length>0&&Md(Te,ge,M,I),On&&Se.render(M),yd(A,M,I)}$!==null&&D===0&&(We.updateMultisampleRenderTarget($),We.updateRenderTargetMipmap($)),H&&P.end(C),M.isScene===!0&&M.onAfterRender(C,M,I),_e.resetDefaultState(),k=-1,X=null,S.pop(),S.length>0?(b=S[S.length-1],We.setTextureUnits(b.state.textureUnits),Lt===!0&&K.setGlobalState(C.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,V!==null&&V.renderEnd()};function Eu(M,I,Y,H){if(M.visible===!1)return;if(M.layers.test(I.layers)){if(M.isGroup)Y=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(I);else if(M.isLight)b.pushLight(M),M.castShadow&&b.pushShadow(M);else if(M.isSprite){let Te=I.isArrayCamera?en:rt;if(!M.frustumCulled||M.intersectsFrustum(Te)){H&&tn.setFromMatrixPosition(M.matrixWorld).applyMatrix4(wt);let ge=ne.update(M),be=M.material;be.visible&&A.push(M,ge,be,Y,tn.z,null,I)}}else if(M.isMesh||M.isLine||M.isPoints){let Te=I.isArrayCamera?en:rt;if(!M.frustumCulled||M.intersectsFrustum(Te)){let ge=ne.update(M),be=M.material;if(H&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),tn.copy(M.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),tn.copy(ge.boundingSphere.center)),tn.applyMatrix4(M.matrixWorld).applyMatrix4(wt)),Array.isArray(be)){let De=ge.groups;for(let Ve=0,at=De.length;Ve<at;Ve++){let Pe=De[Ve],et=be[Pe.materialIndex];et&&et.visible&&A.push(M,ge,et,Y,tn.z,Pe,I)}}else be.visible&&A.push(M,ge,be,Y,tn.z,null,I)}}}let me=M.children;for(let Te=0,ge=me.length;Te<ge;Te++)Eu(me[Te],I,Y,H)}function yd(M,I,Y,H){let{opaque:q,transmissive:me,transparent:Te}=M;b.setupLightsView(Y),Lt===!0&&K.setGlobalState(C.clippingPlanes,Y),H&&de.viewport(re.copy(H)),q.length>0&&No(q,I,Y),me.length>0&&No(me,I,Y),Te.length>0&&No(Te,I,Y),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function Md(M,I,Y,H){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[H.id]===void 0){let Pe=Ct.has("EXT_color_buffer_half_float")||Ct.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[H.id]=new Rn(1,1,{generateMipmaps:!0,type:Pe?oi:Mn,minFilter:Vs,samples:Math.max(4,Rt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ot.workingColorSpace})}let me=b.state.transmissionRenderTarget[H.id],Te=H.viewport||re;me.setSize(Te.z*C.transmissionResolutionScale,Te.w*C.transmissionResolutionScale);let ge=C.getRenderTarget(),be=C.getActiveCubeFace(),De=C.getActiveMipmapLevel();C.setRenderTarget(me),C.getClearColor(j),oe=C.getClearAlpha(),oe<1&&C.setClearColor(16777215,.5),C.clear(),On&&Se.render(Y);let Ve=C.toneMapping;C.toneMapping=bi;let at=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),b.setupLightsView(H),Lt===!0&&K.setGlobalState(C.clippingPlanes,H),No(M,Y,H),We.updateMultisampleRenderTarget(me),We.updateRenderTargetMipmap(me),Ct.has("WEBGL_multisampled_render_to_texture")===!1){let Pe=!1;for(let et=0,Dt=I.length;et<Dt;et++){let Mt=I[et],{object:vt,geometry:an,material:Ee,group:dn}=Mt;if(Ee.side===Dn&&vt.layers.test(H.layers)){let ft=Ee.side;Ee.side=$t,Ee.needsUpdate=!0,bd(vt,Y,H,an,Ee,dn),Ee.side=ft,Ee.needsUpdate=!0,Pe=!0}}Pe===!0&&(We.updateMultisampleRenderTarget(me),We.updateRenderTargetMipmap(me))}C.setRenderTarget(ge,be,De),C.setClearColor(j,oe),at!==void 0&&(H.viewport=at),C.toneMapping=Ve}function No(M,I,Y){let H=I.isScene===!0?I.overrideMaterial:null;for(let q=0,me=M.length;q<me;q++){let Te=M[q],{object:ge,geometry:be,group:De}=Te,Ve=Te.material;Ve.allowOverride===!0&&H!==null&&(Ve=H),ge.layers.test(Y.layers)&&bd(ge,I,Y,be,Ve,De)}}function bd(M,I,Y,H,q,me){V!==null&&q.isNodeMaterial&&V.setObject(M,q),M.onBeforeRender(C,I,Y,H,q,me),M.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),q.onBeforeRender(C,I,Y,H,M,me),q.transparent===!0&&q.side===Dn&&q.forceSinglePass===!1?(q.side=$t,q.needsUpdate=!0,C.renderBufferDirect(Y,I,H,q,M,me),q.side=ds,q.needsUpdate=!0,C.renderBufferDirect(Y,I,H,q,M,me),q.side=Dn):C.renderBufferDirect(Y,I,H,q,M,me),M.onAfterRender(C,I,Y,H,q,me)}function Sd(M){let I=0;for(let Y of M)Y.texture!==null&&I++;return I}function ua(M,I,Y){I.isScene!==!0&&(I=An);let H=ze.get(M),q=b.state.lights,me=b.state.shadowsArray,Te=q.state.version,ge=Q.getParameters(M,q.state,me,I,Y,b.state.lightProbeGridArray),be=Q.getProgramCacheKey(ge),De=H.programs;H.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?I.environment:null,H.fog=I.fog;let Ve=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;H.envMap=w.get(M.envMap||H.environment,Ve),H.envMapRotation=H.environment!==null&&M.envMap===null?I.environmentRotation:M.envMapRotation,De===void 0&&(M.addEventListener("dispose",Je),De=new Map,H.programs=De,H.programVariants=new Map);let at=De.get(be);if(at!==void 0){if(H.currentProgram===at&&H.lightsStateVersion===Te)return Ed(M,ge),at}else ge.uniforms=Q.getUniforms(M),V!==null&&M.isNodeMaterial&&V.build(M,Y,ge),M.onBeforeCompile(ge,C),at=Q.acquireProgram(ge,be),De.set(be,at),H.uniforms=ge.uniforms;let Pe=H.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Pe.clippingPlanes=K.uniform),Ed(M,ge),H.needsLights=ig(M),H.lightsStateVersion=Te,H.needsLights&&(Pe.ambientLightColor.value=q.state.ambient,Pe.sunLights.value=q.state.sun,Pe.sunLightShadows.value=q.state.sunShadow,Pe.directionalLights.value=q.state.directional,Pe.directionalLightShadows.value=q.state.directionalShadow,Pe.spotLights.value=q.state.spot,Pe.spotLightShadows.value=q.state.spotShadow,Pe.rectAreaLights.value=q.state.rectArea,Pe.ltc_1.value=q.state.rectAreaLTC1,Pe.ltc_2.value=q.state.rectAreaLTC2,Pe.pointLights.value=q.state.point,Pe.pointLightShadows.value=q.state.pointShadow,Pe.hemisphereLights.value=q.state.hemi,Pe.sunShadowMatrix.value=q.state.sunShadowMatrix,Pe.sunShadowCascade.value=q.state.sunShadowCascade,Pe.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Pe.spotLightMatrix.value=q.state.spotLightMatrix,Pe.spotLightMap.value=q.state.spotLightMap,Pe.pointShadowMatrix.value=q.state.pointShadowMatrix),H.numLightProbeGrids=Sd(b.state.lightProbeGridArray),H.currentProgram=at,H.uniformsList=null,at}function eg(M,I,Y,H,q){let me=ze.get(M),Te=me.currentProgram.id+","+H+","+q,ge=me.programVariants.get(Te);return ge===void 0?(ge=ua(M,I,Y),me.programVariants.set(Te,ge)):(me.currentProgram=ge,me.uniformsList=null,me.outputColorSpace=H,me.toneMapping=q),ge}function Td(M){if(M.uniformsList===null){let I=M.currentProgram.getUniforms();M.uniformsList=Gr.seqWithValue(I.seq,M.uniforms)}return M.uniformsList}function Ed(M,I){let Y=ze.get(M);Y.outputColorSpace=I.outputColorSpace,Y.batching=I.batching,Y.batchingColor=I.batchingColor,Y.instancing=I.instancing,Y.instancingColor=I.instancingColor,Y.instancingMorph=I.instancingMorph,Y.skinning=I.skinning,Y.morphTargets=I.morphTargets,Y.morphNormals=I.morphNormals,Y.morphColors=I.morphColors,Y.morphTargetsCount=I.morphTargetsCount,Y.numClippingPlanes=I.numClippingPlanes,Y.numIntersection=I.numClipIntersection,Y.vertexAlphas=I.vertexAlphas,Y.vertexTangents=I.vertexTangents,Y.toneMapping=I.toneMapping}function tg(M,I,Y,H,q){I.isScene!==!0&&(I=An),We.resetTextureUnits();let me=I.fog,Te=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?I.environment:null,ge=$===null?C.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:ot.workingColorSpace,be=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,De=w.get(H.envMap||Te,be),Ve=H.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,at=!!Y.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Pe=!!Y.morphAttributes.position,et=!!Y.morphAttributes.normal,Dt=!!Y.morphAttributes.color,Mt=bi;H.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Mt=C.toneMapping);let vt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,an=vt!==void 0?vt.length:0,Ee=ze.get(H),dn=b.state.lights;if(Lt===!0&&(Fn===!0||M!==X)){let bt=M===X&&H.id===k;K.setState(H,M,bt)}let ft=!1,Rs=!1;H.version===Ee.__version?Ee.needsLights&&Ee.lightsStateVersion!==dn.state.version||q.isBatchedMesh&&Ee.batching===!1||!q.isBatchedMesh&&Ee.batching===!0||q.isBatchedMesh&&Ee.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Ee.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Ee.instancing===!1||!q.isInstancedMesh&&Ee.instancing===!0||q.isSkinnedMesh&&Ee.skinning===!1||!q.isSkinnedMesh&&Ee.skinning===!0||q.isInstancedMesh&&Ee.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ee.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ee.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ee.instancingMorph===!1&&q.morphTexture!==null||Ee.envMap!==De||H.fog===!0&&Ee.fog!==me||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==K.numPlanes||Ee.numIntersection!==K.numIntersection)||Ee.vertexAlphas!==Ve||Ee.vertexTangents!==at||Ee.morphTargets!==Pe||Ee.morphNormals!==et||Ee.morphColors!==Dt||Ee.morphTargetsCount!==an||Ee.numLightProbeGrids!==Sd(b.state.lightProbeGridArray)?ft=!0:(Ee.outputColorSpace!==ge||Ee.toneMapping!==Mt)&&(Rs=!0):(ft=!0,Ee.__version=H.version);let on=Ee.currentProgram;(ft===!0||Rs===!0)&&(on=Rs===!0?eg(H,I,q,ge,Mt):ua(H,I,q),V&&H.isNodeMaterial&&V.onUpdateProgram(H,on,Ee));let Uo=!1,es=!1,Ps=!1,ut=on.getUniforms(),Jt=Ee.uniforms;if(de.useProgram(on.program)&&(Uo=!0,es=!0,Ps=!0),H.id!==k&&(k=H.id,es=!0),Uo||X!==M){de.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),ut.setValue(O,"projectionMatrix",M.projectionMatrix),ut.setValue(O,"viewMatrix",M.matrixWorldInverse);let Xt=ut.map.cameraPosition;Xt!==void 0&&Xt.setValue(O,Jn.setFromMatrixPosition(M.matrixWorld)),Rt.logarithmicDepthBuffer&&ut.setValue(O,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ut.setValue(O,"isOrthographic",M.isOrthographicCamera===!0),X!==M&&(X=M,es=!0,Ps=!0)}if(Ee.needsLights&&(dn.state.sunShadowMap.length>0&&ut.setValue(O,"sunShadowMap",dn.state.sunShadowMap,We),dn.state.directionalShadowMap.length>0&&ut.setValue(O,"directionalShadowMap",dn.state.directionalShadowMap,We),dn.state.spotShadowMap.length>0&&ut.setValue(O,"spotShadowMap",dn.state.spotShadowMap,We),dn.state.pointShadowMap.length>0&&ut.setValue(O,"pointShadowMap",dn.state.pointShadowMap,We)),q.isSkinnedMesh){ut.setOptional(O,q,"bindMatrix"),ut.setOptional(O,q,"bindMatrixInverse");let bt=q.skeleton;bt&&(bt.boneTexture===null&&bt.computeBoneTexture(),ut.setValue(O,"boneTexture",bt.boneTexture,We))}q.isBatchedMesh&&(ut.setOptional(O,q,"batchingTexture"),ut.setValue(O,"batchingTexture",q._matricesTexture,We),ut.setOptional(O,q,"batchingIdTexture"),ut.setValue(O,"batchingIdTexture",q._indirectTexture,We),ut.setOptional(O,q,"batchingColorTexture"),q._colorsTexture!==null&&ut.setValue(O,"batchingColorTexture",q._colorsTexture,We));let Qn=Y.morphAttributes;if((Qn.position!==void 0||Qn.normal!==void 0||Qn.color!==void 0)&&R.update(q,Y,on),(es||Ee.receiveShadow!==q.receiveShadow)&&(Ee.receiveShadow=q.receiveShadow,ut.setValue(O,"receiveShadow",q.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&I.environment!==null&&(Jt.envMapIntensity.value=I.environmentIntensity),Jt.dfgLUT!==void 0&&(Jt.dfgLUT.value=V1()),es){if(ut.setValue(O,"toneMappingExposure",C.toneMappingExposure),Ee.needsLights&&ng(Jt,Ps),me&&H.fog===!0&&le.refreshFogUniforms(Jt,me),le.refreshMaterialUniforms(Jt,H,he,Re,b.state.transmissionRenderTarget[M.id]),Ee.needsLights&&Ee.numLightProbeGrids>0){let bt=T,Xt=0;for(let di of b.state.lightProbeGridArray)di.texture!==null&&(bt.textures[Xt]=di.texture,bt.min[Xt]=di.boundingBox.min,bt.max[Xt]=di.boundingBox.max,bt.resolution[Xt]=di.resolution,bt.intensity[Xt]=di.intensity,Xt++);for(let di in bt)bt[di].length=Xt;Jt.probesSH.value=bt.textures,Jt.probesMin.value=bt.min,Jt.probesMax.value=bt.max,Jt.probesResolution.value=bt.resolution,Jt.probesIntensity.value=bt.intensity}Gr.upload(O,Td(Ee),Jt,We)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Gr.upload(O,Td(Ee),Jt,We),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ut.setValue(O,"center",q.center),ut.setValue(O,"modelViewMatrix",q.modelViewMatrix),ut.setValue(O,"normalMatrix",q.normalMatrix),ut.setValue(O,"modelMatrix",q.matrixWorld),H.uniformsGroups!==void 0){let bt=H.uniformsGroups;for(let Xt=0,di=bt.length;Xt<di;Xt++){let wd=bt[Xt];ye.update(wd,on),ye.bind(wd,on)}}return on}function ng(M,I){M.ambientLightColor.needsUpdate=I,M.sunLights.needsUpdate=I,M.sunLightShadows.needsUpdate=I,M.directionalLights.needsUpdate=I,M.directionalLightShadows.needsUpdate=I,M.pointLights.needsUpdate=I,M.pointLightShadows.needsUpdate=I,M.spotLights.needsUpdate=I,M.spotLightShadows.needsUpdate=I,M.rectAreaLights.needsUpdate=I,M.hemisphereLights.needsUpdate=I}function ig(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(M,I,Y){let H=ze.get(M);H.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),ze.get(M.texture).__webglTexture=I,ze.get(M.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:Y,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,I){let Y=ze.get(M);Y.__webglFramebuffer=I,Y.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(M,I=0,Y=0){$=M,B=I,D=Y;let H=null,q=!1,me=!1;if(M){let ge=ze.get(M);if(ge.__useDefaultFramebuffer!==void 0){de.bindFramebuffer(O.FRAMEBUFFER,ge.__webglFramebuffer),re.copy(M.viewport),te.copy(M.scissor),Ce=M.scissorTest,de.viewport(re),de.scissor(te),de.setScissorTest(Ce),k=-1;return}else if(ge.__webglFramebuffer===void 0)We.setupRenderTarget(M);else if(ge.__hasExternalTextures)We.rebindTextures(M,ze.get(M.texture).__webglTexture,ze.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Ve=M.depthTexture;if(ge.__boundDepthTexture!==Ve){if(Ve!==null&&ze.has(Ve)&&(M.width!==Ve.image.width||M.height!==Ve.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(M)}}let be=M.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(me=!0);let De=ze.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(De[I])?H=De[I][Y]:H=De[I],q=!0):M.samples>0&&We.useMultisampledRTT(M)===!1?H=ze.get(M).__webglMultisampledFramebuffer:Array.isArray(De)?H=De[Y]:H=De,re.copy(M.viewport),te.copy(M.scissor),Ce=M.scissorTest}else re.copy(Be).multiplyScalar(he).round(),te.copy(xt).multiplyScalar(he).round(),Ce=At;if(Y!==0&&(H=F),de.bindFramebuffer(O.FRAMEBUFFER,H)&&de.drawBuffers(M,H),de.viewport(re),de.scissor(te),de.setScissorTest(Ce),q){let ge=ze.get(M.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+I,ge.__webglTexture,Y)}else if(me){let ge=I;for(let be=0;be<M.textures.length;be++){let De=ze.get(M.textures[be]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+be,De.__webglTexture,Y,ge)}}else if(M!==null&&Y!==0){let ge=ze.get(M.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ge.__webglTexture,Y)}k=-1};function Ad(M){let I=ze.get(M);return(I.__readFormat!==M.format||I.__readType!==M.type)&&(I.__readFormat=M.format,I.__readType=M.type,I.__formatReadable=Rt.textureFormatReadable(M.format),I.__typeReadable=Rt.textureTypeReadable(M.type)),I}this.readRenderTargetPixels=function(M,I,Y,H,q,me,Te,ge=0){if(!(M&&M.isWebGLRenderTarget)){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=ze.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Te!==void 0&&(be=be[Te]),Array.isArray(be)&&(be=be[0]),be){let De=de.getBoundFramebuffer(O.READ_FRAMEBUFFER);de.bindFramebuffer(O.READ_FRAMEBUFFER,be);try{let Ve=M.textures[ge],at=Ve.format,Pe=Ve.type;M.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ge);let et=Ad(Ve);if(et.__formatReadable===!1){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(et.__typeReadable===!1){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=M.width-H&&Y>=0&&Y<=M.height-q&&O.readPixels(I,Y,H,q,ce.convert(at),ce.convert(Pe),me)}finally{de.bindFramebuffer(O.READ_FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(M,I,Y,H,q,me,Te,ge=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=ze.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Te!==void 0&&(be=be[Te]),Array.isArray(be)&&(be=be[0]),be)if(I>=0&&I<=M.width-H&&Y>=0&&Y<=M.height-q){let De=de.getBoundFramebuffer(O.READ_FRAMEBUFFER);de.bindFramebuffer(O.READ_FRAMEBUFFER,be);let Ve=M.textures[ge],at=Ve.format,Pe=Ve.type;M.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ge);let et=Ad(Ve);if(et.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(et.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Dt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Dt),O.bufferData(O.PIXEL_PACK_BUFFER,me.byteLength,O.STREAM_READ),O.readPixels(I,Y,H,q,ce.convert(at),ce.convert(Pe),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),de.bindFramebuffer(O.READ_FRAMEBUFFER,De);let Mt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await kp(O,Mt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Dt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,me),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Dt),O.deleteSync(Mt),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,I=null,Y=0){let H=Math.pow(2,-Y),q=Math.floor(M.image.width*H),me=Math.floor(M.image.height*H),Te=I!==null?I.x:0,ge=I!==null?I.y:0;We.setTexture2D(M,0),de.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,Y,0,0,Te,ge,q,me),de.unbindTexture()},this.copyTextureToTexture=function(M,I,Y=null,H=null,q=0,me=0){let Te,ge,be,De,Ve,at,Pe,et,Dt,Mt=M.isCompressedTexture?M.mipmaps[me]:M.image;if(Y!==null)Te=Y.max.x-Y.min.x,ge=Y.max.y-Y.min.y,be=Y.isBox3?Y.max.z-Y.min.z:1,De=Y.min.x,Ve=Y.min.y,at=Y.isBox3?Y.min.z:0;else{let ut=Math.pow(2,-q);Te=Math.floor(M.width*ut),ge=Math.floor(M.height*ut),M.isDataArrayTexture?be=Mt.depth:M.isData3DTexture?be=Math.floor(Mt.depth*ut):be=1,De=0,Ve=0,at=0}H!==null?(Pe=H.x,et=H.y,Dt=H.z):(Pe=0,et=0,Dt=0);let vt=ce.convert(I.format),an=ce.convert(I.type),Ee;I.isData3DTexture?(We.setTexture3D(I,0),Ee=O.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(We.setTexture2DArray(I,0),Ee=O.TEXTURE_2D_ARRAY):(We.setTexture2D(I,0),Ee=O.TEXTURE_2D),de.activeTexture(O.TEXTURE0),de.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,I.flipY),de.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),de.pixelStorei(O.UNPACK_ALIGNMENT,I.unpackAlignment);let dn=de.getParameter(O.UNPACK_ROW_LENGTH),ft=de.getParameter(O.UNPACK_IMAGE_HEIGHT),Rs=de.getParameter(O.UNPACK_SKIP_PIXELS),on=de.getParameter(O.UNPACK_SKIP_ROWS),Uo=de.getParameter(O.UNPACK_SKIP_IMAGES);de.pixelStorei(O.UNPACK_ROW_LENGTH,Mt.width),de.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Mt.height),de.pixelStorei(O.UNPACK_SKIP_PIXELS,De),de.pixelStorei(O.UNPACK_SKIP_ROWS,Ve),de.pixelStorei(O.UNPACK_SKIP_IMAGES,at);let es=M.isDataArrayTexture||M.isData3DTexture,Ps=I.isDataArrayTexture||I.isData3DTexture;if(M.isDepthTexture){let ut=ze.get(M),Jt=ze.get(I),Qn=ze.get(ut.__renderTarget),bt=ze.get(Jt.__renderTarget);de.bindFramebuffer(O.READ_FRAMEBUFFER,Qn.__webglFramebuffer),de.bindFramebuffer(O.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let Xt=0;Xt<be;Xt++)es&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ze.get(M).__webglTexture,q,at+Xt),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ze.get(I).__webglTexture,me,Dt+Xt)),O.blitFramebuffer(De,Ve,De+Te,Ve+ge,Pe,et,Pe+Te,et+ge,O.DEPTH_BUFFER_BIT,O.NEAREST);de.bindFramebuffer(O.READ_FRAMEBUFFER,null),de.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(q!==0||M.isRenderTargetTexture||ze.has(M)){let ut=ze.get(M),Jt=ze.get(I);de.bindFramebuffer(O.READ_FRAMEBUFFER,W),de.bindFramebuffer(O.DRAW_FRAMEBUFFER,U);for(let Qn=0;Qn<be;Qn++)es?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ut.__webglTexture,q,at+Qn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ut.__webglTexture,q),Ps?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Jt.__webglTexture,me,Dt+Qn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Jt.__webglTexture,me),q!==0?O.blitFramebuffer(De,Ve,De+Te,Ve+ge,Pe,et,Pe+Te,et+ge,O.COLOR_BUFFER_BIT,O.NEAREST):Ps?O.copyTexSubImage3D(Ee,me,Pe,et,Dt+Qn,De,Ve,Te,ge):O.copyTexSubImage2D(Ee,me,Pe,et,De,Ve,Te,ge);de.bindFramebuffer(O.READ_FRAMEBUFFER,null),de.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Ps?M.isDataTexture||M.isData3DTexture?O.texSubImage3D(Ee,me,Pe,et,Dt,Te,ge,be,vt,an,Mt.data):I.isCompressedArrayTexture?O.compressedTexSubImage3D(Ee,me,Pe,et,Dt,Mt.width,Mt.height,be,vt,Mt.data):O.texSubImage3D(Ee,me,Pe,et,Dt,Te,ge,be,vt,an,Mt):M.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,me,Pe,et,Te,ge,vt,an,Mt.data):M.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,me,Pe,et,Mt.width,Mt.height,vt,Mt.data):O.texSubImage2D(O.TEXTURE_2D,me,Pe,et,Te,ge,vt,an,Mt);de.pixelStorei(O.UNPACK_ROW_LENGTH,dn),de.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ft),de.pixelStorei(O.UNPACK_SKIP_PIXELS,Rs),de.pixelStorei(O.UNPACK_SKIP_ROWS,on),de.pixelStorei(O.UNPACK_SKIP_IMAGES,Uo),me===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&O.generateMipmap(Ee),de.unbindTexture()},this.initRenderTarget=function(M){ze.get(M).__webglFramebuffer===void 0&&We.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?We.setTextureCube(M,0):M.isData3DTexture?We.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?We.setTexture2DArray(M,0):We.setTexture2D(M,0),de.unbindTexture()},this.resetState=function(){B=0,D=0,$=null,de.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}};function wm(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,c=new Kt;c.morphTargetsRelative=o;let l=0;for(let u=0;u<n.length;++u){let h=n[u],f=0,d=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in h.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(h.attributes[g]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in h.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[g].length!==n[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(h.morphAttributes[g]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=h.index.count;else if(h.attributes.position!==void 0)g=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,g,u),l+=g}}if(t){let u=0,h=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let g=0;g<d.count;++g)h.push(d.getX(g)+u);u+=n[f].attributes.position.count}c.setIndex(h)}for(let u in r){let h=Am(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in a){let h=a[u][0].length;if(h!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let _=0;_<a[u].length;++_)d.push(a[u][_][f]);let g=Am(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}}return c}function Am(n){let e,t,i,s=-1,r=0;for(let l=0;l<n.length;++l){let u=n[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let h=u.isInterleavedBufferAttribute?xn:u.gpuType;if(s===-1&&(s=h),s!==h)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let a=new e(r),o=new Vt(a,t,i),c=0;for(let l=0;l<n.length;++l){let u=n[l];if(u.isInterleavedBufferAttribute){let h=c/t;for(let f=0,d=u.count;f<d;f++)for(let g=0;g<t;g++){let _=u.getComponent(f,g);o.setComponent(f+h,g,_)}}else a.set(u.array,c);c+=u.count*t}return s!==void 0&&(o.gpuType=s),o}var G1=new Float64Array(1),T2=new Int32Array(G1.buffer);var no=new L;function qn(n,e,t,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;no.copy(e),no[i]=0,no.normalize();let l=.5*a/(a+o),u=1-no.angleTo(n)/c;return Math.sign(no[t])===1?u*l:o/(a+o)+l+l*(1-u)}var kl=class n extends os{constructor(e=1,t=1,i=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new L,l=new L,u=new L(e,t,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=h.length/6,_=new L,m=.5/a;for(let p=0,v=0;p<h.length;p+=3,v+=2)switch(c.fromArray(h,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),h[p+0]=u.x*Math.sign(c.x)+l.x*r,h[p+1]=u.y*Math.sign(c.y)+l.y*r,h[p+2]=u.z*Math.sign(c.z)+l.z*r,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/g)){case 0:_.set(1,0,0),d[v+0]=qn(_,l,"z","y",r,i),d[v+1]=1-qn(_,l,"y","z",r,t);break;case 1:_.set(-1,0,0),d[v+0]=1-qn(_,l,"z","y",r,i),d[v+1]=1-qn(_,l,"y","z",r,t);break;case 2:_.set(0,1,0),d[v+0]=1-qn(_,l,"x","z",r,e),d[v+1]=qn(_,l,"z","x",r,i);break;case 3:_.set(0,-1,0),d[v+0]=1-qn(_,l,"x","z",r,e),d[v+1]=1-qn(_,l,"z","x",r,i);break;case 4:_.set(0,0,1),d[v+0]=1-qn(_,l,"x","y",r,e),d[v+1]=1-qn(_,l,"y","x",r,t);break;case 5:_.set(0,0,-1),d[v+0]=qn(_,l,"x","y",r,e),d[v+1]=1-qn(_,l,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var Vl=new Fs(new Uint8Array([120,190,255,255]),4,1,Vr);Vl.minFilter=Vl.magFilter=Tt;Vl.needsUpdate=!0;var wi=new Ba({vertexColors:!0,gradientMap:Vl}),gs=new Wn({vertexColors:!0}),Rm=new Wn({color:"#2a2140",side:$t});Rm.onBeforeCompile=n=>{n.vertexShader=n.vertexShader.replace("#include <begin_vertex>","vec3 transformed = position + normalize(normal) * .022;")};var H1=new qi(1,20,14),W1=new qi(1,12,8),q1=new Os(1,1,14,3),X1=new cs(1,1,1,14),$1=new Na(1,0),Y1=new Fa(1,0),j1=new Oa(1,.3,8,18),Z1={b:new kl(1,1,1,2,.06),p:new cs(.001,.72,1,4,1).rotateY(Math.PI/4),k:new cs(.68,1,1,16),e:H1,s:W1,c:q1,l:X1,r:$1,o:Y1,t:j1},J1=new gt,K1=new Gn,Q1=new ri;function Ut(n){return wm(n.map(([e,t,i=0,s=0,r=0,a=1,o=a,c=a,l=0,u=0,h=0])=>{let f=Z1[e].clone();f.index&&(f=f.toNonIndexed()),f.deleteAttribute("uv"),(e==="r"||e==="o")&&f.computeVertexNormals(),f.applyMatrix4(J1.compose(new L(i,s,r),K1.setFromEuler(Q1.set(l,u,h)),new L(a,o,c)));let d=new Ue(t),g=f.attributes.position.count,_=new Float32Array(g*3);for(let m=0;m<g;m++)_[m*3]=d.r,_[m*3+1]=d.g,_[m*3+2]=d.b;return f.setAttribute("color",new Vt(_,3)),f}))}var tt=n=>[n(1),n(-1)].flat(),Pt=(n,e,t,i=.07,s="#2a2140")=>tt(r=>[["s","#ffffff",n*r,e,t,i*1.25,i*1.5,i*.8],["s",s,n*r*.97,e-.005,t+i*.5,i*.85,i*1.12,i*.6],["s","#ffffff",n*r*.97+i*.3,e+i*.5,t+i*1,i*.32]]),Ai=(n,e,t,i,s=.06)=>tt(r=>[["s",i,n*r,e,t,s,s*.7,s*.5]]),eM={chivasca(n){return{alt:1,cuerpo:{p:[0,.42,0],g:[["e",n.a,0,0,0,.27,.25,.36],["e",n.b,0,-.07,.05,.2,.19,.3],["c",n.b,0,-.02,.32,.12,.26,.1,Math.PI,0,0]]},cabeza:{p:[0,.72,.3],g:[["e",n.a,0,.04,0,.25,.24,.24],["e",n.b,0,-.05,.17,.14,.11,.12],["s","#2a2140",0,-.015,.285,.035,.025,.02],...Pt(.125,.07,.2,.06),...Ai(.18,-.03,.17,"#ff9d7a"),...tt(e=>[["e",n.a,.27*e,.06,-.04,.14,.055,.08,0,0,-.35*e],["c","#7a4632",.11*e,.3,-.02,.06,.2,.06,-.3,0,-.25*e]]),["c",n.b,0,-.2,.15,.05,.16,.05,Math.PI+.2]],b:tt(e=>[["c","#ff8a1f",.15*e,.47,-.08,.075,.24,.075,-.2,0,-.2*e],["c","#ffe27a",.148*e,.43,-.06,.045,.15,.05,-.2,0,-.2*e]])},cola:{p:[0,.56,-.34],g:[["e",n.b,0,.04,-.03,.07,.1,.07]],b:[["c","#ff8a1f",0,.17,-.05,.06,.16,.06]]},...io(.14,.2,.3,.068,n.a,"#5b3324")}},cabrascua(n){return{alt:1.5,cuerpo:{p:[0,.78,0],g:[["e",n.a,0,0,0,.34,.34,.52],["e",n.b,0,.02,.34,.3,.36,.26],...[0,1,2,3,4].map(e=>["c",n.b,Math.sin(e*1.26)*.16,-.18+Math.cos(e*1.26)*.06,.42,.09,.3,.09,Math.PI+.15])]},cabeza:{p:[0,1.22,.5],g:[["l",n.a,0,-.14,-.1,.15,.36,.15,.5],["e",n.a,0,.06,0,.23,.22,.25],["e",n.b,0,-.04,.22,.13,.11,.16],["s","#2a2140",0,0,.37,.04,.03,.02],...Pt(.125,.1,.19,.05,"#a3260f"),...tt(e=>[["e",n.a,.27*e,.06,-.06,.15,.05,.08,0,0,-.4*e],["c","#5b3324",.13*e,.3,-.08,.08,.26,.08,-.5,0,-.35*e],["c","#5b3324",.26*e,.46,-.24,.065,.28,.065,-1.2,0,-.5*e],["s",n.b,.12*e,.19,.13,.07,.03,.05,0,0,-.4*e]])],b:tt(e=>[["c","#ff7a1a",.34*e,.62,-.38,.1,.34,.1,-.5,0,-.2*e],["c","#ffe27a",.335*e,.57,-.36,.06,.22,.07,-.5,0,-.2*e]])},lomo:{p:[0,1.06,0],g:[["s",n.b,0,0,0,.12,.07,.4]],b:[-.28,-.08,.12].map((e,t)=>["c",t%2?"#ffb02e":"#ff7a1a",0,.12,e,.08,.3-t*.03,.1,-.4])},cola:{p:[0,.95,-.5],g:[],b:[["c","#ff7a1a",0,.12,-.1,.1,.42,.1,-.9],["c","#ffe27a",0,.08,-.06,.06,.26,.07,-.9]]},...io(.2,.34,.6,.085,n.a,"#3d2219")}},narvito(n){return{alt:.9,cuerpo:{p:[0,.3,0],g:[["e",n.a,0,0,0,.32,.28,.42],["e",n.b,0,-.07,.08,.27,.22,.37],...[[.12,.22,-.1],[-.1,.2,-.22],[.02,.26,.05]].map(e=>["s",n.c,...e,.05,.025,.05])]},cabeza:{p:[0,.5,.3],g:[["e",n.a,0,.05,.02,.29,.27,.27],["e",n.b,0,-.05,.17,.17,.12,.14],["s","#2a2140",0,0,.3,.04,.028,.025],...Pt(.145,.09,.22,.065),...Ai(.2,-.02,.2,"#ff9fb0"),["c","#fff3cf",0,.42,.12,.05,.34,.05,.35],["t","#f2c14e",0,.33,.085,.05,.05,.05,Math.PI/2+.35],["t","#f2c14e",0,.42,.118,.038,.038,.04,Math.PI/2+.35]]},aletaI:{p:[.27,.26,.12],g:[["e",n.c,.14,-.05,.02,.19,.045,.11,0,-.3,-.35]]},aletaD:{p:[-.27,.26,.12],g:[["e",n.c,-.14,-.05,.02,.19,.045,.11,0,.3,.35]]},cola:{p:[0,.26,-.38],g:[["e",n.a,0,0,-.06,.13,.1,.17],...tt(e=>[["e",n.c,.13*e,.03,-.24,.17,.035,.09,0,.6*e,0]])]}}},narvalor(n){return{alt:1.4,cuerpo:{p:[0,.58,0],g:[["e",n.a,0,0,0,.52,.48,.72],["e",n.b,0,-.12,.1,.45,.38,.64],...[[.2,.38,-.2],[-.2,.36,-.3],[.02,.46,0],[-.24,.34,.1],[.26,.34,.12]].map(e=>["s",n.c,...e,.08,.035,.08]),["c",n.c,0,.56,-.22,.07,.36,.2,-.5]]},cabeza:{p:[0,.95,.55],g:[["e",n.a,0,.04,.02,.38,.34,.36],["e",n.b,0,-.08,.22,.25,.16,.2],["s","#2a2140",0,0,.42,.05,.03,.03],...Pt(.2,.1,.28,.06,"#123a7a"),...tt(e=>[["c","#fffdf4",.1*e,-.2,.32,.035,.16,.035,Math.PI],["s",n.c,.2*e,.24,.24,.1,.035,.05,0,0,-.35*e]]),["c","#fff3cf",0,.68,.28,.075,.72,.075,.45],...[.4,.54,.68,.82].map((e,t)=>["t","#f2c14e",0,e,.155+(e-.4)*.48,.07-t*.012,.07-t*.012,.06,Math.PI/2+.45])]},aletaI:{p:[.46,.5,.25],g:[["e",n.c,.26,-.1,.02,.34,.07,.18,0,-.3,-.35]]},aletaD:{p:[-.46,.5,.25],g:[["e",n.c,-.26,-.1,.02,.34,.07,.18,0,.3,.35]]},cola:{p:[0,.5,-.64],g:[["e",n.a,0,0,-.12,.22,.18,.3],...tt(e=>[["e",n.c,.23*e,.06,-.46,.3,.055,.15,0,.6*e,0]])]}}},musgopo(n){return{alt:.95,cuerpo:{p:[0,.34,0],g:[["e",n.a,0,0,0,.3,.3,.3],["e",n.b,0,-.04,.08,.22,.23,.24]]},cabeza:{p:[0,.62,.06],g:[["e",n.a,0,.02,0,.27,.23,.25],["c","#f0a4a0",0,-.02,.29,.07,.16,.06,Math.PI/2],["s","#e0707a",0,-.02,.37,.045],...Pt(.12,.05,.2,.05),...Ai(.18,-.05,.17,"#e98f7e"),["e",n.c,0,.16,-.02,.29,.13,.28],...[0,1,2,3,4,5,6].map(e=>["s",e%2?n.c:n.d,Math.sin(e*.9)*.22,.1,Math.cos(e*.9)*.21-.02,.09,.07,.09]),["l",n.d,0,.32,-.02,.015,.12,.015],...[0,1,2,3,4].map(e=>["s","#ffd1e3",Math.sin(e*1.257)*.07,.4,Math.cos(e*1.257)*.07-.02,.05,.025,.05]),["s","#ffc83d",0,.415,-.02,.04]]},manoI:{p:[.26,.4,.1],g:[["e",n.a,.07,-.08,.05,.07,.12,.07,-.4,0,.5],...[-1,0,1].map(e=>["c","#fff3cf",.11+e*.03,-.19,.11,.018,.09,.018,2.6])]},manoD:{p:[-.26,.4,.1],g:[["e",n.a,-.07,-.08,.05,.07,.12,.07,-.4,0,-.5],...[-1,0,1].map(e=>["c","#fff3cf",-.11+e*.03,-.19,.11,.018,.09,.018,2.6])]},pataI:{p:[.14,.12,.02],g:[["e",n.a,0,-.06,.06,.09,.06,.14]]},pataD:{p:[-.14,.12,.02],g:[["e",n.a,0,-.06,.06,.09,.06,.14]]},cola:{p:[0,.2,-.28],g:[["e",n.b,0,0,-.05,.05,.05,.1]]}}},musgoran(n){return{alt:1.5,cuerpo:{p:[0,.62,0],g:[["e",n.a,0,0,0,.55,.46,.62],["e",n.b,0,-.12,.12,.44,.34,.55],["e",n.c,0,.22,-.08,.56,.34,.56],...Array.from({length:12},(e,t)=>["s",t%3?n.c:n.d,Math.sin(t*.524)*.5,.14,Math.cos(t*.524)*.5-.08,.14,.1,.14]),["l","#7a5236",.05,.68,-.14,.05,.36,.05,0,0,-.1],["e",n.d,.08,.96,-.14,.26,.2,.26],["e",n.c,-.1,.88,-.06,.17,.13,.17],...[[.3,.5,.1],[-.28,.5,-.2],[-.2,.52,.2]].flatMap(([e,t,i])=>[["s","#ffd1e3",e,t,i,.08,.05,.08],["s","#ffc83d",e,t+.045,i,.035]])]},cabeza:{p:[0,.62,.56],g:[["e",n.a,0,.02,.04,.32,.28,.3],["c","#f0a4a0",0,-.04,.4,.1,.24,.09,Math.PI/2],["s","#e0707a",0,-.04,.52,.065],...Pt(.15,.09,.27,.05,"#1f5a2a"),["e",n.c,0,.22,0,.28,.1,.24],...tt(e=>[["s",n.d,.14*e,.19,.25,.1,.04,.05,0,0,-.35*e]])]},...io(.36,.34,.32,.13,n.a,"#fff3cf")}},zumbix(n){return{alt:1.05,vuela:.35,cuerpo:{p:[0,.4,0],g:[["e",n.a,0,0,0,.2,.2,.22],["e",n.b,0,-.03,.08,.15,.15,.16],...tt(e=>[-.05,.06].map(t=>["s","#4a3a20",.16*e,-.14,t,.025,.07,.025,0,0,.4*e]))]},cabeza:{p:[0,.58,.16],g:[["e",n.a,0,0,0,.2,.18,.18],...Pt(.11,.02,.13,.075),...Ai(.13,-.07,.13,"#ff9d5c",.04),...tt(e=>[["l","#4a3a20",.08*e,.22,.02,.012,.16,.012,.2,0,-.3*e]])],b:tt(e=>[["s","#fff07a",.11*e,.31,.04,.04]])},cola:{p:[0,.38,-.2],g:[["l","#8f96a3",0,0,-.03,.1,.07,.1,Math.PI/2],["l","#6d7482",0,0,-.08,.11,.03,.11,Math.PI/2]],b:[["e","#fff07a",0,0,-.22,.14,.14,.17],["s","#ffffff",.04,.05,-.24,.06]]},...Xs(.1,.55,0,.3,.13,"#d9f6ff")}},zumbarion(n){return{alt:1.6,vuela:.5,cuerpo:{p:[0,.7,0],g:[["e",n.a,0,0,0,.3,.32,.32],["e",n.b,0,-.05,.12,.22,.24,.22],["t","#4a3a20",0,-.02,0,.27,.29,.12],...tt(e=>[["c",n.b,.3*e,.18,0,.1,.26,.1,0,0,-.9*e],["l","#4a3a20",.3*e,-.2,.14,.04,.3,.04,-.4,0,.4*e],["c","#4a3a20",.37*e,-.4,.24,.05,.2,.05,2.5]])]},cabeza:{p:[0,1.06,.16],g:[["e",n.a,0,0,0,.24,.22,.22],...Pt(.14,.02,.16,.07,"#8a3b00"),["c",n.b,0,.28,.06,.06,.34,.08,.5],...tt(e=>[["l","#4a3a20",.12*e,.26,0,.016,.24,.016,0,0,-.5*e],["s","#4a3a20",.13*e,.13,.19,.09,.03,.04,0,0,-.4*e]])],b:tt(e=>[["s","#fff07a",.19*e,.4,0,.055]])},cola:{p:[0,.56,-.26],g:[["e",n.a,0,-.04,-.08,.16,.16,.2],["l","#6d7482",0,-.1,-.22,.16,.08,.16,1.2]],b:[["e","#fff07a",0,-.18,-.42,.21,.2,.25],["s","#ffffff",.07,-.1,-.46,.08],["o","#ffb400",0,-.28,-.68,.06,.2,.06,1.2]]},...Xs(.16,.92,-.05,.56,.2,"#c5eeff"),...tM(.16,.74,-.08,.42,.15,"#c5eeff")}},plumeta(n){return{alt:.85,salta:1,cuerpo:{p:[0,.36,0],g:[["e",n.a,0,0,0,.31,.3,.3],["e",n.b,0,-.06,.1,.23,.22,.23],...Pt(.12,.08,.25,.055),...Ai(.2,0,.22,"#ff9fb0"),["c","#ffb02e",0,.02,.33,.055,.12,.045,Math.PI/2],...[-1,0,1].map(e=>["c",n.c,e*.05,.34,-.02-Math.abs(e)*.03,.035,.2,.035,-.5,0,-e*.5])]},alaI:{p:[.28,.42,0],g:[["e",n.c,.06,-.08,-.03,.06,.16,.13,0,0,.3]]},alaD:{p:[-.28,.42,0],g:[["e",n.c,-.06,-.08,-.03,.06,.16,.13,0,0,-.3]]},cola:{p:[0,.34,-.28],g:[-1,0,1].map(e=>["e",n.c,e*.06,.05,-.08,.04,.03,.13,.5,e*-.4])},pataI:{p:[.1,.1,0],g:[["l","#ffb02e",0,-.03,0,.018,.1,.018],["e","#ffb02e",0,-.08,.04,.05,.02,.07]]},pataD:{p:[-.1,.1,0],g:[["l","#ffb02e",0,-.03,0,.018,.1,.018],["e","#ffb02e",0,-.08,.04,.05,.02,.07]]}}},vendavala(n){return{alt:1.5,vuela:.45,cuerpo:{p:[0,.72,0],g:[["e",n.a,0,0,0,.3,.3,.46,-.25],["e",n.b,0,-.06,.12,.24,.24,.36,-.25],...tt(e=>[["l","#ffb02e",.11*e,-.32,-.06,.025,.18,.025],["c","#ffb02e",.11*e,-.42,0,.06,.16,.04,1.9]])]},cabeza:{p:[0,1.08,.32],g:[["e",n.a,0,0,0,.23,.22,.23],["e",n.b,0,-.05,.06,.19,.16,.19],...Pt(.12,.04,.17,.05,"#0f5a55"),["c","#ffb02e",0,-.02,.3,.075,.24,.065,Math.PI/2+.15],...tt(e=>[["s",n.c,.12*e,.13,.16,.08,.03,.05,0,0,-.4*e]]),...[-1,0,1].map(e=>["c",n.c,e*.07,.26,-.14,.05,.42,.05,-1,0,-e*.3])]},...Xs(.24,.82,0,.74,.28,n.c,n.a),cola:{p:[0,.62,-.42],g:[-1,0,1].map(e=>["e",e?n.c:n.a,e*.13,0,-.3,.08,.03,.36,-.1,e*-.35])}}},guijo(n){return{alt:.85,cuerpo:{p:[0,.4,0],g:[["r",n.a,0,0,0,.34,.32,.32,.3,.4],["r",n.b,.2,.2,-.1,.15,.13,.15,1],["r",n.b,-.22,.12,-.12,.13,.13,.13,.4],...Pt(.12,.05,.28,.06),["s",n.d,-.08,.3,.02,.16,.05,.14],["s",n.d,.1,.29,-.06,.1,.04,.1],...Ai(.2,-.06,.26,"#e6a07c",.045)]},manoI:{p:[.34,.36,.04],g:[["r",n.b,.06,-.06,.02,.11]]},manoD:{p:[-.34,.36,.04],g:[["r",n.b,-.06,-.06,.02,.11]]},pataI:{p:[.15,.14,0],g:[["r",n.b,0,-.04,.03,.11,.1,.13]]},pataD:{p:[-.15,.14,0],g:[["r",n.b,0,-.04,.03,.11,.1,.13]]}}},penazor(n){return{alt:1.55,cuerpo:{p:[0,.86,0],g:[["r",n.a,0,0,0,.56,.5,.46,.3,.4],["r",n.b,.44,.26,-.04,.26,.24,.26,1],["r",n.b,-.44,.26,-.04,.26,.24,.26,.4],["r",n.b,0,-.3,.06,.36,.24,.32],["s",n.d,.1,.43,.1,.28,.07,.2],["s",n.d,-.42,.47,0,.18,.05,.16]],b:[[0,.55,-.3,.16,.46],[.26,.45,-.36,.11,.32],[-.26,.42,-.36,.12,.36],[.08,.22,-.5,.1,.28]].map(([e,t,i,s,r],a)=>["o",a%2?"#9df0ff":"#5fd6f2",e,t,i,s,r,s,-.5,a,e*-.9])},cabeza:{p:[0,1.12,.4],g:[["r",n.a,0,0,0,.26,.22,.24,.2,.5],["r",n.b,0,-.13,.08,.22,.1,.18],...Pt(.11,.02,.2,.045,"#0c6e8a"),...tt(e=>[["r",n.b,.11*e,.11,.19,.1,.04,.07,0,0,-.3*e]])]},manoI:{p:[.62,.98,.06],g:[["r",n.a,.06,-.24,.04,.15,.24,.15],["r",n.b,.08,-.56,.1,.23,.22,.23]]},manoD:{p:[-.62,.98,.06],g:[["r",n.a,-.06,-.24,.04,.15,.24,.15],["r",n.b,-.08,-.56,.1,.23,.22,.23]]},pataI:{p:[.25,.42,0],g:[["r",n.b,0,-.22,.04,.2,.24,.22]]},pataD:{p:[-.25,.42,0],g:[["r",n.b,0,-.22,.04,.2,.24,.22]]}}},medulina(n){return{alt:1.15,vuela:.45,flota:1,cuerpo:{p:[0,.56,0],g:[["e",n.a,0,.06,0,.34,.26,.34],["e",n.b,0,-.06,0,.3,.12,.3],...Array.from({length:8},(e,t)=>["s",n.c,Math.sin(t*.785)*.29,-.06,Math.cos(t*.785)*.29,.09,.07,.09]),...Pt(.12,.02,.3,.055),...Ai(.2,-.06,.28,"#ff9fd0",.045)],b:[[0,.32,.04,.06],[.16,.26,-.06,.04],[-.16,.26,-.04,.045]].map(([e,t,i,s])=>["s","#ffe9a8",e,t,i,s,s*.6,s])},...Object.fromEntries([0,1,2,3,4].map(e=>["tent"+e,{p:[Math.sin(e*1.257)*.17,.44,Math.cos(e*1.257)*.17],g:[["c",e%2?n.c:n.b,0,-.17,0,.05,.36,.05,Math.PI]]}]))}},tiznito(n){return{alt:.95,vuela:.25,cuerpo:{p:[0,.42,0],g:[["e",n.a,0,0,0,.28,.27,.27],...Array.from({length:16},(e,t)=>{let i=1-(t+.5)/8,s=Math.sqrt(1-i*i),r=t*2.4;return Math.cos(r)*s>.55&&Math.abs(i)<.6?["s",n.a,0,0,0,.1]:["c",n.b,Math.sin(r)*s*.28,i*.28,Math.cos(r)*s*.28,.08,.2,.08,Math.acos(i)*Math.cos(r),0,-Math.acos(i)*Math.sin(r)]}),...Pt(.11,.04,.24,.07,"#d8300c"),...tt(e=>[["s","#120c1c",.12*e,.16,.25,.09,.03,.04,0,0,.45*e]]),["s","#ff8a1f",0,-.1,.25,.08,.035,.04],...tt(e=>[["c","#fff",.035*e,-.09,.285,.014,.04,.014,Math.PI]])],b:[["c","#ff7a1a",0,.4,-.02,.13,.36,.13,-.2],["c","#ffe27a",0,.35,.02,.08,.24,.08,-.2]]},manoI:{p:[.32,.3,.1],g:[["s",n.b,.03,0,0,.07]]},manoD:{p:[-.32,.3,.1],g:[["s",n.b,-.03,0,0,.07]]}}},rescoldron(n){return{alt:2.1,vuela:.12,cuerpo:{p:[0,1.05,0],g:[["e",n.a,0,0,0,.42,.52,.4],["e",n.b,0,-.04,.13,.3,.42,.32],["e",n.b,0,.4,.02,.4,.22,.34],...tt(e=>[["e","#5b3324",.4*e,.34,0,.2,.14,.2],["c","#ffd36b",.5*e,.5,0,.06,.22,.06,0,0,-.6*e]])],b:[["o","#ffe27a",0,.16,.42,.08,.12,.05]]},cabeza:{p:[0,1.66,.2],g:[["e",n.a,0,0,0,.27,.25,.28],["e",n.a,0,-.06,.24,.17,.13,.18],["e",n.b,0,-.14,.2,.14,.07,.16],...tt(e=>[["s","#2a2140",.06*e,-.02,.41,.02],["s",n.b,.13*e,.13,.18,.09,.035,.05,0,0,-.4*e],["c","#5b3324",.16*e,.28,-.08,.09,.3,.09,-.5,0,-.4*e],["c","#5b3324",.34*e,.48,-.26,.075,.36,.075,-1,0,-.6*e]]),...Pt(.14,.07,.2,.05,"#a3260f")],b:[...tt(e=>[["c","#ff7a1a",.46*e,.72,-.42,.11,.42,.11,-.5,0,-.2*e],["c","#ffe27a",.455*e,.66,-.4,.07,.28,.08,-.5,0,-.2*e]]),["c","#ff7a1a",0,.3,-.18,.1,.4,.1,-.9]]},...Xs(.3,1.35,-.24,1,.34,"#7a2418","#ff8a1f"),manoI:{p:[.42,1.3,.1],g:[["e",n.a,.08,-.2,.05,.11,.26,.12],["s","#5b3324",.1,-.46,.1,.13]]},manoD:{p:[-.42,1.3,.1],g:[["e",n.a,-.08,-.2,.05,.11,.26,.12],["s","#5b3324",-.1,-.46,.1,.13]]},pataI:{p:[.22,.62,0],g:[["e",n.a,0,-.12,0,.18,.28,.2],["e","#5b3324",0,-.5,.08,.16,.12,.22]]},pataD:{p:[-.22,.62,0],g:[["e",n.a,0,-.12,0,.18,.28,.2],["e","#5b3324",0,-.5,.08,.16,.12,.22]]},cola:{p:[0,.8,-.34],g:[["c",n.a,0,-.1,-.4,.2,1,.18,-1.85]],b:[["c","#ff7a1a",0,-.08,-.98,.14,.46,.14,-1],["c","#ffe27a",0,-.1,-.94,.08,.3,.09,-1]]}}},leviatuno(n){return{alt:2.2,cuerpo:{p:[0,.7,0],g:[["e",n.a,0,0,0,.68,.56,.98],["e",n.b,0,-.14,.08,.58,.46,.9],...[-.6,-.3,0,.3].map((e,t)=>["c",n.c,0,.6-Math.abs(e)*.12,e,.08,.34-t*.03,.2,-.4]),...[[.4,.36,.1],[-.4,.36,-.2],[.34,.4,-.4],[-.36,.38,.3]].map(e=>["s",n.c,...e,.11,.05,.11]),...[0,1,2,3,4].map(e=>["e",n.a,0,.28+e*.22,.72+e*.1-e*e*.012,.3-e*.025,.24,.29-e*.03]),...[0,1,2,3].map(e=>["e",n.b,0,.24+e*.22,.84+e*.1,.2-e*.02,.2,.22-e*.02])]},cabeza:{p:[0,1.98,1.06],g:[["e",n.a,0,0,0,.31,.27,.31],["e",n.a,0,-.08,.3,.22,.15,.26],["e",n.b,0,-.16,.27,.18,.08,.24],...Pt(.18,.06,.2,.055,"#123a7a"),...tt(e=>[["s","#2a2140",.07*e,-.02,.54,.022],["s",n.c,.16*e,.15,.18,.1,.035,.05,0,0,-.35*e],["e",n.c,.32*e,.06,-.12,.2,.035,.13,0,.5*e,.4*e],["c","#fffdf4",.1*e,-.2,.44,.03,.13,.03,Math.PI]]),["c","#f2c14e",0,.56,.16,.085,.86,.085,.4]]},aletaI:{p:[.6,.52,.4],g:[["e",n.c,.36,-.14,-.06,.46,.08,.22,0,.25,-.3]]},aletaD:{p:[-.6,.52,.4],g:[["e",n.c,-.36,-.14,-.06,.46,.08,.22,0,-.25,.3]]},aletaTI:{p:[.5,.46,-.5],g:[["e",n.c,.24,-.12,-.1,.32,.07,.16,0,.4,-.3]]},aletaTD:{p:[-.5,.46,-.5],g:[["e",n.c,-.24,-.12,-.1,.32,.07,.16,0,-.4,.3]]},cola:{p:[0,.58,-.86],g:[["e",n.a,0,0,-.22,.26,.22,.46],...tt(e=>[["e",n.c,.26*e,.06,-.74,.34,.06,.17,0,.6*e,0]])]}}},silvasauro(n){return{alt:2.1,cuerpo:{p:[0,.82,0],g:[["e",n.a,0,0,0,.74,.54,.94],["e",n.b,0,-.16,.1,.6,.42,.86],["e",n.c,0,.24,-.04,.74,.42,.86],...Array.from({length:14},(e,t)=>["c","#fff3cf",Math.sin(t*.449)*.76,.1,Math.cos(t*.449)*.88-.04,.09,.28,.09,Math.PI/2*Math.cos(t*.449),0,-Math.PI/2*Math.sin(t*.449)]),...[[.2,.3,.3,.3],[-.26,.1,.42,.24],[0,-.45,.46,.28],[.34,-.2,.26,.2],[-.34,.5,.2,.18]].flatMap(([e,t,i,s],r)=>[["l","#7a5236",e,.56+i*.3,t,.055,i,.055],["e",r%2?n.c:n.d,e,.62+i,t,s,s*.85,s],["e",r%2?n.d:n.c,e+s*.4,.55+i,t+s*.3,s*.6,s*.5,s*.6]]),...[[.45,.5,.4],[-.48,.48,-.1],[.1,.64,0]].map(e=>["s","#ffd1e3",...e,.1,.06,.1])]},cabeza:{p:[0,.86,.94],g:[["e",n.a,0,0,.1,.34,.28,.36],["e",n.b,0,-.1,.24,.25,.16,.24],["e",n.d,0,.18,.02,.34,.14,.3],["c","#fff3cf",0,.1,.5,.07,.24,.07,.9],...Pt(.2,.06,.33,.05,"#1f5a2a"),...tt(e=>[["s","#2a2140",.07*e,-.06,.465,.022],["s",n.d,.18*e,.15,.32,.1,.04,.05,0,0,-.35*e],["c","#fff3cf",.33*e,.16,-.04,.08,.28,.08,-.3,0,-1*e]])]},...io(.46,.52,.5,.19,n.a,"#fff3cf"),cola:{p:[0,.8,-.86],g:[["c",n.a,0,0,-.36,.24,.9,.2,-Math.PI/2],["r","#8d8797",0,.04,-.92,.28,.22,.26],["s",n.c,0,.2,-.92,.18,.07,.17],...tt(e=>[["c","#fff3cf",.3*e,.04,-.92,.08,.2,.08,0,0,-1.57*e]])]}}},cascarin(n){return{alt:1,cuerpo:{p:[0,.38,0],g:[["e","#fff6e2",0,-.04,0,.3,.3,.29],...Array.from({length:9},(e,t)=>["c","#fff6e2",Math.sin(t*.698)*.25,.22,Math.cos(t*.698)*.24,.1,.16,.06,0,t*.698,0]),...[[.2,.02,.2],[-.24,-.08,.14],[.05,-.2,.24],[-.1,.06,-.26],[.24,-.1,-.12]].map(e=>["s",n.c,...e,.065,.065,.055])]},cabeza:{p:[0,.72,.04],g:[["e",n.a,0,0,0,.25,.23,.24],["e",n.a,0,-.06,.2,.17,.12,.15],["e",n.b,0,-.13,.17,.14,.06,.14],...Pt(.13,.06,.18,.065),...tt(e=>[["s","#2a2140",.05*e,-.01,.34,.016],["c","#fff",.08*e,-.12,.3,.02,.06,.02,Math.PI]]),...Ai(.19,-.05,.16,"#ff9d7a",.045),...[0,1,2].map(e=>["c",n.c,0,.24-e*.07,-.06-e*.1,.05,.14,.07,-.4-e*.5])]},manoI:{p:[.24,.52,.16],g:[["e",n.a,.03,-.02,.06,.04,.04,.09]]},manoD:{p:[-.24,.52,.16],g:[["e",n.a,-.03,-.02,.06,.04,.04,.09]]},pataI:{p:[.13,.14,0],g:[["e",n.a,0,-.08,.05,.09,.07,.14]]},pataD:{p:[-.13,.14,0],g:[["e",n.a,0,-.08,.05,.09,.07,.14]]},cola:{p:[0,.3,-.26],g:[["c",n.a,0,.02,-.1,.08,.26,.08,-1.5]]}}},mordonte(n){return Cm(n,1.5,1)},tiranerax(n){return Cm(n,2.3,1.6,1)},draguin(n){return{alt:1.05,vuela:.12,cuerpo:{p:[0,.42,0],g:[["e",n.a,0,0,0,.25,.28,.24],["e",n.b,0,-.03,.08,.18,.23,.19]]},cabeza:{p:[0,.84,.08],g:[["e",n.a,0,0,0,.27,.25,.25],["e",n.a,0,-.07,.19,.16,.11,.13],...Pt(.14,.04,.19,.068,"#4b1e7a"),...Ai(.2,-.06,.17,"#ff9fb0",.045),...tt(e=>[["s","#2a2140",.045*e,-.04,.315,.015],["c",n.c,.13*e,.27,-.05,.05,.2,.05,-.4,0,-.3*e],["e",n.a,.27*e,.04,-.06,.12,.06,.03,0,.4*e,.5*e]])]},...Xs(.17,.56,-.14,.34,.16,n.c,n.b),manoI:{p:[.2,.5,.1],g:[["e",n.a,.04,-.05,.04,.05,.09,.05]]},manoD:{p:[-.2,.5,.1],g:[["e",n.a,-.04,-.05,.04,.05,.09,.05]]},pataI:{p:[.13,.2,.02],g:[["e",n.a,0,-.08,.04,.09,.1,.13]]},pataD:{p:[-.13,.2,.02],g:[["e",n.a,0,-.08,.04,.09,.1,.13]]},cola:{p:[0,.3,-.2],g:[["c",n.a,0,0,-.18,.1,.42,.09,-1.6],["o",n.c,0,.01,-.42,.1,.03,.12]]}}},dracurion(n){return{alt:2.1,vuela:.35,cuerpo:{p:[0,1,0],g:[["e",n.a,0,0,0,.34,.46,.32],["e",n.b,0,-.08,.1,.24,.34,.25],["e","#f2c14e",0,.2,.08,.32,.22,.28],...tt(e=>[["e","#f2c14e",.38*e,.3,0,.19,.13,.19],["c","#fffdf4",.5*e,.42,0,.055,.22,.055,0,0,-.7*e]])],b:[["o","#7af0ff",0,.2,.37,.08,.1,.05]]},cabeza:{p:[0,1.56,.16],g:[["l",n.a,0,-.2,-.06,.13,.3,.13,.3],["e",n.a,0,0,0,.22,.21,.25],["e",n.a,0,-.07,.24,.13,.1,.18],["e","#f2c14e",0,.11,.02,.22,.12,.24],["c","#f2c14e",0,.12,.28,.05,.2,.05,1.2],...Pt(.12,.02,.18,.045,"#4b1e7a"),...tt(e=>[["s","#2a2140",.04*e,-.03,.41,.016],["c",n.c,.15*e,.2,-.26,.055,.46,.055,-1.1,0,-.3*e]])]},...Xs(.24,1.3,-.2,.95,.36,n.c,n.b),manoI:{p:[.36,1.22,.06],g:[["e",n.a,.06,-.18,.04,.08,.22,.09],["l","#f2c14e",.07,-.32,.06,.1,.14,.1],["s",n.a,.08,-.44,.08,.09]]},manoD:{p:[-.36,1.22,.06],g:[["e",n.a,-.06,-.18,.04,.08,.22,.09],["l","#f2c14e",-.07,-.32,.06,.1,.14,.1],["s",n.a,-.08,-.44,.08,.09]]},pataI:{p:[.17,.64,0],g:[["e",n.a,0,-.12,0,.13,.24,.15],["l","#f2c14e",0,-.36,0,.1,.2,.1],["e",n.a,0,-.52,.08,.11,.08,.18]]},pataD:{p:[-.17,.64,0],g:[["e",n.a,0,-.12,0,.13,.24,.15],["l","#f2c14e",0,-.36,0,.1,.2,.1],["e",n.a,0,-.52,.08,.11,.08,.18]]},cola:{p:[0,.74,-.26],g:[["c",n.a,0,-.06,-.42,.15,1,.13,-1.75],["o",n.c,0,-.14,-.96,.2,.05,.24]]}}},medusarca(n){return{alt:2,vuela:.5,flota:1,cuerpo:{p:[0,1.05,0],g:[["e",n.a,0,.1,0,.56,.42,.56],["e",n.b,0,-.1,0,.5,.18,.5],...Array.from({length:12},(e,t)=>["s",n.c,Math.sin(t*.524)*.49,-.08,Math.cos(t*.524)*.49,.13,.1,.13]),...Pt(.19,.04,.5,.065,"#5a1fa0"),...tt(e=>[["s",n.c,.19*e,.18,.48,.1,.03,.04,0,0,-.3*e]]),...Array.from({length:7},(e,t)=>["c","#f2c14e",Math.sin(t*.898)*.26,.56,Math.cos(t*.898)*.26,.07,t?.26:.44,.07,Math.cos(t*.898)*.3,0,-Math.sin(t*.898)*.3])],b:[["e","#ffe9a8",0,.54,0,.13,.1,.13],...[0,1,2,3,4].map(e=>["s","#ffe9a8",Math.sin(e*1.257+.6)*.43,.28,Math.cos(e*1.257+.6)*.43,.06,.04,.06])]},...Object.fromEntries([0,1,2,3,4,5,6].map(e=>["tent"+e,{p:[Math.sin(e*.898)*.3,.86,Math.cos(e*.898)*.3],g:[["c",e%2?n.c:n.b,0,-.36,0,.09,.8,.09,Math.PI],["e",n.b,0,-.1,0,.1,.14,.1]]}]))}},farolion(n){return{alt:2.1,cuerpo:{p:[0,1,0],g:[["e",n.a,0,0,0,.4,.4,.66],["e",n.b,0,-.1,.14,.32,.32,.54]]},cabeza:{p:[0,1.48,.62],g:[...Array.from({length:11},(e,t)=>["c",t%2?n.c:n.d,Math.sin(t*.571)*.38,Math.cos(t*.571)*.38+.02,-.1,.15,.46,.13,0,0,-t*.571]),["e",n.a,0,0,.02,.32,.3,.28],["e",n.b,0,-.1,.24,.19,.13,.15],["s","#2a2140",0,-.05,.385,.06,.04,.03],...Pt(.15,.06,.24,.055,"#8a5a00"),...tt(e=>[["s",n.c,.15*e,.17,.22,.11,.035,.05,0,0,-.3*e],["e",n.a,.24*e,.28,0,.1,.1,.05]])],b:[["o","#fff6b0",0,.24,.25,.07,.11,.04]]},cola:{p:[0,1.14,-.62],g:[["l",n.a,0,.16,-.16,.06,.48,.06,-.8],["l","#5b4a2a",0,.46,-.36,.16,.05,.16],["c","#5b4a2a",0,.88,-.36,.2,.16,.2],...[0,1,2,3].map(e=>["l","#5b4a2a",Math.sin(e*1.571+.785)*.15,.64,Math.cos(e*1.571+.785)*.15-.36,.015,.34,.015])],b:[["e","#ffe27a",0,.64,-.36,.12,.15,.12],["c","#fffbe0",0,.66,-.36,.06,.2,.06]]},...io(.24,.42,.78,.11,n.a,n.c)}}};function Cm(n,e,t,i){let s=a=>a.map(([o,c,l=0,u=0,h=0,f=1,d=f,g=f,..._])=>[o,c,l*t,u*t,h*t,f*t,d*t,g*t,..._]),r=(a,o,c)=>[a*t,o*t,c*t];return{alt:e,cuerpo:{p:r(0,.74,0),g:s([["e",n.a,0,0,0,.3,.34,.4,-.35],["e",n.b,0,-.07,.1,.22,.27,.32,-.35],...[0,1,2].map(a=>["s",n.c,0,.3-a*.05,-.02-a*.17,.22-a*.03,.05,.05]),...i?[0,1,2,3].map(a=>["c",n.d,0,.42-a*.08,.14-a*.17,.06,.2,.1,-.5]):[]])},cabeza:{p:r(0,1.18,.3),g:s([["e",n.a,0,0,0,.27,.25,.27],["e",n.a,0,-.03,.25,.22,.16,.25],["e",n.a,0,-.2,.18,.19,.08,.25,.25],["e","#a8413a",0,-.14,.2,.17,.07,.2],...tt(a=>[...[0,1,2,3].map(o=>["c","#fffdf4",(.15-o*.03)*a,-.15,.28+o*.06,.026,.08,.026,Math.PI]),["s","#2a2140",.07*a,.06,.47,.02],["s",i?n.d:n.c,.15*a,.16,.16,.1,.05,.08,0,0,-.35*a]]),...Pt(.17,.08,.17,i?.045:.055,"#8a3b00"),...i?tt(a=>[["c",n.d,.16*a,.3,-.06,.07,.24,.07,-.3,0,-.4*a]]):[["e","#fff6e2",0,.17,-.05,.23,.13,.22],...[0,1,2,3,4,5].map(a=>["c","#fff6e2",Math.sin(a*1.047)*.18,.11,Math.cos(a*1.047)*.18-.05,.07,.12,.04,Math.PI,a*1.047])]])},manoI:{p:r(.22,.86,.26),g:s([["e",n.a,.02,-.05,.06,.05,.05,.11,.4],["c","#fffdf4",.02,-.1,.16,.02,.07,.02,2]])},manoD:{p:r(-.22,.86,.26),g:s([["e",n.a,-.02,-.05,.06,.05,.05,.11,.4],["c","#fffdf4",-.02,-.1,.16,.02,.07,.02,2]])},...Object.fromEntries([["pataI",1],["pataD",-1]].map(([a,o])=>[a,{p:r(.2*o,.62,-.06),g:s([["e",n.a,0,-.1,0,.15,.24,.2],["l",n.a,0,-.36,-.03,.07,.26,.07],["e",n.a,0,-.54,.07,.12,.07,.19],...[-1,0,1].map(c=>["c","#fffdf4",c*.06,-.56,.26,.025,.08,.025,1.57])])}])),cola:{p:r(0,.7,-.3),g:s([["c",n.a,0,.04,-.44,.2,1,.18,-1.5],...[0,1].map(a=>["s",n.c,0,.16-a*.04,-.2-a*.24,.14-a*.04,.05,.05])])}}}function io(n,e,t,i,s,r){let a=[["l",s,0,-t*.42,0,i,t*.84,i],["l",r,0,-t+i*.6,.01,i*1.12,i*1.2,i*1.2]];return{pDI:{p:[n,t,e],g:a},pDD:{p:[-n,t,e],g:a},pTI:{p:[n,t,-e],g:a},pTD:{p:[-n,t,-e],g:a}}}function Xs(n,e,t,i,s,r,a){let o=c=>[["e",r,i*.55*c,.08,-.03,i*.6,.025,s,0,.15*c,.2*c],...a?[["e",a,i*.36*c,.06,.07,i*.4,.045,s*.5,0,.1*c,.2*c],...[0,1,2].map(l=>["e",r,i*(.6+l*.2)*c,.1+l*.03,-.2+l*.05,.07,.02,s*.9,0,.25*c])]:[]];return{alaI:{p:[n,e,t],g:o(1)},alaD:{p:[-n,e,t],g:o(-1)}}}function tM(n,e,t,i,s,r){let a=Xs(n,e,t,i,s,r);return{alaI2:a.alaI,alaD2:a.alaD}}var nM={rescoldron:["#b8301f","#ffd9a8"],leviatuno:["#2456a6","#d5e9ff","#15346e"],silvasauro:["#6d5a45","#d2b48c","#4c9a3e","#2c6b31"],cascarin:["#f08a4b","#ffe9c9","#d9573a"],mordonte:["#e0703a","#ffe0b5","#b8432c","#6b2a3a"],tiranerax:["#b5452f","#f7cf9b","#7a2636","#4a2440"],draguin:["#8f7bea","#efe9ff","#4fb8d8"],dracurion:["#6a55cf","#e2dcff","#2f8fc0"],medusarca:["#9a62e6","#efd3ff","#6b38b8"],chivasca:["#e8623a","#ffe9cf"],cabrascua:["#c9402a","#ffe0b8"],narvito:["#4a9be8","#e6f6ff","#2668b8"],narvalor:["#2f6fc4","#dff0ff","#1b4588"],musgopo:["#8a5f49","#d9b493","#63b04a","#3f8a3a"],musgoran:["#74503f","#cfa884","#55a043","#2f7434"],zumbix:["#e8a81c","#fff0b8"],zumbarion:["#d98a10","#ffe58a"],plumeta:["#5cc7bb","#f4fffb","#2c938c"],vendavala:["#2fa39a","#eafff9","#17696b"],guijo:["#a98a6b","#8a6d53","","#7fb24d"],penazor:["#8d7460","#6b5646","","#6f9c45"],medulina:["#b98af0","#f3dcff","#8a55cf"],tiznito:["#3b3148","#251d33"],farolion:["#ffc83d","#fff3cf","#ff7a2f","#ffa22e"]},iM={rescoldron:["#2f3f9e","#cfdcff"],leviatuno:["#b84a80","#ffe2ee","#7a2450"],silvasauro:["#4b5070","#bcc1de","#e39a28","#b86a10"],cascarin:["#5fb3e0","#e9f7ff","#2f78b0"],mordonte:["#4a9bd0","#e0f2ff","#235f94","#1d3d6b"],tiranerax:["#3a6fa8","#cfe4fa","#1f3f73","#14294f"],draguin:["#e87aa0","#fff0f5","#f2b03d"],dracurion:["#c84a78","#ffe0ea","#e0922a"],medusarca:["#3fae86","#d2ffec","#1d7a58"],chivasca:["#4f6fe0","#e4ecff"],cabrascua:["#3a4fb8","#dbe5ff"],narvito:["#f08ab4","#fff0f6","#c04a80"],narvalor:["#d25f93","#ffeaf2","#92305f"],musgopo:["#6b6f8f","#d5d8ea","#f0b03a","#d98a1c"],musgoran:["#555a7c","#c8cce4","#eaa02c","#c97a14"],zumbix:["#59b84a","#eaffd2"],zumbarion:["#3b9a3a","#dcffb0"],plumeta:["#f2a03d","#fff8e8","#c8621c"],vendavala:["#e2602c","#fff2e0","#98300f"],guijo:["#7b8fc4","#5c6ea3","","#e6d15a"],penazor:["#5f6f9f","#454f7a","","#d9c24a"],medulina:["#5fd0a0","#e2fff2","#2c9a72"],tiznito:["#d9d4e6","#b8b0cc"],farolion:["#f4f0ff","#ffffff","#8a6cf0","#a890ff"]},sM={};function Pm(n,e){let t=new nn;if(t.position.set(...n.p),n.g.length){let i=n.G??=Ut(n.g),s=new dt(i,wi);s.castShadow=!0,t.add(s),e||t.add(new dt(i,Rm))}return n.b?.length&&t.add(new dt(n.B??=Ut(n.b),gs)),t}function Zi(n,e){let t=sM[n+!!e]??=(()=>{let[r,a,o=a,c=o]=(e?iM:nM)[n];return eM[n]({a:r,b:a,c:o||a,d:c})})(),i=new nn,s={};for(let r in t)t[r]?.p&&i.add(s[r]=Pm(t[r]));return i.userData={P:s,y0:Object.fromEntries(Object.entries(s).map(([r,a])=>[r,a.position.y])),alt:t.alt,vuela:t.vuela||0,flota:t.flota,salta:t.salta,f:Math.random()*9},i}function _s(n,e,t=0,i=0){let s=n.userData,{P:r,y0:a}=s;e+=s.f;let o=t>.05?11:2.4,c=Math.sin(e*o),l=Math.min(1,t)*.75;if(i){for(let f in r)r[f].rotation.set(0,0,0),r[f].position.y=a[f];n.children.forEach(f=>0),r.cuerpo.scale.set(1+Math.sin(e*1.4)*.02,1+Math.sin(e*1.4)*.04,1),r.cabeza&&(r.cabeza.rotation.x=.45);return}let u=s.vuela?s.vuela+Math.sin(e*2.2)*.07:s.salta&&t>.05?Math.abs(c)*.22:t>.05?Math.abs(c)*.05:0;for(let f in r){let d=r[f],g=f.charCodeAt(f.length-1)===73||f==="alaI2"?1:-1;if(d.position.y=a[f]+u,/^p[DT][ID]$/.test(f))d.rotation.x=Math.sin(e*o+(f==="pDI"||f==="pTD"?0:Math.PI))*l;else if(/^pata/.test(f))d.rotation.x=Math.sin(e*o+(g>0?0:Math.PI))*l;else if(/^mano/.test(f))d.rotation.x=t>.05?Math.sin(e*o+(g>0?Math.PI:0))*l:Math.sin(e*2.4)*.08;else if(/^ala/.test(f))d.rotation.z=s.vuela?Math.sin(e*(s.alt>1.2&&!/2$/.test(f)&&!r.alaI2?9:38)+(/2$/.test(f)?.8:0))*.6*g:t>.05?Math.abs(c)*.9*g:Math.max(0,Math.sin(e*.9)-.8)*3*g;else if(/^aleta/.test(f))d.rotation.y=Math.sin(e*o)*(t>.05?.6:.12)*g;else if(/^tent/.test(f)){let _=+f[4];d.rotation.x=Math.sin(e*2+_)*.22,d.rotation.z=Math.cos(e*1.7+_)*.2}else f==="cola"?d.rotation.y=Math.sin(e*(t>.05?9:3))*.3:f==="cabeza"&&(d.rotation.x=Math.sin(e*1.6)*.05,d.rotation.y=t>.05?0:Math.sin(e*.6)*.22)}let h=Math.sin(e*2.4)*.018;r.cuerpo.scale.set(1-h,1+h,1-h)}function $s(n){let{piel:e="#f2c09a",pelo:t="#5b3324",ropa:i="#ff5a4e",ropa2:s="#ffffff",pan:r="#3a4a78",gorro:a,p:o=0,barba:c,bata:l}=n,u=[[["e",t,0,.13,-.03,.27,.2,.27],["e",t,0,0,-.12,.26,.22,.18],["s",t,.1,.2,.19,.13,.07,.08],["s",t,-.08,.2,.2,.12,.07,.07]],[["e",t,0,.13,-.03,.27,.2,.27],["e",t,0,.02,-.12,.26,.22,.18],["e",t,0,.08,-.36,.1,.1,.12],["c",t,0,-.1,-.42,.1,.36,.1,Math.PI-.2],["s",t,.1,.19,.19,.14,.07,.08]],[["e",t,0,.13,-.03,.28,.2,.27],["e",t,0,-.1,-.12,.28,.34,.17],...tt(g=>[["e",t,.23*g,-.08,.02,.07,.24,.1]]),["s",t,-.09,.19,.19,.15,.07,.08]],Array.from({length:14},(g,_)=>["s",t,Math.sin(_*2.4)*.21,.12+_%4*.055,Math.cos(_*2.4)*.2-.05,.12]),[["e",t,0,.12,-.03,.27,.2,.27],...Array.from({length:7},(g,_)=>["c",t,Math.sin(_*.9-2.7)*.16,.3,Math.cos(_*.9)*.12,.08,.24,.08,Math.cos(_*.9)*.6,0,-Math.sin(_*.9-2.7)*.8])]][o],h={tronco:{p:[0,.62,0],g:[["e",i,0,.06,0,.2,.26,.15],["l",i,0,-.1,0,.175,.2,.135],["e",r,0,-.2,0,.18,.1,.14],["l",s,0,.02,.128,.035,.28,.03],["t",s,0,.27,0,.1,.1,.1,Math.PI/2],...l?[["c",i,0,-.26,0,.3,.6,.26]]:[["e","#7a4632",0,.04,-.17,.15,.18,.09],["s","#ffc83d",0,.04,-.265,.04]]]},cabeza:{p:[0,1.1,0],g:[["e",e,0,.04,0,.25,.24,.235],...tt(g=>[["s",e,.245*g,.02,0,.045,.06,.035]]),...Pt(.09,.035,.185,.036),...Ai(.15,-.04,.19,"#f08a78",.04),["s",e,0,-.01,.225,.025],["s","#a8413a",0,-.075,.218,.045,.014,.02],...u,...c?[["e",t,0,-.14,.12,.17,.16,.12]]:[],...a?[["e",a,0,.19,-.02,.285,.15,.28],["e",a,0,.16,.24,.17,.025,.16],["s",s,0,.22,.25,.06,.05,.03]]:[]]},brI:{p:[.2,.82,0],g:[["e",i,.035,-.08,0,.07,.13,.075,0,0,.2],["l",e,.06,-.24,0,.045,.18,.045],["s",e,.06,-.36,0,.06]]},brD:{p:[-.2,.82,0],g:[["e",i,-.035,-.08,0,.07,.13,.075,0,0,-.2],["l",e,-.06,-.24,0,.045,.18,.045],["s",e,-.06,-.36,0,.06]]},piI:{p:[.09,.42,0],g:[["l",r,0,-.15,0,.075,.3,.08],["e","#fffdf6",0,-.35,.04,.085,.065,.13],["e",i,0,-.39,.04,.09,.03,.135]]},piD:{p:[-.09,.42,0],g:[["l",r,0,-.15,0,.075,.3,.08],["e","#fffdf6",0,-.35,.04,.085,.065,.13],["e",i,0,-.39,.04,.09,.03,.135]]}},f=new nn,d={};for(let g in h)f.add(d[g]=Pm(h[g]));return f.userData={P:d,y0:Object.fromEntries(Object.entries(d).map(([g,_])=>[g,_.position.y])),f:Math.random()*9},f}function Ys(n,e,t=0,i=0,s=0){let{P:r,y0:a,f:o}=n.userData,c=6+t*7,l=Math.min(1,t*1.3)*.95,u=Math.sin(e*c),h=t>.05?Math.abs(Math.cos(e*c))*.05:Math.sin((e+o)*2)*.008;for(let f in r)r[f].position.y=a[f]+(f[0]==="p"?0:h);if(i){r.piI.rotation.x=-.7,r.piD.rotation.x=.5,r.brI.rotation.set(-.4,0,1.1),r.brD.rotation.set(-.4,0,-1.1);return}r.piI.rotation.x=u*l,r.piD.rotation.x=-u*l,r.brI.rotation.set(-u*l*.9,0,.06),r.brD.rotation.set(u*l*.9,0,s?-2.5+Math.sin(e*12)*.35:-.06),r.tronco.rotation.x=t*.12,r.cabeza.rotation.y=t>.05?0:Math.sin((e+o)*.5)*.25}var so=n=>()=>{n|=0,n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},Gl=(n,e)=>{let t=Math.imul(n,374761393)+Math.imul(e,668265263)|0;return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296},Zt=n=>n<=0?0:n>=1?1:n*n*(3-2*n),xs=(n,e,t)=>n+(e-n)*t,Ci=(n,e)=>{let t=Math.floor(n),i=Math.floor(e),s=Zt(n-t),r=Zt(e-i);return xs(xs(Gl(t,i),Gl(t+1,i),s),xs(Gl(t,i+1),Gl(t+1,i+1),s),r)*2-1},Xe={pueblo:[-4,46],faro:[26,74],bosque:[-56,-22],lago:[58,28],volcan:[44,-54],cura:[-15,38],tienda:[8,37],cima:[44,-54],gBosque:[-66,-34],gLago:[40,8],gVolcan:[22,-36]},rM=[[[-4,46],[-6,28],[-4,8],[2,-10],[14,-26],[22,-36],[32,-44]],[[-4,8],[-22,0],[-42,-12],[-56,-22],[-66,-34]],[[-4,8],[16,6],[30,8],[40,8]],[[-4,46],[10,56],[20,66],[26,74]],[[-4,46],[-24,56],[-38,66]]],aM=(n,e,[t,i],[s,r])=>{let a=s-t,o=r-i,c=Math.max(0,Math.min(1,((n-t)*a+(e-i)*o)/(a*a+o*o)));return Math.hypot(n-t-a*c,e-i-o*c)},Zs=(n,e)=>{let t=99;for(let i of rM)for(let s=1;s<i.length;s++)t=Math.min(t,aM(n,e,i[s-1],i[s]));return t},Ht=(n,e,t)=>Math.hypot(n-t[0],e-t[1]);function Et(n,e){let t=Math.hypot(n,e*1.02)+Ci(n*.03+7,e*.03)*11,i=Zt((106-t)/30),s=-3.4+i*5.4+i*(Ci(n*.035,e*.035)*1.9+Ci(n*.09,e*.09)*.5),r=Ht(n,e,Xe.volcan);if(r<50){s+=21*Math.pow(Zt(1-r/50),1.15)+Ci(n*.14,e*.14)*1.1*Zt(1-r/50);let a=Zt((11-r)/4);s=xs(s,20.5,a)}s-=6.4*Zt(1-Ht(n,e,Xe.lago)/24);for(let[a,o,c]of[[Xe.pueblo,23,2.6],[Xe.faro,8,2.4],[Xe.gBosque,6,2.6],[Xe.gLago,5,2.2],[Xe.gVolcan,5,5.4]]){let l=Zt((o+9-Ht(n,e,a))/9);l&&(s=xs(s,c,l))}if(s<.75&&i>.5){let a=Zt((4.5-Zs(n,e))/2.5);a&&(s=xs(s,.75,a))}return s}function qr(n,e){return Ht(n,e,Xe.pueblo)<25?"pueblo":Ht(n,e,Xe.volcan)<44?"volcan":Ht(n,e,Xe.lago)<29?"lago":Ht(n,e,Xe.bosque)<38?"bosque":Et(n,e)<1.25||Ht(n,e,Xe.faro)<15?"playa":"pradera"}var sn=n=>new Ue(n),bn={arena:sn("#f3dda3"),hier:sn("#7cc653"),hier2:sn("#58ad4a"),bos:sn("#3f8f45"),bos2:sn("#2f7a42"),roca:sn("#8a7268"),roca2:sn("#5f4d52"),cam:sn("#e2c48c"),lava:sn("#4a3a44"),fondo:sn("#c9c08a"),plaza:sn("#e6d6b4")},Xn=new Ue;function oM(n,e,t,i){let s=Ci(n*.16,e*.16)*.5+.5,r=Ci(n*.6,e*.6)*.5+.5;Xn.copy(bn.hier).lerp(bn.hier2,s*.8+r*.2),Xn.lerp(Xn.clone().copy(bn.bos).lerp(bn.bos2,s),Zt((42-Ht(n,e,Xe.bosque))/12));let a=Ht(n,e,Xe.volcan);Xn.lerp(Xn.clone().copy(bn.roca).lerp(bn.roca2,s),Zt((45-a+s*6)/12)),Xn.lerp(bn.lava,Zt((20-a)/10)*.8),Xn.lerp(bn.arena,Zt((1.45-t+(s-.5)*.5)/.55)),i>.75&&a>40&&Xn.lerp(bn.roca,Zt((i-.75)*3)*.7);let o=Zs(n,e);return Xn.lerp(bn.cam,Zt((2.1-o+(r-.5)*.9)/.8)*(t>.3?.92:0)),Xn.lerp(bn.plaza,Zt((8-Ht(n,e,Xe.pueblo)+(r-.5))/.8)),t<0&&Xn.lerp(bn.fondo,.5),Xn}var Hl=new Map,tf=(n,e)=>(Math.floor(n/6)+100)*1e3+Math.floor(e/6)+100,Im=(n,e,t)=>{for(let i=-1;i<2;i++)for(let s=-1;s<2;s++){let r=tf(n+i*6,e+s*6);(Hl.get(r)||Hl.set(r,[]).get(r)).push([n,e,t])}};function ql(n,e=.35){let t=Hl.get(tf(n.x,n.z));if(t)for(let[i,s,r]of t){let a=n.x-i,o=n.z-s,c=Math.hypot(a,o),l=r+e;c<l&&c>1e-4&&(n.x=i+a/c*l,n.z=s+o/c*l)}return n}var Xl=(n,e,t=.6)=>!(Hl.get(tf(n,e))||[]).some(([i,s,r])=>Math.hypot(i-n,s-e)<r+t),Qh={value:0},Lm=(n,e)=>(n.onBeforeCompile=t=>{t.uniforms.uT=Qh,t.vertexShader=`uniform float uT;
`+t.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = position; { vec4 q = instanceMatrix * vec4(0.,0.,0.,1.); float w = max(0., position.y) * ${e}; transformed.x += sin(uT * 1.7 + q.x * .5 + q.z * .3) * w; transformed.z += cos(uT * 1.3 + q.x * .3) * w * .6; }`)},n),ef=Lm(wi.clone(),".018"),Wl=Lm(new ls({vertexColors:!0,side:Dn}),".28");{let n=Wl.onBeforeCompile;Wl.onBeforeCompile=e=>{n(e),e.fragmentShader=e.fragmentShader.replace("#include <normal_fragment_begin>",Ye.normal_fragment_begin.replace("gl_FrontFacing ? 1.0 : - 1.0","1.0"))}}var Dm={roble:Ut([["k","#7a5236",0,.8,0,.2,1.8,.2],["e","#3f9a46",0,2.6,0,1.25,1.1,1.25],["e","#54b04f",.5,3.2,.2,.9,.75,.9],["e","#4aa54b",-.65,2.9,.3,.8,.7,.8],["e","#6cc25a",-.1,3.6,-.1,.7,.5,.7]]),pino:Ut([["k","#6a4530",0,.6,0,.2,1.4,.2],["c","#2c7a48",0,1.9,0,1.25,1.7,1.25],["c","#358a50",0,2.8,0,1,1.5,1],["c","#429a58",0,3.7,0,.7,1.4,.7]]),palma:Ut([["k","#a87a4c",.1,.8,0,.16,1.7,.16,0,0,-.12],["k","#b88a58",.36,2.3,0,.13,1.6,.13,0,0,-.22],...[0,1,2,3,4,5,6].map(n=>["e",n%2?"#5fb548":"#4aa045",.55+Math.sin(n*.898)*.75,2.98,Math.cos(n*.898)*.75,.26+Math.abs(Math.sin(n*.898))*.5,.07,.26+Math.abs(Math.cos(n*.898))*.5,Math.cos(n*.898)*.4,0,-Math.sin(n*.898)*.4]),["s","#7a4a2c",.62,2.85,.15,.13],["s","#7a4a2c",.42,2.85,-.1,.13]]),seco:Ut([["k","#4a3a40",0,1,0,.17,2,.17,0,0,.1],["k","#4a3a40",.35,1.8,0,.08,1.1,.08,0,0,-.8],["k","#4a3a40",-.45,1.7,.1,.07,.9,.07,.2,0,.9]]),roca:Ut([["r","#94817a",0,.3,0,.8,.6,.7,.3,.5],["r","#7d6b66",.55,.15,.3,.4,.35,.4,1]]),arb:Ut([["s","#4aa54b",0,.3,0,.55,.45,.55],["s","#5fb955",.35,.25,.2,.38,.33,.38],["s","#ff8fa8",.1,.7,.25,.08],["s","#ff8fa8",-.25,.55,.3,.08],["s","#ff8fa8",.5,.5,.4,.07]]),seta:Ut([["k","#fff3e0",0,.2,0,.1,.4,.1],["e","#e0524a",0,.42,0,.3,.18,.3],["s","#fff",.1,.55,.14,.05],["s","#fff",-.13,.54,.05,.05],["s","#fff",0,.53,-.17,.05]])};function Nm(){let n=new Kt,e=[],t=[],i=[];for(let s=0;s<6;s++){let r=s*1.05,a=.16+s%3*.05,o=Math.sin(r)*a,c=Math.cos(r)*a,l=.055,u=.34+s%3*.1,h=Math.cos(r)*l,f=-Math.sin(r)*l;e.push(o-h,0,c-f,o+h,0,c+f,o*1.7,u,c*1.7);for(let d=0;d<3;d++){i.push(0,1,0);let g=d===2?1.12:.74;t.push(g,g,g)}}return n.setAttribute("position",new ht(e,3)),n.setAttribute("color",new ht(t,3)),n.setAttribute("normal",new ht(i,3)),n}var Jh=(n,e,t=[])=>[["b",e,0,1.3,0,4.4,2.6,3.8],["b","#8d7b6c",0,.15,0,4.6,.4,4],["p",n,0,3.5,0,4.1,2,3.6],["b","#6f4a34",0,.95,1.9,1,1.8,.12],["s","#ffc83d",.32,.95,1.98,.06],["b","#fff",-1.4,1.5,1.88,.95,.95,.1],["b","#fff",1.4,1.5,1.88,.95,.95,.1],["b","#8a5d42",-1.4,.93,1.98,1.05,.2,.25],["b","#8a5d42",1.4,.93,1.98,1.05,.2,.25],...[-1.7,-1.4,-1.1,1.1,1.4,1.7].map((i,s)=>["s",["#ff7a8a","#ffd84d","#ff9f5a"][s%3],i,1.08,2.02,.12]),["b","#8d7b6c",1.2,3.9,-.6,.55,1.4,.55],...t],Kh=[["b","#ffe9a8",-1.4,1.5,1.92,.75,.75,.08],["b","#ffe9a8",1.4,1.5,1.92,.75,.75,.08]];function nf(n,e="#2a2140",t="#fffdf6"){let i=document.createElement("canvas"),s=i.getContext("2d"),r='700 44px "Baloo 2", system-ui, sans-serif';s.font=r;let a=Math.ceil(s.measureText(n).width)+44;i.width=a,i.height=72,s.font=r,s.fillStyle=t,s.beginPath(),s.roundRect(2,2,a-4,68,30),s.fill(),s.fillStyle=e,s.textBaseline="middle",s.textAlign="center",s.fillText(n,a/2,39);let o=new Pa(i);o.colorSpace=mn;let c=new Ca(new Nr({map:o,depthWrite:!1}));return c.scale.set(a/72*.5,.5,1),c}var js={a:{value:sn("#4fb4e8")},b:{value:sn("#d5f1f2")}},Um=()=>{let n=new dt(new qi(330,24,12),new In({uniforms:{a:js.a,b:js.b},side:$t,depthWrite:!1,fog:!1,vertexShader:"varying float h;void main(){h=normalize(position).y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform vec3 a,b;varying float h;void main(){gl_FragColor=vec4(mix(b,a,smoothstep(-.02,.5,h)),1.);
#include <colorspace_fragment>
}`}));return n.renderOrder=-1,n};function Fm(n,e){let t=new Xi("#e2f6ff","#9a8f6a",1.7),i=new $i("#fff0d0",2.5);i.castShadow=!0,i.shadow.mapSize.set(1536,1536);let s=i.shadow.camera;return s.left=s.bottom=-e,s.right=s.top=e,s.near=1,s.far=120,i.shadow.bias=-6e-4,i.shadow.normalBias=.04,n.add(t,i,i.target),{hemi:t,sol:i}}function Om(){let n=new yi;n.fog=new Rr("#d5f1f2",60,190);let{hemi:e,sol:t}=Fm(n,26),i=Um();n.add(i);let s=so(77),r=60,a=40,o=new ls({vertexColors:!0});for(let U=-2;U<2;U++)for(let B=-2;B<2;B++){let D=new Wi(r,r,a,a).rotateX(-Math.PI/2).translate(U*r+r/2,0,B*r+r/2),$=D.attributes.position,k=new Float32Array($.count*3),X=D.attributes.normal;for(let te=0;te<$.count;te++){let Ce=$.getX(te),j=$.getZ(te),oe=Et(Ce,j),xe=Et(Ce+.8,j)-oe,Re=Et(Ce,j+.8)-oe,he=1/Math.hypot(xe,.8,Re);$.setY(te,oe),X.setXYZ(te,-xe*he,.8*he,-Re*he);let Fe=oM(Ce,j,oe,Math.hypot(xe,Re)/.8);k.set([Fe.r,Fe.g,Fe.b],te*3)}D.setAttribute("color",new Vt(k,3)),D.computeBoundingSphere();let re=new dt(D,o);re.receiveShadow=!0,n.add(re)}{let U=new Wi(440,440,176,176).rotateX(-Math.PI/2),B=U.attributes.position,D=new Float32Array(B.count);for(let X=0;X<B.count;X++)D[X]=Math.hypot(B.getX(X),B.getZ(X))>135?4:-Et(B.getX(X),B.getZ(X));U.setAttribute("d",new Vt(D,1));let $=new In({transparent:!0,fog:!0,uniforms:{...Ll.clone(ve.fog),uT:Qh,luz:{value:1}},vertexShader:`attribute float d;uniform float uT;varying float D;varying vec2 P;
#include <fog_pars_vertex>
void main(){D=d;P=position.xz;vec3 q=position;q.y+=sin(uT*1.1+P.x*.25)*.05+cos(uT*.9+P.y*.3)*.05;vec4 mvPosition=modelViewMatrix*vec4(q,1.);gl_Position=projectionMatrix*mvPosition;
#include <fog_vertex>
}`,fragmentShader:`uniform float uT,luz;varying float D;varying vec2 P;
#include <fog_pars_fragment>
void main(){float o=sin(P.x*.7+uT)*.5+sin(P.y*.9-uT*.8+P.x*.3)*.5;vec3 c=mix(vec3(.27,.78,.8),vec3(.06,.4,.68),smoothstep(.1,3.,D));c+=smoothstep(.82,.9,sin(P.x*.55+o*1.4+uT*.5)*sin(P.y*.6-o+uT*.35))*.12;float f=smoothstep(.34,.2,D+sin(uT*1.4+P.x*.4+P.y*.3)*.09+o*.04);c=mix(c,vec3(1.),f*.85);gl_FragColor=vec4(c*luz,mix(.62,.93,smoothstep(0.,1.6,D))+f*.3);
#include <colorspace_fragment>
#include <fog_fragment>
}`}),k=new dt(U,$);k.position.y=0,n.add(k),n.userData.agua=$}let c=(U,B,D,$=0,k,X)=>{let re=new nn,te=Et(B,D),Ce=new dt(Ut(U),wi);Ce.castShadow=Ce.receiveShadow=!0,re.add(Ce),X&&re.add(new dt(Ut(X),gs)),re.position.set(B,te,D),re.rotation.y=$,n.add(re);let j=Math.cos($),oe=Math.sin($);for(let[xe,Re,he]of k||[])Im(B+xe*j+Re*oe,D-xe*oe+Re*j,he);return re},l=[[-1.3,-.9,1.35],[1.3,-.9,1.35],[-1.3,.9,1.35],[1.3,.9,1.35],[0,0,1.6],[0,.9,1.2]],u=(U,B,D,$=0)=>{let k=nf(B);k.position.set(0,D,$),k.scale.multiplyScalar(1.7),U.add(k)};u(c(Jh("#ff6f8a","#fff6ea",[["e","#fff",0,3.1,1.95,.5,.5,.1],["b","#ff4f6e",0,3.1,2.05,.56,.18,.1],["b","#ff4f6e",0,3.1,2.05,.18,.56,.1]]),...Xe.cura,.5,l,Kh),"Casa de curas",5.4),u(c(Jh("#3f8fd0","#fff1d6",[...[-2,-1,0,1,2].map(U=>["b",U%2?"#fff":"#3f8fd0",U*.85,2.35,2.35,.85,.1,1.1,.35])]),...Xe.tienda,-.5,l,Kh),"Tienda",5.4);for(let[U,B,D,$,k]of[["#e0913f","#fbe8cf",-23,48,1.4],["#6aa84f","#fff6e4",-14,61,2.7],["#9a74c9","#fdeedd",14,49,-1.6]])c(Jh(U,B),D,$,k,l,Kh);c([["l","#cfc3ae",0,.25,0,1.7,.5,1.7],["l","#69c9e0",0,.47,0,1.45,.1,1.45],["k","#cfc3ae",0,.9,0,.3,1.4,.3],["l","#cfc3ae",0,1.6,0,.7,.14,.7],["l","#5b4a2a",0,1.75,0,.3,.12,.3],["c","#5b4a2a",0,2.65,0,.38,.3,.38]],...Xe.pueblo,0,[[0,0,1.75]],[["e","#ffd95a",0,2.15,0,.26,.36,.26]]);let h=c([["k","#fffaf0",0,3,0,2,6,2],["k","#e8553f",0,7,0,1.55,2.2,1.55],["k","#fffaf0",0,9,0,1.25,2,1.25],["l","#5b4a5e",0,10.1,0,1.5,.25,1.5],["l","#5b4a5e",0,12,0,1.1,.15,1.1],["c","#e8553f",0,12.7,0,1.3,1.3,1.3],...[0,1,2,3,4,5].map(U=>["l","#5b4a5e",Math.sin(U*1.047)*.95,11.1,Math.cos(U*1.047)*.95,.05,1.9,.05]),["b","#6f4a34",0,1,1.9,1.1,2,.4],["b","#8fd4e8",0,4.2,1.72,.6,.8,.3]],...Xe.faro,-2.6,[[0,0,2.2]]);u(h,"Faro",14.4);let f=new dt(Ut([["e","#ffd95a",0,11.1,0,.55,.75,.55],["e","#fffbe0",0,11,0,.3,.45,.3]]),gs),d=new dt(new Os(5,46,20,1,!0).rotateX(-Math.PI/2).translate(0,0,23),new Wn({color:"#ffe9a0",transparent:!0,opacity:.16,side:Dn,depthWrite:!1,fog:!1}));d.position.y=11.1,h.add(f,d),f.visible=d.visible=!1;for(let[U,B]of[[-10,47],[2,51],[-7,34],[2,38],[-6,20],[-4,4],[12,58],[-28,-4],[22,6],[8,-20],[-46,-15]])c([["k","#5b4a5e",0,1.1,0,.09,2.2,.09],["l","#5b4a5e",0,2.25,0,.22,.08,.22],["c","#5b4a5e",0,2.8,0,.27,.25,.27]],U,B,0,[[0,0,.15]],[["e","#ffe27a",0,2.48,0,.17,.2,.17]]);c([["e","#b8573a",0,.3,0,.8,.45,1.9],["e","#7a4632",0,.5,0,.62,.32,1.6],["b","#d8a26a",0,.6,.3,1.3,.1,.3]],-44,74,.8,[[0,0,1]]);for(let[U,B]of[["gBosque","#4fc25a"],["gLago","#4aa8f0"],["gVolcan","#ff6a2f"]])for(let D=0;D<5;D++){let $=D*1.257+.6,k=Xe[U][0]+Math.sin($)*5.4,X=Xe[U][1]+Math.cos($)*5.4;c([["b","#b9ad9c",0,.9,0,.7,1.9,.6,.04,D,.05],["b","#a3968a",0,.1,0,1,.3,.9]],k,X,$,[[0,0,.5]],[["o",B,0,2.3,0,.16,.3,.16]])}let g={},_=(U,B,D,$,k)=>{let X=U+"|"+Math.floor(B/40)+"|"+Math.floor(D/40);(g[X]||=[]).push([B,Et(B,D),D,$,k])},m=(U,B,D)=>Zs(U,B)<D+1.4||Ht(U,B,Xe.pueblo)<21||Ht(U,B,Xe.faro)<6||Ht(U,B,Xe.gBosque)<8||Ht(U,B,Xe.gLago)<8||Ht(U,B,Xe.gVolcan)<8||Ht(U,B,Xe.volcan)<13||!Xl(U,B,D);for(let U=0;U<2600;U++){let B=(s()-.5)*220,D=(s()-.5)*220;if(Et(B,D)<.5)continue;let k=qr(B,D),X=s(),re=.8+s()*.55,te=null,Ce=.4;k==="bosque"?te=X<.3?"pino":X<.52?"roble":X<.6?"seta":X<.68?"arb":0:k==="pradera"?te=X<.055?"roble":X<.1?"arb":X<.12?"roca":X<.14?"pino":0:k==="playa"?te=X<.16?"palma":X<.19?"roca":0:k==="volcan"?te=X<.09?"roca":X<.14?"seco":0:k==="lago"&&(te=X<.06?"roble":X<.13?"arb":X<.16?"roca":0),te&&(Ce=te==="roca"?.75*re:te==="seta"||te==="arb"?.3:.35,!m(B,D,te==="roble"||te==="pino"?1:Ce)&&(_(te,B,D,re,s()*6.3),Im(B,D,Ce)))}let p=new Gt,v=new Ue;for(let U in g){let B=U.split("|")[0],D=new Pn(Dm[B],B==="roca"?wi:ef,g[U].length);g[U].forEach(([$,k,X,re,te],Ce)=>{p.position.set($,k-.06,X),p.rotation.set(0,te,0),p.scale.setScalar(re),p.updateMatrix(),D.setMatrixAt(Ce,p.matrix),D.setColorAt(Ce,v.setHSL(.1,.1,.86+te%1*.14))}),D.castShadow=!0,D.computeBoundingSphere(),n.add(D)}let E=Nm(),T=[],A={},b=Ut([["s","#fff",0,.3,0,.075,.04,.075],["s","#ffc83d",0,.33,0,.035],["l","#4b9a45",0,.14,0,.012,.28,.012]]);for(let U=0;U<26e3;U++){let B=(s()-.5)*214,D=(s()-.5)*214,$=Et(B,D);if($<1.3||Zs(B,D)<1.9||Ht(B,D,Xe.pueblo)<9||Ht(B,D,Xe.volcan)<40||Ci(B*.08+40,D*.08)<-.25)continue;let k=Math.floor(B/18)+"|"+Math.floor(D/18);(A[k]||=[]).push([B,$,D,s()])}let x=["#ffffff","#ffb3c8","#ffe27a","#b9a2ff"];for(let U in A){let B=A[U],D=B.filter(k=>k[3]>.955),$=new Pn(E,Wl,B.length);if(B.forEach(([k,X,re,te],Ce)=>{p.position.set(k,X-.03,re),p.rotation.set(0,te*20,0),p.scale.setScalar(.8+te*.7),p.updateMatrix(),$.setMatrixAt(Ce,p.matrix),$.setColorAt(Ce,v.copy(Ht(k,re,Xe.bosque)<38?bn.bos:bn.hier).multiplyScalar(1.02+te*7%1*.24))}),$.receiveShadow=!0,$.computeBoundingSphere(),n.add($),T.push($),D.length){let k=new Pn(b,ef,D.length);D.forEach(([X,re,te,Ce],j)=>{p.position.set(X+.3,re,te),p.scale.setScalar(1.2),p.updateMatrix(),k.setMatrixAt(j,p.matrix),k.setColorAt(j,v.set(x[Math.floor(Ce*1e4)%4]))}),k.computeBoundingSphere(),n.add(k),T.push(k)}}let S=new Wn({color:"#ffffff",fog:!1,transparent:!0,opacity:.93}),P=Ut([["e","#fff",0,0,0,9,3,5],["e","#fff",7,-.6,1,6,2.2,4],["e","#fff",-7,-.7,0,6,2,4],["e","#fff",1,2.4,0,5.4,2.6,4]]),C=new Pn(P,S,14),z=Array.from({length:14},()=>[s()*400-200,48+s()*26,s()*400-200,.7+s()*.9]);C.frustumCulled=!1,n.add(C);let V=new Pn(new qi(1,10,8),new ls({color:"#cfc4cc",transparent:!0,opacity:.6}),12);V.frustumCulled=!1,n.add(V);let F={d:["#4fb4e8","#d5f1f2","#fff0d0","#e2f6ff","#9a8f6a",2.5,1.7],o:["#5b78c9","#ffc79a","#ffc084","#ffe6d2","#9a8468",2.4,1.75],n:["#18265e","#40599a","#a9c0ff","#8fa4e8","#5a5a8c",1.5,1.75]},W={};for(let U in F)W[U]=F[U].map(B=>typeof B=="string"?sn(B):B);return{e:n,sol:t,faro:U=>{f.visible=d.visible=U},act(U,B,D){Qh.value=U%1e3;let $=[["o",0],["d",.1],["d",.66],["o",.75],["n",.82],["n",.94],["o",1]],k=1;for(;$[k][1]<D;)k++;let X=(D-$[k-1][1])/($[k][1]-$[k-1][1]),re=W[$[k-1][0]],te=W[$[k][0]];js.a.value.lerpColors(re[0],te[0],X),js.b.value.lerpColors(re[1],te[1],X),n.fog.color.copy(js.b.value),t.color.lerpColors(re[2],te[2],X),e.color.lerpColors(re[3],te[3],X),e.groundColor.lerpColors(re[4],te[4],X),t.intensity=xs(re[5],te[5],X),e.intensity=xs(re[6],te[6],X),n.userData.agua.uniforms.luz.value=t.intensity/2.5*.55+.45,S.color.copy(js.b.value).lerp(t.color,.6);let Ce=D*5,j=26/768;t.target.position.set(Math.round(B.x/j)*j,B.y,Math.round(B.z/j)*j),t.position.copy(t.target.position).add(cM.set(Math.cos(Ce)*22,34,20+Math.sin(Ce)*6)),i.position.set(B.x,0,B.z);for(let oe of T)oe.visible=Math.hypot(oe.boundingSphere.center.x-B.x,oe.boundingSphere.center.z-B.z)<58;d.rotation.y=U*.5,z.forEach(([oe,xe,Re,he],Fe)=>{p.position.set((oe+U*1.1+200)%400-200,xe,Re),p.rotation.set(0,Fe,0),p.scale.setScalar(he),p.updateMatrix(),C.setMatrixAt(Fe,p.matrix)}),C.instanceMatrix.needsUpdate=!0;for(let oe=0;oe<12;oe++){let xe=(U*.06+oe/12)%1;p.position.set(Xe.volcan[0]+7+xe*9+Math.sin(oe*9)*1.4,20+xe*24,Xe.volcan[1]-7+Math.cos(oe*5)*1.4),p.scale.setScalar((.6+xe*3.4)*Math.min(1,(1-xe)*4)),p.updateMatrix(),V.setMatrixAt(oe,p.matrix)}V.instanceMatrix.needsUpdate=!0}}}var cM=new L;function Bm(n){let e=new yi,t=so(n.length*91);e.add(Um()),e.fog=new Rr(js.b.value,30,95);let{sol:i}=Fm(e,13);i.position.set(-9,20,11);let s={pradera:["#7cc653","#58ad4a",["roble","arb","roble","pino"]],pueblo:["#e6d6b4","#c9d08a",["roble","arb"]],bosque:["#3f8f45","#2f7a42",["pino","roble","pino","seta"]],lago:["#6cc06a","#58ad4a",["arb","roble","roca"]],playa:["#f3dda3","#e6c98a",["palma","palma","roca"]],volcan:["#8a7268","#5f4d52",["roca","seco","roca"]]}[n]||["#7cc653","#58ad4a",["roble"]],r=new Da(95,72,0).rotateX(-Math.PI/2),a=new Wi(150,150,70,70).rotateX(-Math.PI/2),o=a.attributes.position,c=new Float32Array(o.count*3),l=sn(s[0]),u=sn(s[1]),h=new Ue;r.dispose();for(let _=0;_<o.count;_++){let m=o.getX(_),p=o.getZ(_),v=Math.hypot(m,p);o.setY(_,Zt((v-13)/40)*(5+Ci(m*.07,p*.07)*5)),h.lerpColors(l,u,Ci(m*.22,p*.22)*.5+.5),v<7.5&&h.lerp(sn(n==="volcan"?"#a08a7c":"#eddca8"),.45),c.set([h.r,h.g,h.b],_*3)}a.setAttribute("color",new Vt(c,3)),a.computeVertexNormals();let f=new dt(a,new ls({vertexColors:!0}));f.receiveShadow=!0,e.add(f);let d=new Gt,g={};for(let _=0;_<90;_++){let m=t()*6.283,p=11+t()*30,v=Math.sin(m)*p,E=Math.cos(m)*p;E>5&&Math.abs(v)<15||(g[s[2][_%s[2].length]]||=[]).push([v,Zt((p-13)/40)*(5+Ci(v*.07,E*.07)*5),E,.9+t()*.7,m*7])}for(let _ in g){let m=new Pn(Dm[_],_==="roca"?wi:ef,g[_].length);g[_].forEach(([p,v,E,T,A],b)=>{d.position.set(p,v-.1,E),d.rotation.set(0,A,0),d.scale.setScalar(T),d.updateMatrix(),m.setMatrixAt(b,d.matrix)}),m.castShadow=!0,e.add(m)}if(n!=="volcan"&&n!=="playa"&&n!=="pueblo"){let _=Nm(),m=new Pn(_,Wl,700),p=new Ue;for(let v=0;v<700;v++){let E=t()*6.283,T=7.5+t()*14,A=Math.sin(E)*T,b=Math.cos(E)*T;d.position.set(A,Zt((T-13)/40)*5,b),d.rotation.set(0,E*9,0),d.scale.setScalar(.9+t()*.6),d.updateMatrix(),m.setMatrixAt(v,d.matrix),m.setColorAt(v,p.copy(l).multiplyScalar(1+t()*.2))}e.add(m)}return{e,sol:i}}var $l={Neutro:"#8d8797",Brasa:"#f0532d",Marea:"#2a8fe0",Brote:"#3fa446",Chispa:"#e0a800",Roca:"#a0713f",Viento:"#35a9a0"},lM={Brasa:["Brote"],Marea:["Brasa","Roca"],Brote:["Marea","Roca"],Chispa:["Marea","Viento"],Roca:["Brasa","Viento","Chispa"],Viento:["Brote"],Neutro:[]},uM={Brasa:["Marea","Roca","Brasa"],Marea:["Brote","Marea"],Brote:["Brasa","Viento","Brote"],Chispa:["Chispa","Roca","Brote"],Roca:["Roca","Marea","Brote"],Viento:["Roca","Chispa"],Neutro:["Roca"]},Yl=(n,e)=>lM[n].includes(e)?2:uM[n].includes(e)?.5:1,pt={topetazo:{n:"Topetazo",t:"Neutro",p:40,ac:100,u:35,d:"Un golpe sencillo."},embestida:{n:"Embestida",t:"Neutro",p:70,ac:90,u:15,d:"Golpe fuerte que a veces falla."},bufido:{n:"Bufido",t:"Neutro",p:0,ac:100,u:25,ef:["baja","atq",1],d:"Baja el ataque del rival."},coraza:{n:"Coraza",t:"Neutro",p:0,ac:0,u:20,ef:["sube","def",1],d:"Sube tu defensa."},brio:{n:"Br\xEDo",t:"Neutro",p:0,ac:0,u:20,ef:["sube","atq",1],d:"Sube tu ataque."},arrullo:{n:"Arrullo",t:"Neutro",p:0,ac:70,u:12,ef:["estado","sue\xF1o",1],d:"Duerme al rival."},respiro:{n:"Respiro",t:"Neutro",p:0,ac:0,u:8,ef:["cura",.5],d:"Recupera la mitad de la vida."},ascua:{n:"Chisporroteo",t:"Brasa",p:40,ac:100,u:25,ef:["estado","quemado",.1],d:"Puede quemar."},cornada:{n:"Cornada ardiente",t:"Brasa",p:65,ac:95,u:15,ef:["estado","quemado",.15],d:"Puede quemar."},hoguera:{n:"Gran hoguera",t:"Brasa",p:95,ac:85,u:6,ef:["estado","quemado",.3],d:"Muy potente. Quema a menudo."},salpicon:{n:"Salpic\xF3n",t:"Marea",p:40,ac:100,u:25,d:"Un chorro de agua."},resaca:{n:"Resaca",t:"Marea",p:65,ac:95,u:15,ef:["baja","vel",.3],d:"Puede frenar al rival."},marejada:{n:"Marejada",t:"Marea",p:92,ac:87,u:6,d:"Una ola enorme."},hojazo:{n:"Hojazo",t:"Brote",p:40,ac:100,u:25,d:"Una hoja afilada."},raices:{n:"Ra\xEDces ladronas",t:"Brote",p:55,ac:100,u:12,ef:["drena",.5],d:"Te cura la mitad del da\xF1o."},bosque:{n:"Bosque furioso",t:"Brote",p:90,ac:88,u:6,d:"Todo el bosque ataca."},calambre:{n:"Calambre",t:"Chispa",p:40,ac:100,u:25,ef:["estado","paralizado",.1],d:"Puede paralizar."},descarga:{n:"Latigazo el\xE9ctrico",t:"Chispa",p:65,ac:95,u:14,ef:["estado","paralizado",.2],d:"Puede paralizar."},tormenta:{n:"Torment\xF3n",t:"Chispa",p:95,ac:80,u:6,ef:["estado","paralizado",.3],d:"Muy potente, falla m\xE1s."},pedrada:{n:"Pedrada",t:"Roca",p:45,ac:95,u:25,d:"Lanza un pedrusco."},alud:{n:"Alud",t:"Roca",p:75,ac:90,u:12,d:"Una avalancha de rocas."},soplido:{n:"Soplido",t:"Viento",p:40,ac:100,u:25,d:"Una racha de aire."},picado:{n:"Picado",t:"Viento",p:62,ac:95,u:15,ef:["critico"],d:"Da golpes cr\xEDticos a menudo."},vendaval:{n:"Vendaval",t:"Viento",p:90,ac:86,u:6,d:"Un viento que lo arrasa todo."}},qe={chivasca:{n:"Chivasca",t:"Brasa",b:[52,58,48,62],r:.3,x:64,evo:["cabrascua",14],d:"Cabrita con dos ascuas por cuernos. Cuando se enfada, echan chispas.",m:[[1,"topetazo"],[1,"bufido"],[5,"ascua"],[9,"brio"],[13,"cornada"],[20,"embestida"],[26,"hoguera"]]},cabrascua:{n:"Cabrascua",t:"Brasa",b:[70,86,64,84],r:.1,x:142,d:"Sus cuernos alumbran la monta\xF1a de noche. Trepa por paredes imposibles.",evo:["rescoldron",26],m:[[1,"topetazo"],[1,"ascua"],[13,"cornada"],[20,"embestida"],[26,"hoguera"]]},narvito:{n:"Narvito",t:"Marea",b:[58,52,54,48],r:.3,x:64,evo:["narvalor",14],d:"Se desliza por la arena sobre la barriga. El cuerno le zumba cuando va a llover.",m:[[1,"topetazo"],[1,"coraza"],[5,"salpicon"],[9,"arrullo"],[13,"resaca"],[20,"embestida"],[26,"marejada"]]},narvalor:{n:"Narvalor",t:"Marea",b:[88,76,76,62],r:.1,x:142,d:"Protege las barcas perdidas en la bruma gui\xE1ndolas con su cuerno.",evo:["leviatuno",26],m:[[1,"topetazo"],[1,"salpicon"],[13,"resaca"],[20,"embestida"],[26,"marejada"]]},musgopo:{n:"Musgopo",t:"Brote",b:[54,52,60,40],r:.3,x:64,evo:["musgoran",14],d:"Topillo con un gorro de musgo. Si lo riegas, le sale una flor.",m:[[1,"topetazo"],[1,"coraza"],[5,"hojazo"],[9,"respiro"],[13,"raices"],[20,"embestida"],[26,"bosque"]]},musgoran:{n:"Musgor\xE1n",t:"Brote",b:[84,78,88,48],r:.1,x:142,d:"Lleva un jard\xEDn entero a la espalda y excava t\xFAneles de una punta a otra de la isla.",evo:["silvasauro",26],m:[[1,"topetazo"],[1,"hojazo"],[13,"raices"],[20,"embestida"],[26,"bosque"]]},zumbix:{n:"Zumbix",t:"Chispa",b:[40,52,42,66],r:.5,x:56,evo:["zumbarion",13],d:"Guarda la electricidad de las tormentas en la bombilla de su cola.",m:[[1,"topetazo"],[4,"calambre"],[8,"brio"],[12,"descarga"],[24,"tormenta"]]},zumbarion:{n:"Zumbari\xF3n",t:"Chispa",b:[64,84,66,92],r:.15,x:136,d:"Cuando bate las cuatro alas, se apagan las farolas del pueblo.",m:[[1,"topetazo"],[1,"calambre"],[12,"descarga"],[18,"picado"],[24,"tormenta"]]},plumeta:{n:"Plumeta",t:"Viento",b:[42,48,42,58],r:.6,x:50,evo:["vendavala",12],d:"Tan redonda que el viento la hace rodar. No parece importarle.",m:[[1,"topetazo"],[3,"soplido"],[7,"bufido"],[11,"picado"],[23,"vendaval"]]},vendavala:{n:"Vendavala",t:"Viento",b:[68,78,64,90],r:.18,x:132,d:"Anuncia los cambios de tiempo con un canto que se oye en toda la isla.",m:[[1,"topetazo"],[1,"soplido"],[11,"picado"],[17,"embestida"],[23,"vendaval"]]},guijo:{n:"Guijo",t:"Roca",b:[46,54,74,24],r:.5,x:58,evo:["penazor",15],d:"Duerme como una piedra. De hecho, es una piedra.",m:[[1,"topetazo"],[3,"coraza"],[6,"pedrada"],[14,"alud"],[20,"embestida"]]},penazor:{n:"Pe\xF1azor",t:"Roca",b:[76,88,108,36],r:.12,x:140,d:"Los cristales de su espalda crecen un dedo cada cien a\xF1os.",m:[[1,"topetazo"],[1,"pedrada"],[14,"alud"],[20,"embestida"],[24,"brio"]]},medulina:{n:"Medulina",t:"Marea",b:[60,56,48,50],r:.4,x:66,d:"Flota sobre la orilla al atardecer. Su luz arrulla a quien la mira.",evoCon:["perla","medusarca"],m:[[1,"salpicon"],[5,"arrullo"],[10,"calambre"],[14,"resaca"],[22,"marejada"]]},tiznito:{n:"Tiznito",t:"Brasa",b:[46,66,40,68],r:.4,x:68,d:"Una bola de holl\xEDn con mal genio que vive en las grietas calientes.",m:[[1,"topetazo"],[4,"ascua"],[9,"bufido"],[15,"cornada"],[24,"hoguera"]]},rescoldron:{n:"Rescoldr\xF3n",t:"Brasa",b:[90,110,86,104],r:.05,x:220,d:"Drag\xF3n de cuernos ardientes. Sus alas de lava encienden las nubes al amanecer.",m:[[1,"topetazo"],[1,"ascua"],[13,"cornada"],[20,"embestida"],[26,"hoguera"],[34,"vendaval"]]},leviatuno:{n:"Leviatuno",t:"Marea",b:[112,98,98,78],r:.05,x:220,d:"Plesiosaurio de cuerno dorado. Los marineros lo confunden con una isla.",m:[[1,"topetazo"],[1,"salpicon"],[13,"resaca"],[20,"embestida"],[26,"marejada"],[34,"respiro"]]},silvasauro:{n:"Silvasauro",t:"Brote",b:[108,100,114,56],r:.05,x:220,d:"Dinosaurio acorazado con un bosque a cuestas. Un golpe de su maza tumba un roble.",m:[[1,"topetazo"],[1,"hojazo"],[13,"raices"],[20,"embestida"],[26,"bosque"],[34,"alud"]]},cascarin:{n:"Cascar\xEDn",t:"Roca",b:[48,60,46,50],r:.35,x:62,evo:["mordonte",12],d:"Dinosaurio que no se decide a salir del huevo. Muerde todo lo que se mueve.",m:[[1,"topetazo"],[1,"bufido"],[6,"pedrada"],[11,"embestida"],[16,"alud"]]},mordonte:{n:"Mordonte",t:"Roca",b:[70,84,64,66],r:.14,x:140,evo:["tiranerax",24],d:"Ya no cabe en el huevo, pero lleva un trozo de c\xE1scara en la cabeza.",m:[[1,"topetazo"],[1,"pedrada"],[11,"embestida"],[16,"alud"],[22,"brio"]]},tiranerax:{n:"Tiranerax",t:"Roca",b:[96,118,90,78],r:.05,x:225,d:"El suelo tiembla dos minutos antes de que aparezca. Aprov\xE9chalos.",m:[[1,"pedrada"],[1,"embestida"],[16,"alud"],[22,"brio"],[30,"cornada"]]},draguin:{n:"Dragu\xEDn",t:"Viento",b:[50,58,50,62],r:.25,x:72,evo:["dracurion",20],d:"Cr\xEDa de drag\xF3n que a\xFAn no sabe volar recto. Aterriza siempre de barriga.",m:[[1,"topetazo"],[4,"soplido"],[9,"ascua"],[13,"picado"],[23,"vendaval"]]},dracurion:{n:"Dracuri\xF3n",t:"Viento",b:[88,100,82,100],r:.08,x:200,d:"Guerrero alado del cielo. Lleva una armadura que nadie le ha visto ponerse.",m:[[1,"soplido"],[1,"ascua"],[13,"picado"],[20,"embestida"],[23,"vendaval"],[30,"hoguera"]]},medusarca:{n:"Medusarca",t:"Marea",b:[92,86,78,76],r:.1,x:150,d:"La reina de las mareas. Su corona brilla con la luz de la luna llena.",m:[[1,"salpicon"],[1,"arrullo"],[10,"calambre"],[14,"resaca"],[22,"marejada"],[28,"descarga"]]},farolion:{n:"Faroli\xF3n",t:"Chispa",b:[92,92,84,88],r:.06,x:260,d:"Dicen que encendi\xF3 el primer farol de la isla. Casi nadie lo ha visto.",m:[[1,"descarga"],[1,"embestida"],[1,"respiro"],[1,"vendaval"],[28,"tormenta"]]}},ro=Object.keys(qe),sf=["chivasca","narvito","musgopo"],Js={pradera:{n:"Pradera del Soplo",nv:[2,4],sp:["plumeta","plumeta","zumbix","guijo","cascarin"],ra:"draguin"},bosque:{n:"Bosque Musgoso",nv:[5,9],sp:["musgopo","zumbix","zumbix","cascarin","plumeta"],ra:"draguin"},lago:{n:"Lago Espejo",nv:[6,10],sp:["narvito","medulina","zumbix"],ra:"narvalor"},playa:{n:"Playa del Faro",nv:[3,7],sp:["medulina","narvito","plumeta","cascarin"],ra:"draguin"},volcan:{n:"Monte Rescoldo",nv:[9,14],sp:["tiznito","guijo","tiznito","chivasca","draguin"],ra:"mordonte"},pueblo:{n:"Villa Candil"}},nt={candil:{n:"Candil",c:40,d:"Para capturar brumos salvajes.",f:1},candilon:{n:"Gran candil",c:110,d:"Captura mucho mejor.",f:2},baya:{n:"Baya dulce",c:40,d:"Recupera 30 de vida.",v:30},bayon:{n:"Baya dorada",c:120,d:"Recupera 90 de vida y quita el estado.",v:90,e:1},cebo:{n:"Cebo de miel",c:150,d:"Durante tres minutos salen m\xE1s criaturas raras.",cebo:180},perla:{n:"Perla de luna",c:0,d:"Algunas criaturas evolucionan al tocarla.",evo:1},tonico:{n:"T\xF3nico",c:400,d:"Sube un nivel al momento.",nivel:1},colmillo:{n:"Colmillo de rex",c:350,d:"Amuleto: m\xE1s ataque.",am:"atq"},escama:{n:"Escama antigua",c:350,d:"Amuleto: m\xE1s defensa.",am:"def"},pluma:{n:"Pluma veloz",c:350,d:"Amuleto: m\xE1s velocidad.",am:"vel"},trebol:{n:"Tr\xE9bol sanador",c:500,d:"Amuleto: cura un poco cada turno.",am:"cura"}},Ri=n=>Math.floor(.75*n*n*n),it=n=>{let e=nt[n.ob]?.am,t=qe[n.e],i=n.nv,s=n.iv,r=(a,o)=>Math.floor((Math.floor((2*t.b[a]+s[a])*i/100)+5)*(e===o?1.15:1));return{ps:Math.floor((2*t.b[0]+s[0])*i/72)+i+14,atq:r(1,"atq"),def:r(2,"def"),vel:r(3,"vel")}},zm=(n,e)=>{let t=[];for(let[i,s]of qe[n].m)i<=e&&!t.includes(s)&&t.push(s);return t.slice(-4)};function li(n,e,t=Math.random,i){let s={e:n,nv:e,iv:[0,1,2,3].map(()=>Math.floor(t()*24)),raro:i??t()<.025,exp:Ri(e),est:null,id:Math.random().toString(36).slice(2,9)};return s.m=zm(n,e).map(r=>({m:r,u:pt[r].u})),s.ps=it(s).ps,s}var Xr=n=>(n.ps=it(n).ps,n.est=null,n.sue=0,n.m.forEach(e=>e.u=pt[e.m].u),n),_t=n=>n.mote||qe[n.e].n;function $r(n){if(!n||!Object.hasOwn(qe,n.e))return null;let e=(s,r,a)=>Math.max(r,Math.min(a,Math.floor(+s)||r)),t=e(n.nv,1,100),i={e:n.e,nv:t,iv:[0,1,2,3].map(s=>e(n.iv?.[s],0,23)),raro:!!n.raro,exp:Ri(t),est:null,id:Math.random().toString(36).slice(2,9)};return i.m=(Array.isArray(n.m)?n.m:[]).filter(s=>s&&Object.hasOwn(pt,s.m)).slice(0,4).map(s=>({m:s.m,u:pt[s.m].u})),i.m.length||(i.m=zm(i.e,t).map(s=>({m:s,u:pt[s].u}))),Object.hasOwn(nt,n.ob)&&nt[n.ob].am&&(i.ob=n.ob),typeof n.mote=="string"&&n.mote&&(i.mote=n.mote.slice(0,12)),i.ps=it(i).ps,i}var Le=n=>document.querySelector(n),Ji=n=>String(n).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]);var Qs=n=>`<span class="ti" style="background:${$l[n]}">${n}</span>`,af=(n,e)=>{let t=Math.max(0,n/e*100);return`<span class="vi"><i class="${t<22?"b":t<50?"m":""}" style="width:${t}%"></i></span>`},ao,Yr,jl,rf={};function er(n,e){let t=n+(e?"*":"");if(rf[t])return rf[t];if(!ao){ao=new qs({antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),ao.setSize(200,200),Yr=new yi,jl=new kt(24,1,.1,60),Yr.add(new Xi("#eef8ff","#a98",1.9));let l=new $i("#fff3dd",2.4);l.position.set(-3,5,6),Yr.add(l)}let i=Zi(n,e),s=i.userData;_s(i,.4-s.f),i.rotation.y=.5,Yr.add(i);let r=new Hn().setFromObject(i),a=r.getCenter(new L),o=r.getSize(new L),c=Math.max(o.x,o.y)*2.75;return jl.position.set(a.x,a.y+c*.12,a.z+c),jl.lookAt(a),ao.render(Yr,jl),Yr.remove(i),rf[t]=ao.domElement.toDataURL()}var jr=(n,e,t="")=>`<img class="${t}" src="${er(n,e)}" alt="">`,Nt=null,of=!1;var Zl="",vn=(n,e,t,i="triangle",s=.1,r=n)=>{let a=Nt.createOscillator(),o=Nt.createGain(),c=Nt.currentTime+e;a.type=i,a.frequency.setValueAtTime(n,c),a.frequency.exponentialRampToValueAtTime(Math.max(20,r),c+t),o.gain.setValueAtTime(0,c),o.gain.linearRampToValueAtTime(s,c+.01),o.gain.exponentialRampToValueAtTime(1e-4,c+t),a.connect(o).connect(Nt.destination),a.start(c),a.stop(c+t+.02)},km=(n,e,t)=>{let i=Nt.createBuffer(1,Nt.sampleRate*n,Nt.sampleRate),s=i.getChannelData(0);for(let c=0;c<s.length;c++)s[c]=(Math.random()*2-1)*(1-c/s.length)**2;let r=Nt.createBufferSource(),a=Nt.createBiquadFilter(),o=Nt.createGain();r.buffer=i,a.type="lowpass",a.frequency.value=t,o.gain.value=e,r.connect(a).connect(o).connect(Nt.destination),r.start()},hM={toque:()=>vn(660,0,.07,"sine",.07),golpe:()=>{km(.18,.35,1400),vn(150,0,.16,"square",.07,60)},fuerte:()=>{km(.3,.5,2200),vn(190,0,.26,"square",.09,45)},magia:()=>[520,700,930].forEach((n,e)=>vn(n,e*.05,.2,"sine",.06,n*1.3)),fallo:()=>vn(300,0,.25,"sine",.08,150),cura:()=>[523,659,784,1047].forEach((n,e)=>vn(n,e*.09,.3,"sine",.08)),nivel:()=>[523,659,784,1047,1319].forEach((n,e)=>vn(n,e*.08,.28,"triangle",.1)),captura:()=>[392,523,659,784,659,1047].forEach((n,e)=>vn(n,e*.12,.3,"triangle",.1)),tic:()=>vn(880,0,.09,"square",.04),cae:()=>vn(420,0,.6,"triangle",.11,70),alerta:()=>[784,1175].forEach((n,e)=>vn(n,e*.09,.16,"square",.06)),cosa:()=>[784,988,1319].forEach((n,e)=>vn(n,e*.06,.2,"sine",.09)),salto:()=>vn(280,0,.18,"sine",.07,560)},$e=n=>{if(Nt&&!of&&Nt.state==="running")try{hM[n]()}catch{}},Kl=()=>{try{Nt??=new(window.AudioContext||window.webkitAudioContext),Nt.state!=="running"&&Nt.resume()}catch{}},cf=n=>{of=n},Vm={mundo:[.36,[0,4,7,9,7,4,2,-1,0,4,7,12,11,7,9,-99],[0,0,5,7]],lucha:[.17,[0,7,3,7,10,7,3,7,0,8,3,8,12,10,8,7],[0,0,-4,-2]]},fM=0,Ks=0,oo=n=>{Zl=n};setInterval(()=>{if(!Nt||of||document.hidden||Nt.state!=="running"||!Vm[Zl]){Ks=0;return}(!Ks||Ks<Nt.currentTime)&&(Ks=Nt.currentTime+.05);let[n,e,t]=Vm[Zl];for(;Ks<Nt.currentTime+.5;){let i=fM++%64,s=t[Math.floor(i/16)],r=e[i%16],a=Ks-Nt.currentTime;r>-99&&(Zl==="lucha"||Math.random()<.72)&&vn(392*2**((r+s)/12),a,n*1.7,"sine",.022),i%4===0&&vn(98*2**((s+(i%8?7:0))/12),a,n*3,"triangle",.035),Ks+=n}},200);function lt(n){let e=document.createElement("p");for(e.textContent=n,Le("#avi").append(e);Le("#avi").children.length>3;)Le("#avi").firstChild.remove();setTimeout(()=>e.remove(),3200)}async function It(n,...e){let t=Le("#dia");t.querySelector("b").textContent=n,t.querySelector("b").hidden=!n,t.hidden=!1;for(let i of e)t.querySelector("span").textContent=i,await new Promise(s=>{let r=Date.now();t.onclick=()=>{Date.now()-r>180&&($e("toque"),s())}});t.hidden=!0}var Jl=null;function Qe(n,e,{txt:t="",cls:i="",fijo:s=!1}={}){return new Promise(r=>{Jl?.(-1);let a=Le("#hoja"),o=Le("#ops");a.querySelector("h2").textContent=n,a.querySelector("p").textContent=t,a.querySelector("p").hidden=!t,o.className=i,o.innerHTML=e.map((u,h)=>u.html?`<div>${u.html}</div>`:`<button data-i="${h}" class="${u.pr?"pr":""}" ${u.no?"disabled":""}>${u.img||""}<span>${u.t}${u.s?`<small>${u.s}</small>`:""}</span>${u.d?`<em>${u.d}</em>`:""}</button>`).join("");let c=u=>{Jl=null,a.hidden=!0,o.onclick=a.onclick=null,r(u)};Jl=c;let l=a.querySelector("header button");l.hidden=s,l.onclick=()=>c(-1),o.onclick=u=>{let h=u.target.closest("[data-i]");h&&($e("toque"),c(+h.dataset.i))},a.onclick=u=>{u.target===a&&!s&&c(-1)},a.hidden=!1,o.scrollTop=0})}var Gm=()=>Jl?.(-1);async function co(n,e,t,i=12,s){let r={x:e},a=Qe(n,[{html:`<input id="campo" maxlength="${i}" autocomplete="off" autocapitalize="${s?"characters":"words"}" value="${Ji(e)}">`},{t:"Aceptar",pr:1}],{txt:t});return Le("#campo").oninput=c=>r.x=c.target.value,await a<0?null:r.x.trim()}var ui=(n,e={})=>{let t=it(n);return{img:jr(n.e,n.raro),t:`${Ji(_t(n))}${n.raro?" \u2726":""}`,s:`${Qs(qe[n.e].t)}${n.est?" \xB7 "+n.est:""}${af(n.ps,t.ps)}`,d:`Nv. ${n.nv}<br>${n.ps}/${t.ps}`,...e}};async function lo(n,e){let t=Le("#evo"),i=_t(n),s=n.ps/it(n).ps;t.innerHTML=`${jr(n.e,n.raro,"p")}<p>\xA1${Ji(i)} est\xE1 evolucionando!</p>`,t.hidden=!1,$e("magia"),await new Promise(r=>setTimeout(r,2600)),n.e=e,n.ps=Math.max(1,Math.round(it(n).ps*s)),t.innerHTML=`${jr(n.e,n.raro)}<p>\xA1Ahora es ${Ji(qe[e].n)}!</p><button>Seguir</button>`,$e("captura"),await new Promise(r=>t.querySelector("button").onclick=r),t.hidden=!0}var vs=async n=>{Le("#fun").classList.add("v"),await new Promise(e=>setTimeout(e,320)),await n(),Le("#fun").classList.remove("v")};var Hm=()=>({atq:0,def:0,vel:0}),lf=n=>n>=0?(2+n)/2:2/(2-n),uf=(n,e,t,i=Math.random)=>({tipo:n,rnd:i,fin:null,huidas:0,pend:[],lados:[e,t].map((s,r)=>({nom:s.nom,eq:s.eq,i:Math.max(0,s.eq.findIndex(a=>a.ps>0)),et:Hm(),part:new Set,k:r}))}),Ke=(n,e)=>n.lados[e].eq[n.lados[e].i],Zr=(n,e)=>it(Ke(n,e)).vel*lf(n.lados[e].et.vel)*(Ke(n,e).est==="paralizado"?.5:1);function Wm(n,e,t,i=1){let s=Ke(n,e),r=Ke(n,1-e),a=pt[t];if(!a.p)return{v:0,ef:1};let o=Yl(a.t,qe[r.e].t),c=it(s).atq*lf(n.lados[e].et.atq)*(s.est==="quemado"?.6:1),l=it(r).def*lf(n.lados[1-e].et.def);return{ef:o,v:Math.max(1,Math.floor(((2*s.nv/5+2)*a.p*c/l/50+2)*(a.t===qe[s.e].t?1.5:1)*o*i))}}function qm(n,e,t=1){let i=Ke(n,e),s=Ke(n,1-e),r=i.m.map((o,c)=>({i:c,m:o})).filter(o=>o.m.u>0);if(!r.length)return{k:"mov",i:-1};let a=null;for(let o of r){let c=pt[o.m.m],l=Wm(n,e,o.m.m).v*c.ac/100;if(c.p)l=Math.min(l,s.ps*1.1);else{let u=c.ef[0];l=u==="cura"?i.ps<it(i).ps*.4?s.ps*.8:0:u==="estado"?s.est?0:it(s).ps*.22:u==="sube"?n.lados[e].et[c.ef[1]]<2?it(s).ps*.13:0:n.lados[1-e].et[c.ef[1]]>-2?it(s).ps*.1:0}l*=1+(n.rnd()-.5)*(1.5-t),(!a||l>a.v)&&(a={v:l,i:o.i})}return{k:"mov",i:a.i}}function hf(n,e,t){let i=[],s=_=>i.push({t:"msg",x:_}),r=[e,t],a=_=>_t(Ke(n,_))+(_&&n.tipo==="salvaje"?" salvaje":"");n.lados[0].part.add(Ke(n,0).id);let o=(_,m,p={})=>{let v=Ke(n,_);v.ps=Math.max(0,Math.min(it(v).ps,v.ps+m)),i.push({t:"vida",s:_,ps:v.ps,max:it(v).ps,d:m,...p})},c=_=>Ke(n,_).ps>0?!1:(i.push({t:"cae",s:_}),s(`${a(_)} no puede seguir.`),Ke(n,_).est=null,_===1&&n.tipo!=="duelo"&&l(),!0),l=()=>{let _=Ke(n,1),m=qe[_.e].x*_.nv/5*(n.tipo==="entrenador"?1.4:1);for(let p of n.lados[0].eq){if(p.ps<=0)continue;let v=Math.floor(m*(n.lados[0].part.has(p.id)?1:.5));u(p,v,n.lados[0].part.has(p.id))}n.lados[0].part.clear()},u=(_,m,p)=>{let v=_.nv;for(_.exp+=m,p&&(s(`${_t(_)} gana ${m} de experiencia.`),i.push({t:"exp",id:_.id,nv:_.nv,exp:_.exp}));_.nv<60&&_.exp>=Ri(_.nv+1);){let E=it(_).ps;_.nv++,_.ps+=it(_).ps-E,i.push({t:"nivel",id:_.id,nv:_.nv,ps:_.ps,max:it(_).ps}),s(`\xA1${_t(_)} sube al nivel ${_.nv}!`);for(let[T,A]of qe[_.e].m)T===_.nv&&!_.m.some(b=>b.m===A)&&(_.m.length<4?(_.m.push({m:A,u:pt[A].u}),s(`\xA1${_t(_)} aprende ${pt[A].n}!`)):n.pend.push({id:_.id,m:A}))}v!==_.nv&&qe[_.e].evo&&_.nv>=qe[_.e].evo[1]&&(n.evo=[...new Set([...n.evo||[],_.id])])},h=_=>{let m=Ke(n,_),p=1-_;if(m.ps<=0||Ke(n,p).ps<=0)return;if(m.est==="sue\xF1o"){if(--m.sue>0){s(`${a(_)} est\xE1 durmiendo.`);return}m.est=null,i.push({t:"estado",s:_,e:null}),s(`\xA1${a(_)} se despierta!`)}if(m.est==="paralizado"&&n.rnd()<.25){s(`${a(_)} est\xE1 paralizado y no se mueve.`);return}let v=r[_].i>=0?m.m[r[_].i]:null,E=v&&v.u>0?v.m:"topetazo",T=pt[E];if(v&&v.u>0&&v.u--,s(`${a(_)} usa ${T.n}.`),T.ac&&n.rnd()*100>T.ac){i.push({t:"falla",s:_}),s("\xA1Pero falla!");return}i.push({t:"mov",s:_,m:E});let A=0;if(T.p){let x=n.rnd()<(T.ef?.[0]==="critico"?.25:.06),S=Wm(n,_,E,(.86+n.rnd()*.14)*(x?1.5:1));A=Math.min(S.v,Ke(n,p).ps),o(p,-S.v,{ef:S.ef,cr:x}),x&&s("\xA1Golpe cr\xEDtico!"),S.ef>1&&s("\xA1Es muy eficaz!"),S.ef<1&&s("No es muy eficaz.")}let b=T.ef;if(b){if(b[0]==="drena"&&A)o(_,Math.max(1,Math.floor(A*b[1])));else if(b[0]==="cura")o(_,Math.floor(it(m).ps*b[1])),s(`${a(_)} recupera vida.`);else if(b[0]==="sube"||b[0]==="baja"){let x=b[0]==="sube"?_:p,S={atq:"El ataque",def:"La defensa",vel:"La velocidad"}[b[1]],P=n.lados[x].et,C=b[0]==="sube"?1:-1;Ke(n,x).ps>0&&(b[2]>=1||n.rnd()<b[2])&&(Math.abs(P[b[1]]+C)>4?s(`${S} de ${a(x)} ya no puede cambiar m\xE1s.`):(P[b[1]]+=C,i.push({t:"etapa",s:x,d:C}),s(`${S} de ${a(x)} ${C>0?"sube":"baja"}.`)))}else if(b[0]==="estado"){let x=Ke(n,p);x.ps>0&&n.rnd()<b[2]&&(x.est?T.p||s("No tiene efecto."):b[1]==="quemado"&&qe[x.e].t==="Brasa"||(x.est=b[1],b[1]==="sue\xF1o"&&(x.sue=2+Math.floor(n.rnd()*2)),i.push({t:"estado",s:p,e:b[1]}),s(`${a(p)} ${{sue\u00F1o:"se ha dormido",quemado:"se ha quemado",paralizado:"est\xE1 paralizado"}[b[1]]}.`)))}}c(p)};for(let _ of[0,1]){let m=r[_];if(m.k==="huir"){if(n.tipo==="duelo")return n.fin={g:1-_,rinde:1},s(`${n.lados[_].nom} se retira del duelo.`),i.push({t:"fin"}),i;if(n.huidas++,Zr(n,0)>=Zr(n,1)||n.rnd()<.45+.2*n.huidas)return s("\xA1Has escapado!"),n.fin={huida:1},i.push({t:"fin"}),i;s("\xA1No consigues escapar!")}if(m.k==="cambia"&&Jr(n,_,m.i,i),m.k==="cosa"){let p=nt[m.c];if(p.f){let v=Ke(n,1),E=it(v).ps,T=Math.min(.95,(1-.6*v.ps/E)*qe[v.e].r*1.75*p.f*(v.est?1.5:1)),A=n.rnd()<T;if(i.push({t:"candil",c:m.c,n:A?3:Math.min(2,Math.floor(n.rnd()*1.6+T*1.6)),si:A}),A)return s(`\xA1${qe[v.e].n} ya es de tu equipo!`),n.fin={g:0,captura:v},l(),i.push({t:"fin"}),i;s("\xA1Se ha escapado del candil!")}else{let v=n.lados[_].eq[m.i??n.lados[_].i],E=v===Ke(n,_),T=Math.min(p.v,it(v).ps-v.ps);s(`${n.lados[_].nom} usa ${p.n}.`),p.e&&(v.est=null,E&&i.push({t:"estado",s:_,e:null})),E?o(_,T):v.ps+=T}}}let f=Zr(n,0)===Zr(n,1)?n.rnd()<.5:Zr(n,0)>Zr(n,1),d=f?[0,1]:[1,0];for(let _ of d)r[_].k==="mov"&&h(_);for(let _ of d){let m=Ke(n,_);m.ps>0&&m.est==="quemado"&&Ke(n,1-_).ps>0&&(s(`${a(_)} sufre por la quemadura.`),o(_,-Math.max(1,Math.floor(it(m).ps/14))),c(_))}for(let _ of d){let m=Ke(n,_);m.ps>0&&nt[m.ob]?.am==="cura"&&m.ps<it(m).ps&&Ke(n,1-_).ps>0&&(s(`El tr\xE9bol cura a ${a(_)}.`),o(_,Math.ceil(it(m).ps/16)))}let g=_=>n.lados[_].eq.some(m=>m.ps>0);return g(1)?g(0)||(n.fin={g:1}):n.fin={g:0},n.fin&&i.push({t:"fin"}),i}function Jr(n,e,t,i=[]){let s=n.lados[e];if(!s.eq[t]||s.eq[t].ps<=0)return i;Ke(n,e).ps>0&&i.push({t:"msg",x:`\xA1Vuelve, ${_t(Ke(n,e))}!`}),s.i=t,s.et=Hm(),e||s.part.add(s.eq[t].id);let r=s.eq[t];return i.push({t:"sale",s:e,i:t,b:{e:r.e,nv:r.nv,raro:r.raro,mote:r.mote,ps:r.ps,max:it(r).ps,est:r.est,exp:r.exp,id:r.id}}),i.push({t:"msg",x:`${s.nom}: \xA1adelante, ${_t(r)}!`}),i}var pM={},$n=[new L(-1.9,0,2.3),new L(1.9,0,-2.3)],hi=new kt(40,1,.1,400),ea=new L,Kr=new Gt,Zm=new Ue,Ae=null,Ms=[],fo={v:1},Qr=n=>new Promise(e=>Ms.push({s:n,f:e})),mM=()=>{for(let n of Ms)n.m&&(n.s=0)},ta=n=>new Promise(e=>Ms.push({s:n,f:e,m:1})),fi=(n,e)=>new Promise(t=>Ms.push({s:n,t:n,fn:e,f:t})),gM=()=>{let n=new nn;return n.add(new dt(Ut([["l","#5b4a2a",0,.06,0,.2,.08,.2],["c","#5b4a2a",0,.56,0,.24,.2,.24],["t","#5b4a2a",0,.7,0,.08,.08,.08],...[0,1,2,3].map(e=>["l","#5b4a2a",Math.sin(e*1.571)*.17,.28,Math.cos(e*1.571)*.17,.02,.4,.02])]),wi),new dt(Ut([["e","#ffe27a",0,.27,0,.13,.17,.13]]),gs)),n},Jm=(n,e,t)=>{if(!Ae)return;e*=fo.v;for(let l of Ms.slice())l.s-=e,l.fn&&l.fn(Math.min(1,1-Math.max(0,l.s)/l.t)),l.s<=0&&(Ms.splice(Ms.indexOf(l),1),l.f());let i=innerWidth/innerHeight;hi.aspect=i;let s=i<1;hi.fov=s?46:34;let r=Math.sin(t*.25)*.35,a=s?1.12:1;s?hi.setViewOffset(innerWidth,innerHeight,0,innerHeight*.155,innerWidth,innerHeight):hi.setViewOffset(innerWidth,innerHeight,innerWidth*.1,0,innerWidth,innerHeight);let o=Math.max(...[0,1].map(l=>Ae.g[l]?.userData.alt||1)),c=1+Math.max(0,o-1.3)*.32;hi.position.set((-4.4+r)*a*c,(3.7+o*.2)*c,9.2*a*c),hi.lookAt(.1,.75+o*.12,0),Ae.tem>0&&(Ae.tem-=e,hi.position.x+=Math.sin(t*70)*Ae.tem*.5,hi.position.y+=Math.cos(t*83)*Ae.tem*.4),hi.updateProjectionMatrix();for(let l of[0,1]){let u=Ae.g[l];if(u){_s(u,t,Ae.an[l],Ae.B&&Ke(Ae.B,l)?.est==="sue\xF1o");let h=Ae.off[l];u.position.copy($n[l]).add(h)}Ae.pe[l]&&Ys(Ae.pe[l],t)}for(let l=0;l<90;l++){let u=Ae.par[l];u.v>0?(u.v-=e,u.p.addScaledVector(u.d,e),u.d.y-=u.gr*e,Kr.scale.setScalar(Math.max(0,u.t*Math.min(1,u.v*3)))):Kr.scale.setScalar(0),Kr.position.copy(u.p),Kr.rotation.set(u.v*5,u.v*7,0),Kr.updateMatrix(),Ae.pm.setMatrixAt(l,Kr.matrix)}Ae.pm.instanceMatrix.needsUpdate=!0,n.render(Ae.e,hi)};function Pi(n,e,t=14,i=3,s=6,r=.16){for(let a of Ae.par)if(!(a.v>0)){if(!t--)break;a.p.copy(n),a.d.set((Math.random()-.5)*i*2,Math.random()*i,(Math.random()-.5)*i*2),a.v=.4+Math.random()*.5,a.t=r*(.6+Math.random()*.8),a.gr=s,Ae.pm.setColorAt(Ae.par.indexOf(a),Zm.set(Array.isArray(e)?e[Math.floor(Math.random()*e.length)]:e))}Ae.pm.instanceColor.needsUpdate=!0}var Xm={Neutro:["#fff","#ffe9c9"],Brasa:["#ff7a1a","#ffd95a","#ff4a1a"],Marea:["#4ab8ff","#d8f4ff","#2a8fe0"],Brote:["#5fc24a","#b8e86a","#2f8a3a"],Chispa:["#fff07a","#ffc400","#fff"],Roca:["#a08468","#6b5646","#c9b49a"],Viento:["#d8fff8","#8fe0d8","#fff"]},Ii=n=>$n[n].clone().add(new L(0,(Ae.g[n]?.userData.alt||1)*.55+(Ae.g[n]?.userData.vuela||0),0));function ho(n,e){Ae.g[n]&&Ae.e.remove(Ae.g[n]);let t=Ae.g[n]=Zi(e.e,e.raro);return t.rotation.y=Math.atan2($n[1-n].x-$n[n].x,$n[1-n].z-$n[n].z)+(n?.25:-.1),Ae.off[n].set(0,0,0),Ae.e.add(t),fi(.35,i=>t.scale.setScalar(.05+.95*i*(1+Math.sin(i*Math.PI)*.25)))}function uo(n){let e=Ke(Ae.B,n),t=it(e),i=Ri(e.nv),s=Ri(e.nv+1);Le("#f"+n).innerHTML=`<u><span>${Ji(_t(e))}${e.raro?" \u2726":""}</span><span>Nv. ${e.nv}</span></u>${af(e.ps,t.ps)}<u><small>${e.est||qe[e.e].t}</small><small>${n?"\u25CF".repeat(Ae.B.lados[1].eq.filter(r=>r.ps>0).length):`${e.ps} / ${t.ps}`}</small></u>${n||Ae.B.tipo==="duelo"?"":`<span class="vi ex"><i style="width:${Math.max(0,Math.min(100,(e.exp-i)/(s-i)*100))}%"></i></span>`}`}var $m=(n,e,t)=>{let i=Le(`#f${n} .vi i`),s=e/t*100;i&&(i.style.width=s+"%",i.className=s<22?"b":s<50?"m":"",n||(Le("#f0 u:nth-of-type(2) small:last-child").textContent=`${e} / ${t}`))},ys=n=>{Le("#pan").classList.add("txt"),Le("#msg").textContent=n};async function na(n){let e=Ae.B;for(let t of n){if(!Ae)return;let i=t.s;if(t.t==="msg")ys(t.x),await ta(.55+t.x.length*.021);else if(t.t==="mov"){let s=pt[t.m],r=Xm[s.t],a=$n[1-i].clone().sub($n[i]);if($e(s.p?"magia":"cura"),!s.p)Pi(Ii(s.ef[0]==="sube"||s.ef[0]==="cura"?i:1-i),r,16,2,-1),await fi(.45,o=>{Ae.off[i].y=Math.sin(o*Math.PI)*.4});else if(s.t==="Neutro"||s.ef?.[0]==="critico")await fi(.3,o=>{Ae.off[i].copy(a).multiplyScalar(o*o*.72),Ae.off[i].y=Math.sin(o*Math.PI)*.5});else{let o=Ii(i),c=Ii(1-i),l=s.p>80?3:1;await fi(.16,u=>{Ae.off[i].copy(a).multiplyScalar(-.08*u)}),await fi(s.p>80?.62:.42,u=>{ea.lerpVectors(o,c,u),ea.y+=Math.sin(u*Math.PI)*.7,Pi(ea,r,l,.7,1,.2+s.p/420)})}}else if(t.t==="vida")if(t.d<0){let s=t.ef>1||t.cr;$e(s?"fuerte":"golpe"),Ae.tem=s?.4:.2,Pi(Ii(i),["#fff","#ffe27a"],s?18:9,3.4);let r=$n[i].clone().sub($n[1-i]).normalize();$m(i,t.ps,t.max),Ym(i,-t.d,s?"#ffd95a":"#fff"),await fi(.34,a=>{Ae.off[i].copy(r).multiplyScalar(Math.sin(a*Math.PI)*.5),Ae.g[i].visible=a===1||Math.floor(a*9)%2===0,Ae.off[1-i].multiplyScalar(.8)}),Ae.g[i].visible=!0,Ae.off[1-i].set(0,0,0)}else t.d>0&&($e("cura"),Pi(Ii(i),["#8df08a","#e8ffd8"],14,1.6,-2),$m(i,t.ps,t.max),Ym(i,"+"+t.d,"#9dff96"),await Qr(.45));else if(t.t==="falla")$e("fallo"),Ae.off[i].set(0,0,0);else if(t.t==="cae"){$e("cae");let s=Ae.g[i];await fi(.6,r=>{s.rotation.z=r*1.3*(i?-1:1),s.scale.setScalar(1-r*.95),Ae.off[i].y=-r*.3}),s.visible=!1}else if(t.t==="estado")uo(i),t.e&&(Pi(Ii(i),Xm[{quemado:"Brasa",paralizado:"Chispa",sue\u00F1o:"Viento"}[t.e]],16,1.8,-1),await Qr(.25));else if(t.t==="etapa")Pi(Ii(i),t.d>0?["#ffd95a","#fff"]:["#8d8ab8","#5b5878"],14,1.4,t.d>0?-5:5),await Qr(.3);else if(t.t==="sale")uo(i),await ho(i,t.b);else if(t.t==="nivel")t.id===Ke(e,0).id&&(uo(0),Pi(Ii(0),["#ffd95a","#fff"],24,2.4,-3)),$e("nivel");else if(t.t==="exp")t.id===Ke(e,0).id&&(uo(0),await Qr(.3));else if(t.t==="candil"){let s=Ae.g[1],r=gM(),a=new L(-3,1.4,4.4),o=$n[1].clone().add(new L(0,.1,0));Ae.e.add(r),$e("salto"),await fi(.55,c=>{r.position.lerpVectors(a,o,c),r.position.y+=Math.sin(c*Math.PI)*2.2,r.rotation.y=c*9}),$e("magia"),Pi(Ii(1),["#ffe27a","#fff"],26,2.4,-1),await fi(.4,c=>s.scale.setScalar(1-c*.98)),s.visible=!1;for(let c=0;c<t.n;c++)await Qr(.35),$e("tic"),await fi(.35,l=>{r.rotation.z=Math.sin(l*12)*.35*(1-l)});await Qr(.3),t.si?($e("captura"),Pi(o,["#ffd95a","#ff9f5a","#fff"],34,3)):($e("fallo"),Pi(o,["#fff","#ffe27a"],22,3),Ae.e.remove(r),s.visible=!0,await fi(.3,c=>s.scale.setScalar(.02+c*.98)))}}}function Ym(n,e,t){ea.copy(Ii(n)).add(new L(0,.5,0)).project(hi);let i=document.createElement("div");i.className="nd",i.textContent=e,i.style.cssText=`left:${(ea.x+1)/2*innerWidth}px;top:${(1-ea.y)/2*innerHeight}px;color:${t}`,document.body.append(i),setTimeout(()=>i.remove(),1e3)}var ff=async(n,e)=>{let t=n.lados[0];for(;;){let i=await Qe(e?"\xBFA qui\xE9n sacas?":"Cambiar",t.eq.map((s,r)=>ui(s,{no:s.ps<=0||r===t.i&&!e})),{fijo:e});if(i>=0||!e)return i}};function Km(n,e){return new Promise(t=>{let i=Ke(n,0),s=Ke(n,1);Le("#pan").classList.remove("txt"),Le("#msg").textContent=`\xBFQu\xE9 hace ${_t(i)}?`;let r=i.m.every(a=>a.u<=0);Le("#bot").innerHTML=i.m.map((a,o)=>{let c=pt[a.m],l=c.p?Yl(c.t,qe[s.e].t):1;return`<button data-m="${o}" style="background:${$l[c.t]}" ${a.u?"":"disabled"}>${c.n}<small>${c.t} \xB7 ${a.u}${l>1?" \xB7 eficaz":l<1?" \xB7 d\xE9bil":""}</small></button>`}).join("")+(r?'<button data-m="-1" style="background:#8d8797">Forcejeo<small>Sin usos</small></button>':"")+`<div class="f"><button data-x="cosa" ${n.tipo==="duelo"?"disabled":""}>Mochila</button><button data-x="cambia" ${n.lados[0].eq.filter(a=>a.ps>0).length>1?"":"disabled"}>Cambiar</button><button data-x="huir" ${n.tipo==="entrenador"||n.fijo?"disabled":""}>${n.tipo==="duelo"?"Rendirse":"Huir"}</button></div>`,Ae.cancela=()=>t({k:"mov",i:-1}),Le("#bot").onclick=async a=>{let o=a.target.closest("button");if(!o||o.disabled)return;if($e("toque"),o.dataset.m)return t({k:"mov",i:+o.dataset.m});let c=o.dataset.x;if(c==="huir")return n.tipo==="duelo"&&await Qe("\xBFTe rindes?",[{t:"S\xED, me rindo"},{t:"Sigo luchando",pr:1}])!==0?void 0:t({k:"huir"});if(c==="cambia"){let d=await ff(n);d>=0&&t({k:"cambia",i:d});return}let l=Object.keys(nt).filter(d=>e.bolsa[d]>0&&(nt[d].f&&n.tipo==="salvaje"||nt[d].v));if(!l.length){lt("No tienes nada \xFAtil para este combate.");return}let u=await Qe("Mochila",l.map(d=>({t:nt[d].n,s:nt[d].d,d:"\xD7"+e.bolsa[d]})));if(u<0)return;let h=l[u];if(nt[h].f)return e.bolsa[h]--,t({k:"cosa",c:h});let f=await Qe(nt[h].n,n.lados[0].eq.map(d=>ui(d,{no:d.ps<=0||d.ps>=it(d).ps&&!(nt[h].e&&d.est)})));f<0||(e.bolsa[h]--,t({k:"cosa",c:h,i:f}))}})}var Qm=(n,e,t,i)=>{let s=pM[e]??=Bm(e),r=s.e,a=new Pn(new Ua(1,0),new Wn,90);a.frustumCulled=!1;for(let o=0;o<90;o++)a.setColorAt(o,Zm.set("#fff"));Ae={B:n,e:r,pm:a,g:[],an:[0,0],off:[new L,new L],pe:[],tem:0,par:Array.from({length:90},()=>({p:new L,d:new L,v:0,t:.1,gr:0}))},r.add(a),t.forEach((o,c)=>{if(!o)return;let l=Ae.pe[c]=$s(o);l.position.copy($n[c]).multiplyScalar(c?2.05:1.7),l.position.x+=c?1.5:.1,l.rotation.y=c?-.7:2.4,r.add(l)}),Le("#luc").hidden=!1,Le("#pan").onclick=mM,Le("#hud").hidden=!0;for(let o of[0,1])uo(o);oo("lucha")},e0=()=>{Ae.e.remove(Ae.pm,...Ae.g.filter(Boolean),...Ae.pe.filter(Boolean)),Ae=null,Ms.length=0,Le("#luc").hidden=!0,Le("#hud").hidden=!1,oo("mundo")},df=()=>!!Ae;async function po({G:n,tipo:e,rival:t,zona:i,looks:s,listo:r=1,entrada:a,fijo:o}){let c=uf(e,{nom:n.nom,eq:n.eq},t);for(c.fijo=o,Qm(c,i,s),await Promise.all([ho(1,Ke(c,1)),ho(0,Ke(c,0))]),ys(a),await ta(1.5);!c.fin;){let l=await Km(c,n);if(await na(hf(c,l,qm(c,1,r))),c.fin)break;Ke(c,1).ps<=0&&await na(Jr(c,1,c.lados[1].eq.findIndex(u=>u.ps>0))),Ke(c,0).ps<=0&&await na(Jr(c,0,await ff(c,!0)))}c.fin.g===0&&e==="entrenador"&&($e("captura"),ys(`\xA1Has ganado a ${t.nom}!`),await ta(1.6)),c.fin.g===1&&(ys("Te has quedado sin brumos en pie\u2026"),await ta(1.8));for(let l of c.pend){let u=n.eq.find(d=>d.id===l.id);if(!u||u.m.some(d=>d.m===l.m))continue;let h=pt[l.m],f=await Qe(`${_t(u)} quiere aprender ${h.n}`,[...u.m.map(d=>({t:pt[d.m].n,s:`${pt[d.m].t} \xB7 potencia ${pt[d.m].p||"\u2014"} \xB7 ${pt[d.m].d}`})),{t:`No aprender ${h.n}`}],{txt:`${h.t}, potencia ${h.p||"\u2014"}. ${h.d} \xBFQu\xE9 olvida a cambio?`});f>=0&&f<u.m.length&&(u.m[f]={m:l.m,u:h.u},lt(`${_t(u)} ha aprendido ${h.n}.`))}e0();for(let l of c.evo||[]){let u=n.eq.find(f=>f.id===l),h=qe[u.e].evo;h&&u.nv>=h[1]&&await lo(u,h[0])}return c.fin}var _M=n=>n.map(e=>"s"in e?{...e,s:1-e.s}:e),jm=n=>n.lados.map(e=>({nom:e.nom,i:e.i,eq:e.eq}));async function t0({red:n,soyJuez:e,yo:t,otro:i,zona:s,looks:r}){let a=uf("duelo",t,i);Qm(a,s,r);let o=null;try{await Promise.all([ho(1,Ke(a,1)),ho(0,Ke(a,0))]),ys(`\xA1Duelo contra ${i.nom}!`),await ta(1.4);let l=h=>{if(!Array.isArray(h.ev)||!Array.isArray(h.l))throw Error("mensaje raro");return[h.l[1],h.l[0]].forEach((d,g)=>{a.lados[g].i=d.i,d.eq.forEach((_,m)=>{let p=a.lados[g].eq[m];p&&(p.ps=+_.ps||0,p.est=_.est,g||p.m.forEach((v,E)=>{_.m[E]&&(v.u=_.m[E].u)}))})}),a.fin=h.fin&&{...h.fin,g:1-h.fin.g},na(_M(h.ev))},u=(h,f)=>{let d=a.lados[f];return h?.k==="cambia"&&d.eq[h.i]?.ps>0&&h.i!==d.i?{k:"cambia",i:h.i}:h?.k==="huir"?{k:"huir"}:{k:"mov",i:Number.isInteger(h?.i)&&h.k==="mov"&&h.i<4?h.i:-1}};for(;!a.fin;){let h=await Promise.race([Km(a,{}),new Promise((_,m)=>Ae.rompe=m)]);if(ys(`Esperando a ${i.nom}\u2026`),e){let _=await n.espera("x-accion"),m=hf(a,h,u(_.a,1));n.manda({t:"x-turno",ev:m,l:jm(a),fin:a.fin}),await na(m)}else n.manda({t:"x-accion",a:h}),await l(await n.espera("x-turno"));if(a.fin)break;let f=Ke(a,0).ps<=0,d=Ke(a,1).ps<=0;if(!f&&!d)continue;let g=f?await Promise.race([ff(a,!0),new Promise((_,m)=>Ae.rompe=m)]):-1;if((f||d)&&ys(`Esperando a ${i.nom}\u2026`),e){let _=[];if(f&&Jr(a,0,g,_),d){let m=await n.espera("x-cambio"),p=a.lados[1].eq;Jr(a,1,p[m.i]?.ps>0?m.i:p.findIndex(v=>v.ps>0),_)}n.manda({t:"x-turno",ev:_,l:jm(a),fin:null}),await na(_)}else f&&n.manda({t:"x-cambio",i:g}),await l(await n.espera("x-turno"))}o=a.fin,$e(o.g===0?"captura":"cae"),ys(o.g===0?`\xA1Has ganado a ${i.nom}!`:`${i.nom} gana el duelo.`),await ta(2.4)}catch{lt("Se ha cortado la conexi\xF3n. El duelo no cuenta.")}let c=Le("#hoja");return c.hidden||(c.hidden=!0),e0(),o}var n0=()=>{Ae?.B.tipo==="duelo"&&Ae.rompe?.(Error("corte"))};var pf=class{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(e){this.flush(),this._parts.push(e)}append(e){this._pieces.push(e)}flush(){if(this._pieces.length>0){let e=new Uint8Array(this._pieces);this._parts.push(e),this._pieces=[]}}toArrayBuffer(){let e=[];for(let t of this._parts)e.push(t);return xM(e).buffer}};function xM(n){let e=0;for(let s of n)e+=s.byteLength;let t=new Uint8Array(e),i=0;for(let s of n){let r=new Uint8Array(s.buffer,s.byteOffset,s.byteLength);t.set(r,i),i+=s.byteLength}return t}function _f(n){return new mf(n).unpack()}function xf(n){let e=new gf,t=e.pack(n);return t instanceof Promise?t.then(()=>e.getBuffer()):e.getBuffer()}var mf=class{constructor(e){this.index=0,this.dataBuffer=e,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){let e=this.unpack_uint8();if(e<128)return e;if((e^224)<32)return(e^224)-32;let t;if((t=e^160)<=15)return this.unpack_raw(t);if((t=e^176)<=15)return this.unpack_string(t);if((t=e^144)<=15)return this.unpack_array(t);if((t=e^128)<=15)return this.unpack_map(t);switch(e){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:return;case 213:return;case 214:return;case 215:return;case 216:return t=this.unpack_uint16(),this.unpack_string(t);case 217:return t=this.unpack_uint32(),this.unpack_string(t);case 218:return t=this.unpack_uint16(),this.unpack_raw(t);case 219:return t=this.unpack_uint32(),this.unpack_raw(t);case 220:return t=this.unpack_uint16(),this.unpack_array(t);case 221:return t=this.unpack_uint32(),this.unpack_array(t);case 222:return t=this.unpack_uint16(),this.unpack_map(t);case 223:return t=this.unpack_uint32(),this.unpack_map(t)}}unpack_uint8(){let e=this.dataView[this.index]&255;return this.index++,e}unpack_uint16(){let e=this.read(2),t=(e[0]&255)*256+(e[1]&255);return this.index+=2,t}unpack_uint32(){let e=this.read(4),t=((e[0]*256+e[1])*256+e[2])*256+e[3];return this.index+=4,t}unpack_uint64(){let e=this.read(8),t=((((((e[0]*256+e[1])*256+e[2])*256+e[3])*256+e[4])*256+e[5])*256+e[6])*256+e[7];return this.index+=8,t}unpack_int8(){let e=this.unpack_uint8();return e<128?e:e-256}unpack_int16(){let e=this.unpack_uint16();return e<32768?e:e-65536}unpack_int32(){let e=this.unpack_uint32();return e<2**31?e:e-2**32}unpack_int64(){let e=this.unpack_uint64();return e<2**63?e:e-2**64}unpack_raw(e){if(this.length<this.index+e)throw new Error(`BinaryPackFailure: index is out of range ${this.index} ${e} ${this.length}`);let t=this.dataBuffer.slice(this.index,this.index+e);return this.index+=e,t}unpack_string(e){let t=this.read(e),i=0,s="",r,a;for(;i<e;)r=t[i],r<160?(a=r,i++):(r^192)<32?(a=(r&31)<<6|t[i+1]&63,i+=2):(r^224)<16?(a=(r&15)<<12|(t[i+1]&63)<<6|t[i+2]&63,i+=3):(a=(r&7)<<18|(t[i+1]&63)<<12|(t[i+2]&63)<<6|t[i+3]&63,i+=4),s+=String.fromCodePoint(a);return this.index+=e,s}unpack_array(e){let t=new Array(e);for(let i=0;i<e;i++)t[i]=this.unpack();return t}unpack_map(e){let t={};for(let i=0;i<e;i++){let s=this.unpack();t[s]=this.unpack()}return t}unpack_float(){let e=this.unpack_uint32(),t=e>>31,i=(e>>23&255)-127,s=e&8388607|8388608;return(t===0?1:-1)*s*2**(i-23)}unpack_double(){let e=this.unpack_uint32(),t=this.unpack_uint32(),i=e>>31,s=(e>>20&2047)-1023,a=(e&1048575|1048576)*2**(s-20)+t*2**(s-52);return(i===0?1:-1)*a}read(e){let t=this.index;if(t+e<=this.length)return this.dataView.subarray(t,t+e);throw new Error("BinaryPackFailure: read index out of range")}},gf=class{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(e){if(typeof e=="string")this.pack_string(e);else if(typeof e=="number")Math.floor(e)===e?this.pack_integer(e):this.pack_double(e);else if(typeof e=="boolean")e===!0?this._bufferBuilder.append(195):e===!1&&this._bufferBuilder.append(194);else if(e===void 0)this._bufferBuilder.append(192);else if(typeof e=="object")if(e===null)this._bufferBuilder.append(192);else{let t=e.constructor;if(e instanceof Array){let i=this.pack_array(e);if(i instanceof Promise)return i.then(()=>this._bufferBuilder.flush())}else if(e instanceof ArrayBuffer)this.pack_bin(new Uint8Array(e));else if("BYTES_PER_ELEMENT"in e){let i=e;this.pack_bin(new Uint8Array(i.buffer,i.byteOffset,i.byteLength))}else if(e instanceof Date)this.pack_string(e.toString());else{if(e instanceof Blob)return e.arrayBuffer().then(i=>{this.pack_bin(new Uint8Array(i)),this._bufferBuilder.flush()});if(t==Object||t.toString().startsWith("class")){let i=this.pack_object(e);if(i instanceof Promise)return i.then(()=>this._bufferBuilder.flush())}else throw new Error(`Type "${t.toString()}" not yet supported`)}}else throw new Error(`Type "${typeof e}" not yet supported`);this._bufferBuilder.flush()}pack_bin(e){let t=e.length;if(t<=15)this.pack_uint8(160+t);else if(t<=65535)this._bufferBuilder.append(218),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(219),this.pack_uint32(t);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(e)}pack_string(e){let t=this._textEncoder.encode(e),i=t.length;if(i<=15)this.pack_uint8(176+i);else if(i<=65535)this._bufferBuilder.append(216),this.pack_uint16(i);else if(i<=4294967295)this._bufferBuilder.append(217),this.pack_uint32(i);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(t)}pack_array(e){let t=e.length;if(t<=15)this.pack_uint8(144+t);else if(t<=65535)this._bufferBuilder.append(220),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(221),this.pack_uint32(t);else throw new Error("Invalid length");let i=s=>{if(s<t){let r=this.pack(e[s]);return r instanceof Promise?r.then(()=>i(s+1)):i(s+1)}};return i(0)}pack_integer(e){if(e>=-32&&e<=127)this._bufferBuilder.append(e&255);else if(e>=0&&e<=255)this._bufferBuilder.append(204),this.pack_uint8(e);else if(e>=-128&&e<=127)this._bufferBuilder.append(208),this.pack_int8(e);else if(e>=0&&e<=65535)this._bufferBuilder.append(205),this.pack_uint16(e);else if(e>=-32768&&e<=32767)this._bufferBuilder.append(209),this.pack_int16(e);else if(e>=0&&e<=4294967295)this._bufferBuilder.append(206),this.pack_uint32(e);else if(e>=-2147483648&&e<=2147483647)this._bufferBuilder.append(210),this.pack_int32(e);else if(e>=-9223372036854776e3&&e<=9223372036854776e3)this._bufferBuilder.append(211),this.pack_int64(e);else if(e>=0&&e<=18446744073709552e3)this._bufferBuilder.append(207),this.pack_uint64(e);else throw new Error("Invalid integer")}pack_double(e){let t=0;e<0&&(t=1,e=-e);let i=Math.floor(Math.log(e)/Math.LN2),s=e/2**i-1,r=Math.floor(s*2**52),a=2**32,o=t<<31|i+1023<<20|r/a&1048575,c=r%a;this._bufferBuilder.append(203),this.pack_int32(o),this.pack_int32(c)}pack_object(e){let t=Object.keys(e),i=t.length;if(i<=15)this.pack_uint8(128+i);else if(i<=65535)this._bufferBuilder.append(222),this.pack_uint16(i);else if(i<=4294967295)this._bufferBuilder.append(223),this.pack_uint32(i);else throw new Error("Invalid length");let s=r=>{if(r<t.length){let a=t[r];if(e.hasOwnProperty(a)){this.pack(a);let o=this.pack(e[a]);if(o instanceof Promise)return o.then(()=>s(r+1))}return s(r+1)}};return s(0)}pack_uint8(e){this._bufferBuilder.append(e)}pack_uint16(e){this._bufferBuilder.append(e>>8),this._bufferBuilder.append(e&255)}pack_uint32(e){let t=e&4294967295;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255)}pack_uint64(e){let t=e/4294967296,i=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((i&4278190080)>>>24),this._bufferBuilder.append((i&16711680)>>>16),this._bufferBuilder.append((i&65280)>>>8),this._bufferBuilder.append(i&255)}pack_int8(e){this._bufferBuilder.append(e&255)}pack_int16(e){this._bufferBuilder.append((e&65280)>>8),this._bufferBuilder.append(e&255)}pack_int32(e){this._bufferBuilder.append(e>>>24&255),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255)}pack_int64(e){let t=Math.floor(e/4294967296),i=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((i&4278190080)>>>24),this._bufferBuilder.append((i&16711680)>>>16),this._bufferBuilder.append((i&65280)>>>8),this._bufferBuilder.append(i&255)}constructor(){this._bufferBuilder=new pf,this._textEncoder=new TextEncoder}};var s0=!0,r0=!0;function ia(n,e,t){let i=n.match(e);return i&&i.length>=t&&parseFloat(i[t],10)}function Li(n,e,t){if(!n.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,"addEventListener").writable){mo("Unable to polyfill events");return}let s=n.RTCPeerConnection.prototype,r=s.addEventListener;s.addEventListener=function(o,c){if(o!==e)return r.apply(this,arguments);let l=u=>{let h=t(u);h&&(c.handleEvent?c.handleEvent(h):c(h))};return this._eventMap=this._eventMap||{},this._eventMap[e]||(this._eventMap[e]=new Map),this._eventMap[e].set(c,l),r.apply(this,[o,l])};let a=s.removeEventListener;s.removeEventListener=function(o,c){if(o!==e||!this._eventMap||!this._eventMap[e])return a.apply(this,arguments);if(!this._eventMap[e].has(c))return a.apply(this,arguments);let l=this._eventMap[e].get(c);return this._eventMap[e].delete(c),this._eventMap[e].size===0&&delete this._eventMap[e],Object.keys(this._eventMap).length===0&&delete this._eventMap,a.apply(this,[o,l])},Object.defineProperty(s,"on"+e,{get(){return this["_on"+e]},set(o){this["_on"+e]&&(this.removeEventListener(e,this["_on"+e]),delete this["_on"+e]),o&&this.addEventListener(e,this["_on"+e]=o)},enumerable:!0,configurable:!0})}function a0(n){return typeof n!="boolean"?new Error("Argument type: "+typeof n+". Please use a boolean."):(s0=n,n?"adapter.js logging disabled":"adapter.js logging enabled")}function o0(n){return typeof n!="boolean"?new Error("Argument type: "+typeof n+". Please use a boolean."):(r0=!n,"adapter.js deprecation warnings "+(n?"disabled":"enabled"))}function mo(){if(typeof window=="object"){if(s0)return;typeof console<"u"&&typeof console.log=="function"&&console.log.apply(console,arguments)}}function sa(n,e){r0&&console.warn(n+" is deprecated, please use "+e+" instead.")}function c0(n){let e={browser:null,version:null};if(typeof n>"u"||!n.navigator||!n.navigator.userAgent)return e.browser="Not a browser.",e;let{navigator:t}=n;if(t.userAgentData&&t.userAgentData.brands){let i=t.userAgentData.brands.find(s=>s.brand==="Chromium");if(i){let s=parseInt(i.version,10);if(s>=90)return{browser:"chrome",version:s}}}if(t.mozGetUserMedia)e.browser="firefox",e.version=parseInt(ia(t.userAgent,/Firefox\/(\d+)\./,1));else if(t.webkitGetUserMedia||n.isSecureContext===!1&&n.webkitRTCPeerConnection)e.browser="chrome",e.version=parseInt(ia(t.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(n.RTCPeerConnection&&t.userAgent.match(/AppleWebKit\/(\d+)\./))e.browser="safari",e.version=parseInt(ia(t.userAgent,/AppleWebKit\/(\d+)\./,1)),e.supportsUnifiedPlan=n.RTCRtpTransceiver&&"currentDirection"in n.RTCRtpTransceiver.prototype,e._safariVersion=ia(t.userAgent,/Version\/(\d+(\.?\d+))/,1);else return e.browser="Not a supported browser.",e;return e}function i0(n){return Object.prototype.toString.call(n)==="[object Object]"}function yf(n){return i0(n)?Object.keys(n).reduce(function(e,t){let i=i0(n[t]),s=i?yf(n[t]):n[t],r=i&&!Object.keys(s).length;return s===void 0||r?e:Object.assign(e,{[t]:s})},{}):n}function vf(n,e,t){!e||t.has(e.id)||(t.set(e.id,e),Object.keys(e).forEach(i=>{i.endsWith("Id")?vf(n,n.get(e[i]),t):i.endsWith("Ids")&&e[i].forEach(s=>{vf(n,n.get(s),t)})}))}function Mf(n,e,t){let i=t?"outbound-rtp":"inbound-rtp",s=new Map;if(e===null)return s;let r=[];return n.forEach(a=>{a.type==="track"&&a.trackIdentifier===e.id&&r.push(a)}),r.forEach(a=>{n.forEach(o=>{o.type===i&&o.trackId===a.id&&vf(n,o,s)})}),s}var tu={};Fo(tu,{fixNegotiationNeeded:()=>wf,shimAddTrackRemoveTrack:()=>Af,shimAddTrackRemoveTrackWithNative:()=>u0,shimGetSendersWithDtmf:()=>Tf,shimGetUserMedia:()=>Ql,shimMediaStream:()=>bf,shimOnTrack:()=>Sf,shimPeerConnection:()=>eu,shimSenderReceiverGetStats:()=>Ef});var l0=mo;function Ql(n,e){if(e.version>=64)return;let t=n&&n.navigator;if(!t.mediaDevices)return;let i=function(o){if(typeof o!="object"||o.mandatory||o.optional)return o;let c={};return Object.keys(o).forEach(l=>{if(l==="require"||l==="advanced"||l==="mediaSource")return;let u=typeof o[l]=="object"?o[l]:{ideal:o[l]};u.exact!==void 0&&typeof u.exact=="number"&&(u.min=u.max=u.exact);let h=function(f,d){return f?f+d.charAt(0).toUpperCase()+d.slice(1):d==="deviceId"?"sourceId":d};if(u.ideal!==void 0){c.optional=c.optional||[];let f={};typeof u.ideal=="number"?(f[h("min",l)]=u.ideal,c.optional.push(f),f={},f[h("max",l)]=u.ideal,c.optional.push(f)):(f[h("",l)]=u.ideal,c.optional.push(f))}u.exact!==void 0&&typeof u.exact!="number"?(c.mandatory=c.mandatory||{},c.mandatory[h("",l)]=u.exact):["min","max"].forEach(f=>{u[f]!==void 0&&(c.mandatory=c.mandatory||{},c.mandatory[h(f,l)]=u[f])})}),o.advanced&&(c.optional=(c.optional||[]).concat(o.advanced)),c},s=function(o,c){if(e.version>=61)return c(o);if(o=JSON.parse(JSON.stringify(o)),o&&typeof o.audio=="object"){let l=function(u,h,f){h in u&&!(f in u)&&(u[f]=u[h],delete u[h])};o=JSON.parse(JSON.stringify(o)),l(o.audio,"autoGainControl","googAutoGainControl"),l(o.audio,"noiseSuppression","googNoiseSuppression"),o.audio=i(o.audio)}if(o&&typeof o.video=="object"){let l=o.video.facingMode;l=l&&(typeof l=="object"?l:{ideal:l});let u=e.version<66;if(l&&(l.exact==="user"||l.exact==="environment"||l.ideal==="user"||l.ideal==="environment")&&!(t.mediaDevices.getSupportedConstraints&&t.mediaDevices.getSupportedConstraints().facingMode&&!u)){delete o.video.facingMode;let h;if(l.exact==="environment"||l.ideal==="environment"?h=["back","rear"]:(l.exact==="user"||l.ideal==="user")&&(h=["front"]),h)return t.mediaDevices.enumerateDevices().then(f=>{f=f.filter(g=>g.kind==="videoinput");let d=f.find(g=>h.some(_=>g.label.toLowerCase().includes(_)));return!d&&f.length&&h.includes("back")&&(d=f[f.length-1]),d&&(o.video.deviceId=l.exact?{exact:d.deviceId}:{ideal:d.deviceId}),o.video=i(o.video),l0("chrome: "+JSON.stringify(o)),c(o)})}o.video=i(o.video)}return l0("chrome: "+JSON.stringify(o)),c(o)},r=function(o){return e.version>=64?o:{name:{PermissionDeniedError:"NotAllowedError",PermissionDismissedError:"NotAllowedError",InvalidStateError:"NotAllowedError",DevicesNotFoundError:"NotFoundError",ConstraintNotSatisfiedError:"OverconstrainedError",TrackStartError:"NotReadableError",MediaDeviceFailedDueToShutdown:"NotAllowedError",MediaDeviceKillSwitchOn:"NotAllowedError",TabCaptureError:"AbortError",ScreenCaptureError:"AbortError",DeviceCaptureError:"AbortError"}[o.name]||o.name,message:o.message,constraint:o.constraint||o.constraintName,toString(){return this.name+(this.message&&": ")+this.message}}},a=function(o,c,l){s(o,u=>{t.webkitGetUserMedia(u,c,h=>{l&&l(r(h))})})};if(t.getUserMedia=a.bind(t),t.mediaDevices.getUserMedia){let o=t.mediaDevices.getUserMedia.bind(t.mediaDevices);t.mediaDevices.getUserMedia=function(c){return s(c,l=>o(l).then(u=>{if(l.audio&&!u.getAudioTracks().length||l.video&&!u.getVideoTracks().length)throw u.getTracks().forEach(h=>{h.stop()}),new DOMException("","NotFoundError");return u},u=>Promise.reject(r(u))))}}}function bf(n){n.MediaStream=n.MediaStream||n.webkitMediaStream}function Sf(n,e){if(!(e.version>102))if(typeof n=="object"&&n.RTCPeerConnection&&!("ontrack"in n.RTCPeerConnection.prototype)){Object.defineProperty(n.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(i){this._ontrack&&this.removeEventListener("track",this._ontrack),this.addEventListener("track",this._ontrack=i)},enumerable:!0,configurable:!0});let t=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){return this._ontrackpoly||(this._ontrackpoly=s=>{s.stream.addEventListener("addtrack",r=>{let a;n.RTCPeerConnection.prototype.getReceivers?a=this.getReceivers().find(c=>c.track&&c.track.id===r.track.id):a={track:r.track};let o=new Event("track");o.track=r.track,o.receiver=a,o.transceiver={receiver:a},o.streams=[s.stream],this.dispatchEvent(o)}),s.stream.getTracks().forEach(r=>{let a;n.RTCPeerConnection.prototype.getReceivers?a=this.getReceivers().find(c=>c.track&&c.track.id===r.id):a={track:r};let o=new Event("track");o.track=r,o.receiver=a,o.transceiver={receiver:a},o.streams=[s.stream],this.dispatchEvent(o)})},this.addEventListener("addstream",this._ontrackpoly)),t.apply(this,arguments)}}else Li(n,"track",t=>(t.transceiver||Object.defineProperty(t,"transceiver",{value:{receiver:t.receiver}}),t))}function Tf(n){if(typeof n=="object"&&n.RTCPeerConnection&&!("getSenders"in n.RTCPeerConnection.prototype)&&"createDTMFSender"in n.RTCPeerConnection.prototype){let e=function(s,r){return{track:r,get dtmf(){return this._dtmf===void 0&&(r.kind==="audio"?this._dtmf=s.createDTMFSender(r):this._dtmf=null),this._dtmf},_pc:s}};if(!n.RTCPeerConnection.prototype.getSenders){n.RTCPeerConnection.prototype.getSenders=function(){return this._senders=this._senders||[],this._senders.slice()};let s=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addTrack=function(o,c){let l=s.apply(this,arguments);return l||(l=e(this,o),this._senders.push(l)),l};let r=n.RTCPeerConnection.prototype.removeTrack;n.RTCPeerConnection.prototype.removeTrack=function(o){r.apply(this,arguments);let c=this._senders.indexOf(o);c!==-1&&this._senders.splice(c,1)}}let t=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(r){this._senders=this._senders||[],t.apply(this,[r]),r.getTracks().forEach(a=>{this._senders.push(e(this,a))})};let i=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(r){this._senders=this._senders||[],i.apply(this,[r]),r.getTracks().forEach(a=>{let o=this._senders.find(c=>c.track===a);o&&this._senders.splice(this._senders.indexOf(o),1)})}}else if(typeof n=="object"&&n.RTCPeerConnection&&"getSenders"in n.RTCPeerConnection.prototype&&"createDTMFSender"in n.RTCPeerConnection.prototype&&n.RTCRtpSender&&!("dtmf"in n.RTCRtpSender.prototype)){let e=n.RTCPeerConnection.prototype.getSenders;n.RTCPeerConnection.prototype.getSenders=function(){let i=e.apply(this,[]);return i.forEach(s=>s._pc=this),i},Object.defineProperty(n.RTCRtpSender.prototype,"dtmf",{get(){return this._dtmf===void 0&&(this.track.kind==="audio"?this._dtmf=this._pc.createDTMFSender(this.track):this._dtmf=null),this._dtmf}})}}function Ef(n,e){if(e.version>=67||!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender&&n.RTCRtpReceiver))return;if(!("getStats"in n.RTCRtpSender.prototype)){let i=n.RTCPeerConnection.prototype.getSenders;i&&(n.RTCPeerConnection.prototype.getSenders=function(){let a=i.apply(this,[]);return a.forEach(o=>o._pc=this),a});let s=n.RTCPeerConnection.prototype.addTrack;s&&(n.RTCPeerConnection.prototype.addTrack=function(){let a=s.apply(this,arguments);return a._pc=this,a}),n.RTCRtpSender.prototype.getStats=function(){let a=this;return this._pc.getStats().then(o=>Mf(o,a.track,!0))}}if(!("getStats"in n.RTCRtpReceiver.prototype)){let i=n.RTCPeerConnection.prototype.getReceivers;i&&(n.RTCPeerConnection.prototype.getReceivers=function(){let r=i.apply(this,[]);return r.forEach(a=>a._pc=this),r}),Li(n,"track",s=>(s.receiver._pc=s.srcElement,s)),n.RTCRtpReceiver.prototype.getStats=function(){let r=this;return this._pc.getStats().then(a=>Mf(a,r.track,!1))}}if(!("getStats"in n.RTCRtpSender.prototype&&"getStats"in n.RTCRtpReceiver.prototype))return;let t=n.RTCPeerConnection.prototype.getStats;n.RTCPeerConnection.prototype.getStats=function(){if(arguments.length>0&&arguments[0]instanceof n.MediaStreamTrack){let s=arguments[0],r,a,o;return this.getSenders().forEach(c=>{c.track===s&&(r?o=!0:r=c)}),this.getReceivers().forEach(c=>(c.track===s&&(a?o=!0:a=c),c.track===s)),o||r&&a?Promise.reject(new DOMException("There are more than one sender or receiver for the track.","InvalidAccessError")):r?r.getStats():a?a.getStats():Promise.reject(new DOMException("There is no sender or receiver for the track.","InvalidAccessError"))}return t.apply(this,arguments)}}function u0(n){n.RTCPeerConnection.prototype.getLocalStreams=function(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map(a=>this._shimmedLocalStreams[a][0])};let e=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addTrack=function(a,o){if(!o)return e.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};let c=e.apply(this,arguments);return this._shimmedLocalStreams[o.id]?this._shimmedLocalStreams[o.id].indexOf(c)===-1&&this._shimmedLocalStreams[o.id].push(c):this._shimmedLocalStreams[o.id]=[o,c],c};let t=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(a){this._shimmedLocalStreams=this._shimmedLocalStreams||{},a.getTracks().forEach(l=>{if(this.getSenders().find(h=>h.track===l))throw new DOMException("Track already exists.","InvalidAccessError")});let o=this.getSenders();t.apply(this,arguments);let c=this.getSenders().filter(l=>o.indexOf(l)===-1);this._shimmedLocalStreams[a.id]=[a].concat(c)};let i=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(a){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[a.id],i.apply(this,arguments)};let s=n.RTCPeerConnection.prototype.removeTrack;n.RTCPeerConnection.prototype.removeTrack=function(a){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},a&&Object.keys(this._shimmedLocalStreams).forEach(o=>{let c=this._shimmedLocalStreams[o].indexOf(a);c!==-1&&this._shimmedLocalStreams[o].splice(c,1),this._shimmedLocalStreams[o].length===1&&delete this._shimmedLocalStreams[o]}),s.apply(this,arguments)}}function Af(n,e){if(!n.RTCPeerConnection)return;if(n.RTCPeerConnection.prototype.addTrack&&e.version>=65)return u0(n);let t=n.RTCPeerConnection.prototype.getLocalStreams;n.RTCPeerConnection.prototype.getLocalStreams=function(){let u=t.apply(this);return this._reverseStreams=this._reverseStreams||{},u.map(h=>this._reverseStreams[h.id])};let i=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(u){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},u.getTracks().forEach(h=>{if(this.getSenders().find(d=>d.track===h))throw new DOMException("Track already exists.","InvalidAccessError")}),!this._reverseStreams[u.id]){let h=new n.MediaStream(u.getTracks());this._streams[u.id]=h,this._reverseStreams[h.id]=u,u=h}i.apply(this,[u])};let s=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(u){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},s.apply(this,[this._streams[u.id]||u]),delete this._reverseStreams[this._streams[u.id]?this._streams[u.id].id:u.id],delete this._streams[u.id]},n.RTCPeerConnection.prototype.addTrack=function(u,h){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");let f=[].slice.call(arguments,1);if(f.length!==1||!f[0].getTracks().find(_=>_===u))throw new DOMException("The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.","NotSupportedError");if(this.getSenders().find(_=>_.track===u))throw new DOMException("Track already exists.","InvalidAccessError");this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};let g=this._streams[h.id];if(g)g.addTrack(u),Promise.resolve().then(()=>{this.dispatchEvent(new Event("negotiationneeded"))});else{let _=new n.MediaStream([u]);this._streams[h.id]=_,this._reverseStreams[_.id]=h,this.addStream(_)}return this.getSenders().find(_=>_.track===u)};function r(l,u){let h=u.sdp;return Object.keys(l._reverseStreams||[]).forEach(f=>{let d=l._reverseStreams[f],g=l._streams[d.id];h=h.replace(new RegExp(g.id,"g"),d.id)}),new RTCSessionDescription({type:u.type,sdp:h})}function a(l,u){let h=u.sdp;return Object.keys(l._reverseStreams||[]).forEach(f=>{let d=l._reverseStreams[f],g=l._streams[d.id];h=h.replace(new RegExp(d.id,"g"),g.id)}),new RTCSessionDescription({type:u.type,sdp:h})}["createOffer","createAnswer"].forEach(function(l){let u=n.RTCPeerConnection.prototype[l],h={[l](){let f=arguments;return arguments.length&&typeof arguments[0]=="function"?u.apply(this,[g=>{let _=r(this,g);f[0].apply(null,[_])},g=>{f[1]&&f[1].apply(null,g)},arguments[2]]):u.apply(this,arguments).then(g=>r(this,g))}};n.RTCPeerConnection.prototype[l]=h[l]});let o=n.RTCPeerConnection.prototype.setLocalDescription;n.RTCPeerConnection.prototype.setLocalDescription=function(){return!arguments.length||!arguments[0].type?o.apply(this,arguments):(arguments[0]=a(this,arguments[0]),o.apply(this,arguments))};let c=Object.getOwnPropertyDescriptor(n.RTCPeerConnection.prototype,"localDescription");Object.defineProperty(n.RTCPeerConnection.prototype,"localDescription",{get(){let l=c.get.apply(this);return l.type===""?l:r(this,l)}}),n.RTCPeerConnection.prototype.removeTrack=function(u){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");if(!u._pc)throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.","TypeError");if(!(u._pc===this))throw new DOMException("Sender was not created by this connection.","InvalidAccessError");this._streams=this._streams||{};let f;Object.keys(this._streams).forEach(d=>{this._streams[d].getTracks().find(_=>u.track===_)&&(f=this._streams[d])}),f&&(f.getTracks().length===1?this.removeStream(this._reverseStreams[f.id]):f.removeTrack(u.track),this.dispatchEvent(new Event("negotiationneeded")))}}function eu(n,e){!n.RTCPeerConnection&&n.webkitRTCPeerConnection&&(n.RTCPeerConnection=n.webkitRTCPeerConnection),n.RTCPeerConnection&&e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let i=n.RTCPeerConnection.prototype[t],s={[t](){return arguments[0]=new(t==="addIceCandidate"?n.RTCIceCandidate:n.RTCSessionDescription)(arguments[0]),i.apply(this,arguments)}};n.RTCPeerConnection.prototype[t]=s[t]})}function wf(n,e){e.version>102||Li(n,"negotiationneeded",t=>{let i=t.target;if(!((e.version<72||i.getConfiguration&&i.getConfiguration().sdpSemantics==="plan-b")&&i.signalingState!=="stable"))return t})}var su={};Fo(su,{shimAddTransceiver:()=>Nf,shimCreateAnswer:()=>Of,shimCreateOffer:()=>Ff,shimGetDisplayMedia:()=>h0,shimGetParameters:()=>Uf,shimGetStats:()=>Rf,shimGetUserMedia:()=>nu,shimOnTrack:()=>Cf,shimPeerConnection:()=>iu,shimRTCDataChannel:()=>Df,shimReceiverGetStats:()=>If,shimRemoveStream:()=>Lf,shimSenderGetStats:()=>Pf});function nu(n,e){let t=n&&n.navigator;if(!t.mediaDevices)return;let i=n&&n.MediaStreamTrack;if(t.getUserMedia=function(s,r,a){sa("navigator.getUserMedia","navigator.mediaDevices.getUserMedia"),t.mediaDevices.getUserMedia(s).then(r,a)},!(e.version>55&&"autoGainControl"in t.mediaDevices.getSupportedConstraints())){let s=function(a,o,c){o in a&&!(c in a)&&(a[c]=a[o],delete a[o])},r=t.mediaDevices.getUserMedia.bind(t.mediaDevices);if(t.mediaDevices.getUserMedia=function(a){return typeof a=="object"&&typeof a.audio=="object"&&(a=JSON.parse(JSON.stringify(a)),s(a.audio,"autoGainControl","mozAutoGainControl"),s(a.audio,"noiseSuppression","mozNoiseSuppression")),r(a)},i&&i.prototype.getSettings){let a=i.prototype.getSettings;i.prototype.getSettings=function(){let o=a.apply(this,arguments);return s(o,"mozAutoGainControl","autoGainControl"),s(o,"mozNoiseSuppression","noiseSuppression"),o}}if(i&&i.prototype.applyConstraints){let a=i.prototype.applyConstraints;i.prototype.applyConstraints=function(o){return this.kind==="audio"&&typeof o=="object"&&(o=JSON.parse(JSON.stringify(o)),s(o,"autoGainControl","mozAutoGainControl"),s(o,"noiseSuppression","mozNoiseSuppression")),a.apply(this,[o])}}}}function h0(n,e){n.navigator.mediaDevices&&(n.navigator.mediaDevices&&"getDisplayMedia"in n.navigator.mediaDevices||(n.navigator.mediaDevices.getDisplayMedia=function(i){if(!(i&&i.video)){let s=new DOMException("getDisplayMedia without video constraints is undefined");return s.name="NotFoundError",s.code=8,Promise.reject(s)}return i.video===!0?i.video={mediaSource:e}:i.video.mediaSource=e,n.navigator.mediaDevices.getUserMedia(i)}))}function Cf(n){typeof n=="object"&&n.RTCTrackEvent&&"receiver"in n.RTCTrackEvent.prototype&&!("transceiver"in n.RTCTrackEvent.prototype)&&Object.defineProperty(n.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function iu(n,e){typeof n!="object"||!(n.RTCPeerConnection||n.mozRTCPeerConnection)||(!n.RTCPeerConnection&&n.mozRTCPeerConnection&&(n.RTCPeerConnection=n.mozRTCPeerConnection),e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let i=n.RTCPeerConnection.prototype[t],s={[t](){return arguments[0]=new(t==="addIceCandidate"?n.RTCIceCandidate:n.RTCSessionDescription)(arguments[0]),i.apply(this,arguments)}};n.RTCPeerConnection.prototype[t]=s[t]}))}function Rf(n,e){if(typeof n!="object"||!(n.RTCPeerConnection||n.mozRTCPeerConnection)||e.version>=151)return;let t={inboundrtp:"inbound-rtp",outboundrtp:"outbound-rtp",candidatepair:"candidate-pair",localcandidate:"local-candidate",remotecandidate:"remote-candidate"},i=n.RTCPeerConnection.prototype.getStats;n.RTCPeerConnection.prototype.getStats=function(){let[r,a,o]=arguments;return this.signalingState==="closed"?Promise.resolve(new Map):i.apply(this,[r||null]).then(c=>{if(e.version<53&&!a)try{c.forEach(l=>{l.type=t[l.type]||l.type})}catch(l){if(l.name!=="TypeError")throw l;c.forEach((u,h)=>{c.set(h,Object.assign({},u,{type:t[u.type]||u.type}))})}return c}).then(a,o)}}function Pf(n){if(!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender)||n.RTCRtpSender&&"getStats"in n.RTCRtpSender.prototype)return;let e=n.RTCPeerConnection.prototype.getSenders;e&&(n.RTCPeerConnection.prototype.getSenders=function(){let s=e.apply(this,[]);return s.forEach(r=>r._pc=this),s});let t=n.RTCPeerConnection.prototype.addTrack;t&&(n.RTCPeerConnection.prototype.addTrack=function(){let s=t.apply(this,arguments);return s._pc=this,s}),n.RTCRtpSender.prototype.getStats=function(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function If(n){if(!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender)||n.RTCRtpSender&&"getStats"in n.RTCRtpReceiver.prototype)return;let e=n.RTCPeerConnection.prototype.getReceivers;e&&(n.RTCPeerConnection.prototype.getReceivers=function(){let i=e.apply(this,[]);return i.forEach(s=>s._pc=this),i}),Li(n,"track",t=>(t.receiver._pc=t.srcElement,t)),n.RTCRtpReceiver.prototype.getStats=function(){return this._pc.getStats(this.track)}}function Lf(n){!n.RTCPeerConnection||"removeStream"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.removeStream=function(t){sa("removeStream","removeTrack"),this.getSenders().forEach(i=>{i.track&&t.getTracks().includes(i.track)&&this.removeTrack(i)})})}function Df(n){n.DataChannel&&!n.RTCDataChannel&&(n.RTCDataChannel=n.DataChannel)}function Nf(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.addTransceiver;t&&(n.RTCPeerConnection.prototype.addTransceiver=function(){this.setParametersPromises=[];let s=arguments[1]&&arguments[1].sendEncodings;s===void 0&&(s=[]),s=[...s];let r=s.length>0;r&&s.forEach(o=>{if("rid"in o&&!/^[a-z0-9]{0,16}$/i.test(o.rid))throw new TypeError("Invalid RID value provided.");if("scaleResolutionDownBy"in o&&!(parseFloat(o.scaleResolutionDownBy)>=1))throw new RangeError("scale_resolution_down_by must be >= 1.0");if("maxFramerate"in o&&!(parseFloat(o.maxFramerate)>=0))throw new RangeError("max_framerate must be >= 0.0")});let a=t.apply(this,arguments);if(r){let{sender:o}=a,c=o.getParameters();(!("encodings"in c)||c.encodings.length===1&&Object.keys(c.encodings[0]).length===0)&&(c.encodings=s,o.sendEncodings=s,this.setParametersPromises.push(o.setParameters(c).then(()=>{delete o.sendEncodings}).catch(()=>{delete o.sendEncodings})))}return a})}function Uf(n,e){if(!(typeof n=="object"&&n.RTCRtpSender)||e.version>=110)return;let t=n.RTCRtpSender.prototype.getParameters;t&&(n.RTCRtpSender.prototype.getParameters=function(){let s=t.apply(this,arguments);return"encodings"in s||(s.encodings=[].concat(this.sendEncodings||[{}])),s})}function Ff(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.createOffer;n.RTCPeerConnection.prototype.createOffer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}function Of(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.createAnswer;n.RTCPeerConnection.prototype.createAnswer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}var ru={};Fo(ru,{shimAudioContext:()=>qf,shimCallbacksAPI:()=>kf,shimConstraints:()=>f0,shimCreateOfferLegacy:()=>Wf,shimGetUserMedia:()=>Vf,shimLocalStreamsAPI:()=>Bf,shimRTCIceServerUrls:()=>Gf,shimRemoteStreamsAPI:()=>zf,shimTrackEventTransceiver:()=>Hf});function Bf(n){if(!(typeof n!="object"||!n.RTCPeerConnection)){if("getLocalStreams"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.getLocalStreams=function(){return this._localStreams||(this._localStreams=[]),this._localStreams}),!("addStream"in n.RTCPeerConnection.prototype)){let e=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addStream=function(i){this._localStreams||(this._localStreams=[]),this._localStreams.includes(i)||this._localStreams.push(i),i.getAudioTracks().forEach(s=>e.call(this,s,i)),i.getVideoTracks().forEach(s=>e.call(this,s,i))},n.RTCPeerConnection.prototype.addTrack=function(i,...s){return s&&s.forEach(r=>{this._localStreams?this._localStreams.includes(r)||this._localStreams.push(r):this._localStreams=[r]}),e.apply(this,arguments)}}"removeStream"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.removeStream=function(t){this._localStreams||(this._localStreams=[]);let i=this._localStreams.indexOf(t);if(i===-1)return;this._localStreams.splice(i,1);let s=t.getTracks();this.getSenders().forEach(r=>{s.includes(r.track)&&this.removeTrack(r)})})}}function zf(n){if(!(typeof n!="object"||!n.RTCPeerConnection)&&("getRemoteStreams"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.getRemoteStreams=function(){return this._remoteStreams?this._remoteStreams:[]}),!("onaddstream"in n.RTCPeerConnection.prototype))){Object.defineProperty(n.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(t){this._onaddstream&&(this.removeEventListener("addstream",this._onaddstream),this.removeEventListener("track",this._onaddstreampoly)),this.addEventListener("addstream",this._onaddstream=t),this.addEventListener("track",this._onaddstreampoly=i=>{i.streams.forEach(s=>{if(this._remoteStreams||(this._remoteStreams=[]),this._remoteStreams.includes(s))return;this._remoteStreams.push(s);let r=new Event("addstream");r.stream=s,this.dispatchEvent(r)})})}});let e=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){let i=this;return this._onaddstreampoly||this.addEventListener("track",this._onaddstreampoly=function(s){s.streams.forEach(r=>{if(i._remoteStreams||(i._remoteStreams=[]),i._remoteStreams.indexOf(r)>=0)return;i._remoteStreams.push(r);let a=new Event("addstream");a.stream=r,i.dispatchEvent(a)})}),e.apply(i,arguments)}}}function kf(n){if(typeof n!="object"||!n.RTCPeerConnection)return;let e=n.RTCPeerConnection.prototype,t=e.createOffer,i=e.createAnswer,s=e.setLocalDescription,r=e.setRemoteDescription,a=e.addIceCandidate;e.createOffer=function(l,u){let h=arguments.length>=2?arguments[2]:arguments[0],f=t.apply(this,[h]);return u?(f.then(l,u),Promise.resolve()):f},e.createAnswer=function(l,u){let h=arguments.length>=2?arguments[2]:arguments[0],f=i.apply(this,[h]);return u?(f.then(l,u),Promise.resolve()):f};let o=function(c,l,u){let h=s.apply(this,[c]);return u?(h.then(l,u),Promise.resolve()):h};e.setLocalDescription=o,o=function(c,l,u){let h=r.apply(this,[c]);return u?(h.then(l,u),Promise.resolve()):h},e.setRemoteDescription=o,o=function(c,l,u){let h=a.apply(this,[c]);return u?(h.then(l,u),Promise.resolve()):h},e.addIceCandidate=o}function Vf(n){let e=n&&n.navigator;if(e.mediaDevices&&e.mediaDevices.getUserMedia){let t=e.mediaDevices,i=t.getUserMedia.bind(t);e.mediaDevices.getUserMedia=s=>i(f0(s))}!e.getUserMedia&&e.mediaDevices&&e.mediaDevices.getUserMedia&&(e.getUserMedia=(function(i,s,r){e.mediaDevices.getUserMedia(i).then(s,r)}).bind(e))}function f0(n){return n&&n.video!==void 0?Object.assign({},n,{video:yf(n.video)}):n}function Gf(n){if(!n.RTCPeerConnection)return;let e=n.RTCPeerConnection;n.RTCPeerConnection=function(i,s){if(i&&i.iceServers){let r=[];for(let a=0;a<i.iceServers.length;a++){let o=i.iceServers[a];o.urls===void 0&&o.url?(sa("RTCIceServer.url","RTCIceServer.urls"),o=JSON.parse(JSON.stringify(o)),o.urls=o.url,delete o.url,r.push(o)):r.push(i.iceServers[a])}i.iceServers=r}return new e(i,s)},n.RTCPeerConnection.prototype=e.prototype,"generateCertificate"in e&&Object.defineProperty(n.RTCPeerConnection,"generateCertificate",{get(){return e.generateCertificate}})}function Hf(n){typeof n=="object"&&n.RTCTrackEvent&&"receiver"in n.RTCTrackEvent.prototype&&!("transceiver"in n.RTCTrackEvent.prototype)&&Object.defineProperty(n.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function Wf(n){let e=n.RTCPeerConnection.prototype.createOffer;n.RTCPeerConnection.prototype.createOffer=function(i){if(i){typeof i.offerToReceiveAudio<"u"&&(i.offerToReceiveAudio=!!i.offerToReceiveAudio);let s=this.getTransceivers().find(a=>a.receiver.track.kind==="audio");i.offerToReceiveAudio===!1&&s?s.direction==="sendrecv"?s.setDirection?s.setDirection("sendonly"):s.direction="sendonly":s.direction==="recvonly"&&(s.setDirection?s.setDirection("inactive"):s.direction="inactive"):i.offerToReceiveAudio===!0&&!s&&this.addTransceiver("audio",{direction:"recvonly"}),typeof i.offerToReceiveVideo<"u"&&(i.offerToReceiveVideo=!!i.offerToReceiveVideo);let r=this.getTransceivers().find(a=>a.receiver.track.kind==="video");i.offerToReceiveVideo===!1&&r?r.direction==="sendrecv"?r.setDirection?r.setDirection("sendonly"):r.direction="sendonly":r.direction==="recvonly"&&(r.setDirection?r.setDirection("inactive"):r.direction="inactive"):i.offerToReceiveVideo===!0&&!r&&this.addTransceiver("video",{direction:"recvonly"})}return e.apply(this,arguments)}}function qf(n){typeof n!="object"||n.AudioContext||(n.AudioContext=n.webkitAudioContext)}var Yf={};Fo(Yf,{removeExtmapAllowMixed:()=>cu,shimAddIceCandidateNullOrEmpty:()=>vo,shimConnectionState:()=>ou,shimMaxMessageSize:()=>_o,shimParameterlessSetLocalDescription:()=>yo,shimRTCIceCandidate:()=>go,shimRTCIceCandidateRelayProtocol:()=>au,shimSendThrowTypeError:()=>xo});var ra=Cd($f());function go(n){if(!n.RTCIceCandidate||n.RTCIceCandidate&&"foundation"in n.RTCIceCandidate.prototype)return;let e=n.RTCIceCandidate;n.RTCIceCandidate=function(i){if(typeof i=="object"&&i.candidate&&i.candidate.indexOf("a=")===0&&(i=JSON.parse(JSON.stringify(i)),i.candidate=i.candidate.substring(2)),i.candidate&&i.candidate.length){let s=new e(i),r=ra.default.parseCandidate(i.candidate);for(let a in r)a in s||Object.defineProperty(s,a,{value:r[a]});return s.toJSON=function(){return{candidate:s.candidate,sdpMid:s.sdpMid,sdpMLineIndex:s.sdpMLineIndex,usernameFragment:s.usernameFragment}},s}return new e(i)},n.RTCIceCandidate.prototype=e.prototype,Li(n,"icecandidate",t=>(t.candidate&&Object.defineProperty(t,"candidate",{value:new n.RTCIceCandidate(t.candidate),writable:"false"}),t))}function au(n){!n.RTCIceCandidate||n.RTCIceCandidate&&"relayProtocol"in n.RTCIceCandidate.prototype||Li(n,"icecandidate",e=>{if(e.candidate){let t=ra.default.parseCandidate(e.candidate.candidate);t.type==="relay"&&(e.candidate.relayProtocol={0:"tls",1:"tcp",2:"udp"}[t.priority>>24])}return e})}function _o(n,e){if(!n.RTCPeerConnection||e.browser==="chrome"&&e.version>102||e.browser==="firefox"&&e.version>=113)return;"sctp"in n.RTCPeerConnection.prototype||Object.defineProperty(n.RTCPeerConnection.prototype,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp}});let t=function(o){if(!o||!o.sdp)return!1;let c=ra.default.splitSections(o.sdp);return c.shift(),c.some(l=>{let u=ra.default.parseMLine(l);return u&&u.kind==="application"&&u.protocol.indexOf("SCTP")!==-1})},i=function(o){let c=o.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(c===null||c.length<2)return-1;let l=parseInt(c[1],10);return l!==l?-1:l},s=function(o){let c=65536;return e.browser==="firefox"&&(e.version<57?o===-1?c=16384:c=2147483637:e.version<60?c=e.version===57?65535:65536:c=2147483637),c},r=function(o,c){let l=65536;e.browser==="firefox"&&e.version===57&&(l=65535);let u=ra.default.matchPrefix(o.sdp,"a=max-message-size:");return u.length>0?l=parseInt(u[0].substring(19),10):e.browser==="firefox"&&c!==-1&&(l=2147483637),l},a=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){if(this._sctp=null,e.browser==="chrome"&&e.version>=76){let{sdpSemantics:c}=this.getConfiguration();c==="plan-b"&&Object.defineProperty(this,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp},enumerable:!0,configurable:!0})}if(t(arguments[0])){let c=i(arguments[0]),l=s(c),u=r(arguments[0],c),h;l===0&&u===0?h=Number.POSITIVE_INFINITY:l===0||u===0?h=Math.max(l,u):h=Math.min(l,u);let f={};Object.defineProperty(f,"maxMessageSize",{get(){return h}}),this._sctp=f}return a.apply(this,arguments)}}function xo(n,e){if(!(n.RTCPeerConnection&&"createDataChannel"in n.RTCPeerConnection.prototype)||e.browser==="chrome"&&e.version>=149||e.browser==="firefox"&&e.version>60)return;function t(s,r){let a=s.send;s.send=function(){let c=arguments[0],l=c.length||c.size||c.byteLength;if(s.readyState==="open"&&r.sctp&&l>r.sctp.maxMessageSize)throw new TypeError("Message too large (can send a maximum of "+r.sctp.maxMessageSize+" bytes)");return a.apply(s,arguments)}}let i=n.RTCPeerConnection.prototype.createDataChannel;n.RTCPeerConnection.prototype.createDataChannel=function(){let r=i.apply(this,arguments);return t(r,this),r},Li(n,"datachannel",s=>(t(s.channel,s.target),s))}function ou(n){if(!n.RTCPeerConnection||"connectionState"in n.RTCPeerConnection.prototype)return;let e=n.RTCPeerConnection.prototype;Object.defineProperty(e,"connectionState",{get(){return{completed:"connected",checking:"connecting"}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(e,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(t){this._onconnectionstatechange&&(this.removeEventListener("connectionstatechange",this._onconnectionstatechange),delete this._onconnectionstatechange),t&&this.addEventListener("connectionstatechange",this._onconnectionstatechange=t)},enumerable:!0,configurable:!0}),["setLocalDescription","setRemoteDescription"].forEach(t=>{let i=e[t];e[t]=function(){return this._connectionstatechangepoly||(this._connectionstatechangepoly=s=>{let r=s.target;if(r._lastConnectionState!==r.connectionState){r._lastConnectionState=r.connectionState;let a=new Event("connectionstatechange",s);r.dispatchEvent(a)}return s},this.addEventListener("iceconnectionstatechange",this._connectionstatechangepoly)),i.apply(this,arguments)}})}function cu(n,e){if(!n.RTCPeerConnection||e.browser==="chrome"&&e.version>=71||e.browser==="safari"&&e._safariVersion>=13.1)return;let t=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(s){if(s&&s.sdp&&s.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){let r=s.sdp.split(`
`).filter(a=>a.trim()!=="a=extmap-allow-mixed").join(`
`);n.RTCSessionDescription&&s instanceof n.RTCSessionDescription?arguments[0]=new n.RTCSessionDescription({type:s.type,sdp:r}):s.sdp=r}return t.apply(this,arguments)}}function vo(n,e){if(!(n.RTCPeerConnection&&n.RTCPeerConnection.prototype))return;let t=n.RTCPeerConnection.prototype.addIceCandidate;!t||t.length===0||(n.RTCPeerConnection.prototype.addIceCandidate=function(){return arguments[0]?(e.browser==="chrome"&&e.version<78||e.browser==="firefox"&&e.version<68||e.browser==="safari")&&arguments[0]&&arguments[0].candidate===""?Promise.resolve():t.apply(this,arguments):(arguments[1]&&arguments[1].apply(null),Promise.resolve())})}function yo(n,e){if(!(n.RTCPeerConnection&&n.RTCPeerConnection.prototype))return;let t=n.RTCPeerConnection.prototype.setLocalDescription;!t||t.length===0||(n.RTCPeerConnection.prototype.setLocalDescription=function(){let s=arguments[0]||{};if(typeof s!="object"||s.type&&s.sdp)return t.apply(this,arguments);if(s={type:s.type,sdp:s.sdp},!s.type)switch(this.signalingState){case"stable":case"have-local-offer":case"have-remote-pranswer":s.type="offer";break;default:s.type="answer";break}return s.sdp||s.type!=="offer"&&s.type!=="answer"?t.apply(this,[s]):(s.type==="offer"?this.createOffer:this.createAnswer).apply(this).then(a=>t.apply(this,[a]))})}var vM=Cd($f());function d0({window:n}={},e={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){let t=mo,i=c0(n),s={browserDetails:i,commonShim:Yf,extractVersion:ia,disableLog:a0,disableWarnings:o0,sdp:vM};switch(i.browser){case"chrome":if(!tu||!eu||!e.shimChrome)return t("Chrome shim is not included in this adapter release."),s;if(i.version===null)return t("Chrome shim can not determine version, not shimming."),s;t("adapter.js shimming chrome."),s.browserShim=tu,vo(n,i),yo(n,i),Ql(n,i),bf(n,i),eu(n,i),Sf(n,i),Af(n,i),Tf(n,i),Ef(n,i),wf(n,i),go(n,i),au(n,i),ou(n,i),_o(n,i),xo(n,i),cu(n,i);break;case"firefox":if(!su||!iu||!e.shimFirefox)return t("Firefox shim is not included in this adapter release."),s;t("adapter.js shimming firefox."),s.browserShim=su,vo(n,i),yo(n,i),nu(n,i),iu(n,i),Rf(n,i),Cf(n,i),Lf(n,i),Pf(n,i),If(n,i),Df(n,i),Nf(n,i),Uf(n,i),Ff(n,i),Of(n,i),go(n,i),ou(n,i),_o(n,i),xo(n,i);break;case"safari":if(!ru||!e.shimSafari)return t("Safari shim is not included in this adapter release."),s;t("adapter.js shimming safari."),s.browserShim=ru,vo(n,i),yo(n,i),Gf(n,i),Wf(n,i),kf(n,i),Bf(n,i),zf(n,i),Hf(n,i),Vf(n,i),qf(n,i),go(n,i),au(n,i),_o(n,i),xo(n,i),cu(n,i);break;default:t("Unsupported browser!");break}return s}var yM=d0({window:typeof window>"u"?void 0:window}),jf=yM;function nr(n,e,t,i){Object.defineProperty(n,e,{get:t,set:i,enumerable:!0,configurable:!0})}var uu=class{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=e=>{let t=[],i=e.byteLength,s=Math.ceil(i/this.chunkedMTU),r=0,a=0;for(;a<i;){let o=Math.min(i,a+this.chunkedMTU),c=e.slice(a,o),l={__peerData:this._dataCount,n:r,data:c,total:s};t.push(l),a=o,r++}return this._dataCount++,t}}};function MM(n){let e=0;for(let s of n)e+=s.byteLength;let t=new Uint8Array(e),i=0;for(let s of n)t.set(s,i),i+=s.byteLength;return t}var Zf=jf.default||jf,Mo=new class{isWebRTCSupported(){return typeof RTCPeerConnection<"u"}isBrowserSupported(){let n=this.getBrowser(),e=this.getVersion();return this.supportedBrowsers.includes(n)?n==="chrome"?e>=this.minChromeVersion:n==="firefox"?e>=this.minFirefoxVersion:n==="safari"?!this.isIOS&&e>=this.minSafariVersion:!1:!1}getBrowser(){return Zf.browserDetails.browser}getVersion(){return Zf.browserDetails.version||0}isUnifiedPlanSupported(){let n=this.getBrowser(),e=Zf.browserDetails.version||0;if(n==="chrome"&&e<this.minChromeVersion)return!1;if(n==="firefox"&&e>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!("currentDirection"in RTCRtpTransceiver.prototype))return!1;let t,i=!1;try{t=new RTCPeerConnection,t.addTransceiver("audio"),i=!0}catch{}finally{t&&t.close()}return i}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator<"u"?["iPad","iPhone","iPod"].includes(navigator.platform):!1,this.supportedBrowsers=["firefox","chrome","safari"],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},bM=n=>!n||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(n),m0=()=>Math.random().toString(36).slice(2),p0={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"},Jf=class extends uu{noop(){}blobToArrayBuffer(e,t){let i=new FileReader;return i.onload=function(s){s.target&&t(s.target.result)},i.readAsArrayBuffer(e),i}binaryStringToArrayBuffer(e){let t=new Uint8Array(e.length);for(let i=0;i<e.length;i++)t[i]=e.charCodeAt(i)&255;return t.buffer}isSecure(){return location.protocol==="https:"}constructor(...e){super(...e),this.CLOUD_HOST="0.peerjs.com",this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=p0,this.browser=Mo.getBrowser(),this.browserVersion=Mo.getVersion(),this.pack=xf,this.unpack=_f,this.supports=(function(){let t={browser:Mo.isBrowserSupported(),webRTC:Mo.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!t.webRTC)return t;let i;try{i=new RTCPeerConnection(p0),t.audioVideo=!0;let s;try{s=i.createDataChannel("_PEERJSTEST",{ordered:!0}),t.data=!0,t.reliable=!!s.ordered;try{s.binaryType="blob",t.binaryBlob=!Mo.isIOS}catch{}}catch{}finally{s&&s.close()}}catch{}finally{i&&i.close()}return t})(),this.validateId=bM,this.randomToken=m0}},Sn=new Jf,SM="PeerJS: ";var Kf=class{get logLevel(){return this._logLevel}set logLevel(e){this._logLevel=e}log(...e){this._logLevel>=3&&this._print(3,...e)}warn(...e){this._logLevel>=2&&this._print(2,...e)}error(...e){this._logLevel>=1&&this._print(1,...e)}setLogFunction(e){this._print=e}_print(e,...t){let i=[SM,...t];for(let s in i)i[s]instanceof Error&&(i[s]="("+i[s].name+") "+i[s].message);e>=3?console.log(...i):e>=2?console.warn("WARNING",...i):e>=1&&console.error("ERROR",...i)}constructor(){this._logLevel=0}},we=new Kf,rd={},TM=Object.prototype.hasOwnProperty,yn="~";function So(){}Object.create&&(So.prototype=Object.create(null),new So().__proto__||(yn=!1));function EM(n,e,t){this.fn=n,this.context=e,this.once=t||!1}function g0(n,e,t,i,s){if(typeof t!="function")throw new TypeError("The listener must be a function");var r=new EM(t,i||n,s),a=yn?yn+e:e;return n._events[a]?n._events[a].fn?n._events[a]=[n._events[a],r]:n._events[a].push(r):(n._events[a]=r,n._eventsCount++),n}function lu(n,e){--n._eventsCount===0?n._events=new So:delete n._events[e]}function fn(){this._events=new So,this._eventsCount=0}fn.prototype.eventNames=function(){var e=[],t,i;if(this._eventsCount===0)return e;for(i in t=this._events)TM.call(t,i)&&e.push(yn?i.slice(1):i);return Object.getOwnPropertySymbols?e.concat(Object.getOwnPropertySymbols(t)):e};fn.prototype.listeners=function(e){var t=yn?yn+e:e,i=this._events[t];if(!i)return[];if(i.fn)return[i.fn];for(var s=0,r=i.length,a=new Array(r);s<r;s++)a[s]=i[s].fn;return a};fn.prototype.listenerCount=function(e){var t=yn?yn+e:e,i=this._events[t];return i?i.fn?1:i.length:0};fn.prototype.emit=function(e,t,i,s,r,a){var o=yn?yn+e:e;if(!this._events[o])return!1;var c=this._events[o],l=arguments.length,u,h;if(c.fn){switch(c.once&&this.removeListener(e,c.fn,void 0,!0),l){case 1:return c.fn.call(c.context),!0;case 2:return c.fn.call(c.context,t),!0;case 3:return c.fn.call(c.context,t,i),!0;case 4:return c.fn.call(c.context,t,i,s),!0;case 5:return c.fn.call(c.context,t,i,s,r),!0;case 6:return c.fn.call(c.context,t,i,s,r,a),!0}for(h=1,u=new Array(l-1);h<l;h++)u[h-1]=arguments[h];c.fn.apply(c.context,u)}else{var f=c.length,d;for(h=0;h<f;h++)switch(c[h].once&&this.removeListener(e,c[h].fn,void 0,!0),l){case 1:c[h].fn.call(c[h].context);break;case 2:c[h].fn.call(c[h].context,t);break;case 3:c[h].fn.call(c[h].context,t,i);break;case 4:c[h].fn.call(c[h].context,t,i,s);break;default:if(!u)for(d=1,u=new Array(l-1);d<l;d++)u[d-1]=arguments[d];c[h].fn.apply(c[h].context,u)}}return!0};fn.prototype.on=function(e,t,i){return g0(this,e,t,i,!1)};fn.prototype.once=function(e,t,i){return g0(this,e,t,i,!0)};fn.prototype.removeListener=function(e,t,i,s){var r=yn?yn+e:e;if(!this._events[r])return this;if(!t)return lu(this,r),this;var a=this._events[r];if(a.fn)a.fn===t&&(!s||a.once)&&(!i||a.context===i)&&lu(this,r);else{for(var o=0,c=[],l=a.length;o<l;o++)(a[o].fn!==t||s&&!a[o].once||i&&a[o].context!==i)&&c.push(a[o]);c.length?this._events[r]=c.length===1?c[0]:c:lu(this,r)}return this};fn.prototype.removeAllListeners=function(e){var t;return e?(t=yn?yn+e:e,this._events[t]&&lu(this,t)):(this._events=new So,this._eventsCount=0),this};fn.prototype.off=fn.prototype.removeListener;fn.prototype.addListener=fn.prototype.on;fn.prefixed=yn;fn.EventEmitter=fn;rd=fn;var ir={};nr(ir,"ConnectionType",()=>Ss);nr(ir,"PeerErrorType",()=>Wt);nr(ir,"BaseConnectionErrorType",()=>Qf);nr(ir,"DataConnectionErrorType",()=>ad);nr(ir,"SerializationType",()=>_u);nr(ir,"SocketEventType",()=>bs);nr(ir,"ServerMessageType",()=>hn);var Ss=(function(n){return n.Data="data",n.Media="media",n})({}),Wt=(function(n){return n.BrowserIncompatible="browser-incompatible",n.Disconnected="disconnected",n.InvalidID="invalid-id",n.InvalidKey="invalid-key",n.Network="network",n.PeerUnavailable="peer-unavailable",n.SslUnavailable="ssl-unavailable",n.ServerError="server-error",n.SocketError="socket-error",n.SocketClosed="socket-closed",n.UnavailableID="unavailable-id",n.WebRTC="webrtc",n})({}),Qf=(function(n){return n.NegotiationFailed="negotiation-failed",n.ConnectionClosed="connection-closed",n})({}),ad=(function(n){return n.NotOpenYet="not-open-yet",n.MessageToBig="message-too-big",n})({}),_u=(function(n){return n.Binary="binary",n.BinaryUTF8="binary-utf8",n.JSON="json",n.None="raw",n})({}),bs=(function(n){return n.Message="message",n.Disconnected="disconnected",n.Error="error",n.Close="close",n})({}),hn=(function(n){return n.Heartbeat="HEARTBEAT",n.Candidate="CANDIDATE",n.Offer="OFFER",n.Answer="ANSWER",n.Open="OPEN",n.Error="ERROR",n.IdTaken="ID-TAKEN",n.InvalidKey="INVALID-KEY",n.Leave="LEAVE",n.Expire="EXPIRE",n})({}),_0="1.5.5",ed=class extends rd.EventEmitter{constructor(e,t,i,s,r,a=5e3){super(),this.pingInterval=a,this._disconnected=!0,this._messagesQueue=[];let o=e?"wss://":"ws://";this._baseUrl=o+t+":"+i+s+"peerjs?key="+r}start(e,t){this._id=e;let i=`${this._baseUrl}&id=${e}&token=${t}`;this._socket||!this._disconnected||(this._socket=new WebSocket(i+"&version="+_0),this._disconnected=!1,this._socket.onmessage=s=>{let r;try{r=JSON.parse(s.data),we.log("Server message received:",r)}catch{we.log("Invalid server message",s.data);return}this.emit(bs.Message,r)},this._socket.onclose=s=>{this._disconnected||(we.log("Socket closed.",s),this._cleanup(),this._disconnected=!0,this.emit(bs.Disconnected))},this._socket.onopen=()=>{this._disconnected||(this._sendQueuedMessages(),we.log("Socket open"),this._scheduleHeartbeat())})}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){we.log("Cannot send heartbeat, because socket closed");return}let e=JSON.stringify({type:hn.Heartbeat});this._socket.send(e),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){let e=[...this._messagesQueue];this._messagesQueue=[];for(let t of e)this.send(t)}send(e){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(e);return}if(!e.type){this.emit(bs.Error,"Invalid message");return}if(!this._wsOpen())return;let t=JSON.stringify(e);this._socket.send(t)}close(){this._disconnected||(this._cleanup(),this._disconnected=!0)}_cleanup(){this._socket&&(this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),this._socket=void 0),clearTimeout(this._wsPingTimer)}},hu=class{constructor(e){this.connection=e}startConnection(e){let t=this._startPeerConnection();if(this.connection.peerConnection=t,this.connection.type===Ss.Media&&e._stream&&this._addTracksToConnection(e._stream,t),e.originator){let i=this.connection,s={ordered:!!e.reliable},r=t.createDataChannel(i.label,s);i._initializeDataChannel(r),this._makeOffer()}else this.handleSDP("OFFER",e.sdp)}_startPeerConnection(){we.log("Creating RTCPeerConnection.");let e=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(e),e}_setupListeners(e){let t=this.connection.peer,i=this.connection.connectionId,s=this.connection.type,r=this.connection.provider;we.log("Listening for ICE candidates."),e.onicecandidate=a=>{!a.candidate||!a.candidate.candidate||(we.log(`Received ICE candidates for ${t}:`,a.candidate),r.socket.send({type:hn.Candidate,payload:{candidate:a.candidate,type:s,connectionId:i},dst:t}))},e.oniceconnectionstatechange=()=>{switch(e.iceConnectionState){case"failed":we.log("iceConnectionState is failed, closing connections to "+t),this.connection.emitError(Qf.NegotiationFailed,"Negotiation of connection to "+t+" failed."),this.connection.close();break;case"closed":we.log("iceConnectionState is closed, closing connections to "+t),this.connection.emitError(Qf.ConnectionClosed,"Connection to "+t+" closed."),this.connection.close();break;case"disconnected":we.log("iceConnectionState changed to disconnected on the connection with "+t);break;case"completed":e.onicecandidate=()=>{};break}this.connection.emit("iceStateChanged",e.iceConnectionState)},we.log("Listening for data channel"),e.ondatachannel=a=>{we.log("Received data channel");let o=a.channel;r.getConnection(t,i)._initializeDataChannel(o)},we.log("Listening for remote stream"),e.ontrack=a=>{we.log("Received remote stream");let o=a.streams[0],c=r.getConnection(t,i);if(c.type===Ss.Media){let l=c;this._addStreamToMediaConnection(o,l)}}}cleanup(){we.log("Cleaning up PeerConnection to "+this.connection.peer);let e=this.connection.peerConnection;if(!e)return;this.connection.peerConnection=null,e.onicecandidate=e.oniceconnectionstatechange=e.ondatachannel=e.ontrack=()=>{};let t=e.signalingState!=="closed",i=!1,s=this.connection.dataChannel;s&&(i=!!s.readyState&&s.readyState!=="closed"),(t||i)&&e.close()}async _makeOffer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let i=await e.createOffer(this.connection.options.constraints);we.log("Created offer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(i.sdp=this.connection.options.sdpTransform(i.sdp)||i.sdp);try{await e.setLocalDescription(i),we.log("Set localDescription:",i,`for:${this.connection.peer}`);let s={sdp:i,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===Ss.Data){let r=this.connection;s={...s,label:r.label,reliable:r.reliable,serialization:r.serialization}}t.socket.send({type:hn.Offer,payload:s,dst:this.connection.peer})}catch(s){s!="OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer"&&(t.emitError(Wt.WebRTC,s),we.log("Failed to setLocalDescription, ",s))}}catch(i){t.emitError(Wt.WebRTC,i),we.log("Failed to createOffer, ",i)}}async _makeAnswer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let i=await e.createAnswer();we.log("Created answer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(i.sdp=this.connection.options.sdpTransform(i.sdp)||i.sdp);try{await e.setLocalDescription(i),we.log("Set localDescription:",i,`for:${this.connection.peer}`),t.socket.send({type:hn.Answer,payload:{sdp:i,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(s){t.emitError(Wt.WebRTC,s),we.log("Failed to setLocalDescription, ",s)}}catch(i){t.emitError(Wt.WebRTC,i),we.log("Failed to create answer, ",i)}}async handleSDP(e,t){t=new RTCSessionDescription(t);let i=this.connection.peerConnection,s=this.connection.provider;we.log("Setting remote description",t);let r=this;try{await i.setRemoteDescription(t),we.log(`Set remoteDescription:${e} for:${this.connection.peer}`),e==="OFFER"&&await r._makeAnswer()}catch(a){s.emitError(Wt.WebRTC,a),we.log("Failed to setRemoteDescription, ",a)}}async handleCandidate(e){we.log("handleCandidate:",e);try{await this.connection.peerConnection.addIceCandidate(e),we.log(`Added ICE candidate for:${this.connection.peer}`)}catch(t){this.connection.provider.emitError(Wt.WebRTC,t),we.log("Failed to handleCandidate, ",t)}}_addTracksToConnection(e,t){if(we.log(`add tracks from stream ${e.id} to peer connection`),!t.addTrack)return we.error("Your browser does't support RTCPeerConnection#addTrack. Ignored.");e.getTracks().forEach(i=>{t.addTrack(i,e)})}_addStreamToMediaConnection(e,t){we.log(`add stream ${e.id} to media connection ${t.connectionId}`),t.addStream(e)}},fu=class extends rd.EventEmitter{emitError(e,t){we.error("Error:",t),this.emit("error",new td(`${e}`,t))}},td=class extends Error{constructor(e,t){typeof t=="string"?super(t):(super(),Object.assign(this,t)),this.type=e}},du=class extends fu{get open(){return this._open}constructor(e,t,i){super(),this.peer=e,this.provider=t,this.options=i,this._open=!1,this.metadata=i.metadata}},pu=class n extends du{static#e=this.ID_PREFIX="mc_";get type(){return Ss.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(e,t,i){super(e,t,i),this._localStream=this.options._stream,this.connectionId=this.options.connectionId||n.ID_PREFIX+Sn.randomToken(),this._negotiator=new hu(this),this._localStream&&this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{we.log(`DC#${this.connectionId} dc connection success`),this.emit("willCloseOnRemote")},this.dataChannel.onclose=()=>{we.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(e){we.log("Receiving stream",e),this._remoteStream=e,super.emit("stream",e)}handleMessage(e){let t=e.type,i=e.payload;switch(e.type){case hn.Answer:this._negotiator.handleSDP(t,i.sdp),this._open=!0;break;case hn.Candidate:this._negotiator.handleCandidate(i.candidate);break;default:we.warn(`Unrecognized message type:${t} from peer:${this.peer}`);break}}answer(e,t={}){if(this._localStream){we.warn("Local stream already exists on this MediaConnection. Are you answering a call twice?");return}this._localStream=e,t&&t.sdpTransform&&(this.options.sdpTransform=t.sdpTransform),this._negotiator.startConnection({...this.options._payload,_stream:e});let i=this.provider._getMessages(this.connectionId);for(let s of i)this.handleMessage(s);this._open=!0}close(){this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this._localStream=null,this._remoteStream=null,this.provider&&(this.provider._removeConnection(this),this.provider=null),this.options&&this.options._stream&&(this.options._stream=null),this.open&&(this._open=!1,super.emit("close"))}},nd=class{constructor(e){this._options=e}_buildRequest(e){let t=this._options.secure?"https":"http",{host:i,port:s,path:r,key:a}=this._options,o=new URL(`${t}://${i}:${s}${r}${a}/${e}`);return o.searchParams.set("ts",`${Date.now()}${Math.random()}`),o.searchParams.set("version",_0),fetch(o.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{let e=await this._buildRequest("id");if(e.status!==200)throw new Error(`Error. Status:${e.status}`);return e.text()}catch(e){we.error("Error retrieving ID",e);let t="";throw this._options.path==="/"&&this._options.host!==Sn.CLOUD_HOST&&(t=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),new Error("Could not get an ID from the server."+t)}}async listAllPeers(){try{let e=await this._buildRequest("peers");if(e.status!==200){if(e.status===401){let t="";throw this._options.host===Sn.CLOUD_HOST?t="It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.":t="You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.",new Error("It doesn't look like you have permission to list peers IDs. "+t)}throw new Error(`Error. Status:${e.status}`)}return e.json()}catch(e){throw we.error("Error retrieving list peers",e),new Error("Could not get list peers from the server."+e)}}},mu=class n extends du{static#e=this.ID_PREFIX="dc_";static#t=this.MAX_BUFFERED_AMOUNT=8388608;get type(){return Ss.Data}constructor(e,t,i){super(e,t,i),this.connectionId=this.options.connectionId||n.ID_PREFIX+m0(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new hu(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{we.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit("open")},this.dataChannel.onmessage=t=>{we.log(`DC#${this.connectionId} dc onmessage:`,t.data)},this.dataChannel.onclose=()=>{we.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this.provider&&(this.provider._removeConnection(this),this.provider=null),this.dataChannel&&(this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,this.dataChannel=null),this.open&&(this._open=!1,super.emit("close"))}send(e,t=!1){if(!this.open){this.emitError(ad.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");return}return this._send(e,t)}async handleMessage(e){let t=e.payload;switch(e.type){case hn.Answer:await this._negotiator.handleSDP(e.type,t.sdp);break;case hn.Candidate:await this._negotiator.handleCandidate(t.candidate);break;default:we.warn("Unrecognized message type:",e.type,"from peer:",this.peer);break}}},To=class extends mu{get bufferSize(){return this._bufferSize}_initializeDataChannel(e){super._initializeDataChannel(e),this.dataChannel.binaryType="arraybuffer",this.dataChannel.addEventListener("message",t=>this._handleDataMessage(t))}_bufferedSend(e){(this._buffering||!this._trySend(e))&&(this._buffer.push(e),this._bufferSize=this._buffer.length)}_trySend(e){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>mu.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(e)}catch(t){return we.error(`DC#:${this.connectionId} Error when sending:`,t),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open||this._buffer.length===0)return;let e=this._buffer[0];this._trySend(e)&&(this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer())}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._buffer=[],this._bufferSize=0,super.close()}constructor(...e){super(...e),this._buffer=[],this._bufferSize=0,this._buffering=!1}},bo=class extends To{close(e){super.close(e),this._chunkedData={}}constructor(e,t,i){super(e,t,i),this.chunker=new uu,this.serialization=_u.Binary,this._chunkedData={}}_handleDataMessage({data:e}){let t=_f(e),i=t.__peerData;if(i){if(i.type==="close"){this.close();return}this._handleChunk(t);return}this.emit("data",t)}_handleChunk(e){let t=e.__peerData,i=this._chunkedData[t]||{data:[],count:0,total:e.total};if(i.data[e.n]=new Uint8Array(e.data),i.count++,this._chunkedData[t]=i,i.total===i.count){delete this._chunkedData[t];let s=MM(i.data);this._handleDataMessage({data:s})}}_send(e,t){let i=xf(e);if(i instanceof Promise)return this._send_blob(i);if(!t&&i.byteLength>this.chunker.chunkedMTU){this._sendChunks(i);return}this._bufferedSend(i)}async _send_blob(e){let t=await e;if(t.byteLength>this.chunker.chunkedMTU){this._sendChunks(t);return}this._bufferedSend(t)}_sendChunks(e){let t=this.chunker.chunk(e);we.log(`DC#${this.connectionId} Try to send ${t.length} chunks...`);for(let i of t)this.send(i,!0)}},id=class extends To{_handleDataMessage({data:e}){super.emit("data",e)}_send(e,t){this._bufferedSend(e)}constructor(...e){super(...e),this.serialization=_u.None}},sd=class extends To{_handleDataMessage({data:e}){let t=this.parse(this.decoder.decode(e)),i=t.__peerData;if(i&&i.type==="close"){this.close();return}this.emit("data",t)}_send(e,t){let i=this.encoder.encode(this.stringify(e));if(i.byteLength>=Sn.chunkedMTU){this.emitError(ad.MessageToBig,"Message too big for JSON channel");return}this._bufferedSend(i)}constructor(...e){super(...e),this.serialization=_u.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}};var gu=class n extends fu{static#e=this.DEFAULT_KEY="peerjs";get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){let e=Object.create(null);for(let[t,i]of this._connections)e[t]=i;return e}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(e,t){super(),this._serializers={raw:id,json:sd,binary:bo,"binary-utf8":bo,default:bo},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let i;if(e&&e.constructor==Object?t=e:e&&(i=e.toString()),t={debug:0,host:Sn.CLOUD_HOST,port:Sn.CLOUD_PORT,path:"/",key:n.DEFAULT_KEY,token:Sn.randomToken(),config:Sn.defaultConfig,referrerPolicy:"strict-origin-when-cross-origin",serializers:{},...t},this._options=t,this._serializers={...this._serializers,...this.options.serializers},this._options.host==="/"&&(this._options.host=window.location.hostname),this._options.path&&(this._options.path[0]!=="/"&&(this._options.path="/"+this._options.path),this._options.path[this._options.path.length-1]!=="/"&&(this._options.path+="/")),this._options.secure===void 0&&this._options.host!==Sn.CLOUD_HOST?this._options.secure=Sn.isSecure():this._options.host==Sn.CLOUD_HOST&&(this._options.secure=!0),this._options.logFunction&&we.setLogFunction(this._options.logFunction),we.logLevel=this._options.debug||0,this._api=new nd(t),this._socket=this._createServerConnection(),!Sn.supports.audioVideo&&!Sn.supports.data){this._delayedAbort(Wt.BrowserIncompatible,"The current browser does not support WebRTC");return}if(i&&!Sn.validateId(i)){this._delayedAbort(Wt.InvalidID,`ID "${i}" is invalid`);return}i?this._initialize(i):this._api.retrieveId().then(s=>this._initialize(s)).catch(s=>this._abort(Wt.ServerError,s))}_createServerConnection(){let e=new ed(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return e.on(bs.Message,t=>{this._handleMessage(t)}),e.on(bs.Error,t=>{this._abort(Wt.SocketError,t)}),e.on(bs.Disconnected,()=>{this.disconnected||(this.emitError(Wt.Network,"Lost connection to server."),this.disconnect())}),e.on(bs.Close,()=>{this.disconnected||this._abort(Wt.SocketClosed,"Underlying socket is already closed.")}),e}_initialize(e){this._id=e,this.socket.start(e,this._options.token)}_handleMessage(e){let t=e.type,i=e.payload,s=e.src;switch(t){case hn.Open:this._lastServerId=this.id,this._open=!0,this.emit("open",this.id);break;case hn.Error:this._abort(Wt.ServerError,i.msg);break;case hn.IdTaken:this._abort(Wt.UnavailableID,`ID "${this.id}" is taken`);break;case hn.InvalidKey:this._abort(Wt.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case hn.Leave:we.log(`Received leave message from ${s}`),this._cleanupPeer(s),this._connections.delete(s);break;case hn.Expire:this.emitError(Wt.PeerUnavailable,`Could not connect to peer ${s}`);break;case hn.Offer:{let r=i.connectionId,a=this.getConnection(s,r);if(a&&(a.close(),we.warn(`Offer received for existing Connection ID:${r}`)),i.type===Ss.Media){let c=new pu(s,this,{connectionId:r,_payload:i,metadata:i.metadata});a=c,this._addConnection(s,a),this.emit("call",c)}else if(i.type===Ss.Data){let c=new this._serializers[i.serialization](s,this,{connectionId:r,_payload:i,metadata:i.metadata,label:i.label,serialization:i.serialization,reliable:i.reliable});a=c,this._addConnection(s,a),this.emit("connection",c)}else{we.warn(`Received malformed connection type:${i.type}`);return}let o=this._getMessages(r);for(let c of o)a.handleMessage(c);break}default:{if(!i){we.warn(`You received a malformed message from ${s} of type ${t}`);return}let r=i.connectionId,a=this.getConnection(s,r);a&&a.peerConnection?a.handleMessage(e):r?this._storeMessage(r,e):we.warn("You received an unrecognized message:",e);break}}}_storeMessage(e,t){this._lostMessages.has(e)||this._lostMessages.set(e,[]),this._lostMessages.get(e).push(t)}_getMessages(e){let t=this._lostMessages.get(e);return t?(this._lostMessages.delete(e),t):[]}connect(e,t={}){if(t={serialization:"default",...t},this.disconnected){we.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available."),this.emitError(Wt.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}let i=new this._serializers[t.serialization](e,this,t);return this._addConnection(e,i),i}call(e,t,i={}){if(this.disconnected){we.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect."),this.emitError(Wt.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}if(!t){we.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}let s=new pu(e,this,{...i,_stream:t});return this._addConnection(e,s),s}_addConnection(e,t){we.log(`add connection ${t.type}:${t.connectionId} to peerId:${e}`),this._connections.has(e)||this._connections.set(e,[]),this._connections.get(e).push(t)}_removeConnection(e){let t=this._connections.get(e.peer);if(t){let i=t.indexOf(e);i!==-1&&t.splice(i,1)}this._lostMessages.delete(e.connectionId)}getConnection(e,t){let i=this._connections.get(e);if(!i)return null;for(let s of i)if(s.connectionId===t)return s;return null}_delayedAbort(e,t){setTimeout(()=>{this._abort(e,t)},0)}_abort(e,t){we.error("Aborting!"),this.emitError(e,t),this._lastServerId?this.disconnect():this.destroy()}destroy(){this.destroyed||(we.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit("close"))}_cleanup(){for(let e of this._connections.keys())this._cleanupPeer(e),this._connections.delete(e);this.socket.removeAllListeners()}_cleanupPeer(e){let t=this._connections.get(e);if(t)for(let i of t)i.close()}disconnect(){if(this.disconnected)return;let e=this.id;we.log(`Disconnect peer with ID:${e}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=e,this._id=null,this.emit("disconnected",e)}reconnect(){if(this.disconnected&&!this.destroyed)we.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else{if(this.destroyed)throw new Error("This peer cannot reconnect to the server. It has already been destroyed.");if(!this.disconnected&&!this.open)we.error("In a hurry? We're still trying to make the initial connection!");else throw new Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}}listAllPeers(e=t=>{}){this._api.listAllPeers().then(t=>e(t)).catch(t=>this._abort(Wt.ServerError,t))}};var x0="ABCDEFGHJKMNPQRSTUVWXYZ23456789",v0="isla-candil-v1-",y0=()=>Array.from(crypto.getRandomValues(new Uint8Array(6)),n=>x0[n%x0.length]).join("");function M0({codigo:n,recibe:e,cambia:t}){let i=null,s=null,r=null,a=0,o=!1,c=0,l=[],u=[],h=location.hostname==="localhost"&&new URLSearchParams(location.search).get("peer"),f=h?{host:"localhost",port:+h,path:"/",config:{iceServers:[]}}:{},d={estado:"solo",error:"",get dentro(){return d.estado==="juntos"}},g=(E,T="")=>{d.estado=E,d.error=T,t?.(d)},_=()=>{let E=l.splice(0);u.length=0,E.forEach(T=>T.no(Error("sin conexi\xF3n")))};function m(E){if(s&&s!==E&&s.open){E.on("open",()=>{E.send({t:"lleno"}),setTimeout(()=>E.close(),300)});return}s=E,c=Date.now(),E.on("open",()=>{s===E&&(a=0,c=Date.now(),g("juntos"),e({t:"conectado"}))}),E.on("data",A=>{if(!(s!==E||!A||typeof A!="object"||typeof A.t!="string")){if(c=Date.now(),A.t==="lleno"){r=null,g("fallo","Ya hay otra persona en esa isla.");return}if(A.t!=="q"){if(/^x-/.test(A.t)){let b=l.findIndex(x=>x.t.includes(A.t));b>=0?l.splice(b,1)[0].si(A):u.length<40&&u.push(A);return}e(A)}}});let T=()=>{s===E&&(s=null,_(),e({t:"adios"}),r&&o?(g("buscando"),setTimeout(p,2500)):g(i?.open?"espera":"solo"))};E.on("close",T),E.on("error",T)}function p(){if(!o||!r||s?.open)return;if(a++>25){g("fallo","No he podido encontrar el otro m\xF3vil.");return}if(!i?.open){i?.disconnected&&!i.destroyed&&i.reconnect(),setTimeout(p,2500);return}let E=i.connect(v0+r,{reliable:!0,serialization:"json"});m(E),setTimeout(()=>{if(s===E&&!E.open){s=null;try{E.close()}catch{}p()}},9e3)}function v(){if(o=!0,i&&!i.destroyed){i.disconnected&&i.reconnect();return}g("abriendo"),i=new gu(v0+n,f),i.on("open",()=>{s?.open||g(r?"buscando":"espera"),r&&p()}),i.on("connection",m),i.on("disconnected",()=>{o&&!i.destroyed&&setTimeout(()=>{try{i.disconnected&&i.reconnect()}catch{}},3e3)}),i.on("error",E=>{E.type==="peer-unavailable"?(s=null,a>3&&g("buscando","Todav\xEDa no lo encuentro. \xBFTiene el otro m\xF3vil abierta la isla para jugar a dos?"),setTimeout(p,3e3)):s?.open||(g("fallo",E.type==="unavailable-id"?"Tu c\xF3digo est\xE1 abierto en otra ventana. Ci\xE9rrala y prueba otra vez.":"No hay conexi\xF3n con el servicio que une los m\xF3viles. Revisa Internet."),["unavailable-id","network","server-error","socket-error","browser-incompatible"].includes(E.type)&&(i.destroy(),i=null))})}return d.abre=()=>{r=null,v()},d.une=E=>{r=E,a=0;let T=i?.open;v(),T&&(g("buscando"),p())},d.cierra=()=>{o=!1,r=null;let E=s;s=null;try{E?.close()}catch{}_();try{i?.destroy()}catch{}i=null,e({t:"adios"}),g("solo")},d.manda=E=>{if(s?.open)try{s.send(E)}catch{}},d.espera=(...E)=>{let T=u.findIndex(A=>E.includes(A.t));return T>=0?Promise.resolve(u.splice(T,1)[0]):d.dentro?new Promise((A,b)=>l.push({t:E,si:A,no:b})):Promise.reject(Error("sin conexi\xF3n"))},d.limpia=()=>{u.length=0},setInterval(()=>{if(s?.open&&(d.manda({t:"q"}),Date.now()-c>14e3))try{s.close()}catch{}},3e3),document.addEventListener("visibilitychange",()=>{!document.hidden&&o&&(c=Date.now(),i?.disconnected&&!i.destroyed&&i.reconnect(),r&&!s&&(a=0,p()))}),d}var xu=(n,e=0,t=0)=>[Xe[n][0]+e,Xe[n][1]+t],b0={chivasca:"narvito",narvito:"musgopo",musgopo:"chivasca"},Yn={candela:{n:"Candela",look:{p:2,pelo:"#d8d3dc",ropa:"#e8553f",pan:"#5b4a5e",piel:"#eebf98",bata:1},en:xu("pueblo",3.2,3)},alba:{n:"Alba",look:{p:1,pelo:"#c9653a",ropa:"#ff8fa8",ropa2:"#fff",pan:"#fff"},en:[-12.6,41.8]},tobias:{n:"Tob\xEDas",look:{p:0,pelo:"#3a2a2a",ropa:"#3f8fd0",piel:"#c98d62",barba:1},en:[5.6,40.9]},cosme:{n:"Cosme",look:{p:0,pelo:"#e6e1e8",ropa:"#6aa84f",gorro:"#8a6d3b"},ruta:[[-12,52],[-4,54],[4,50],[-3,40]],habla:["Las hierbas no muerden, pero lo que vive dentro s\xED.","F\xEDjate en los tipos: el agua apaga el fuego, el fuego quema las plantas y las plantas se beben el agua.","De noche la isla cambia. Yo a esa hora prefiero mi sill\xF3n.","Un brumo dormido o paralizado se captura mucho mejor. Me lo ense\xF1\xF3 mi abuela."]},lila:{n:"Lila",look:{p:3,pelo:"#2c2230",ropa:"#9a74c9",piel:"#8f5f42"},en:[-19,52],habla:["Estoy haciendo un cuaderno con todos los brumos de la isla.","Si consigues ocho distintos, ven a verme y te doy algo que brilla."]},vera:{n:"Vera",look:{p:4,pelo:"#e0568a",ropa:"#4b3a8a",ropa2:"#ffc83d",pan:"#2a2140"},en:[-5.4,25]},nel:{n:"Nel",tr:1,look:{p:0,pelo:"#d9a441",ropa:"#3fa446",gorro:"#3fa446"},ruta:[[-14,14],[-4,12],[8,16],[-2,20]],eq:[["plumeta",4],["guijo",4]],a:"\xA1Eh, t\xFA! \xA1Mis brumos y yo llevamos toda la ma\xF1ana entrenando!",b:"Vaya paliza. \xBFMe ense\xF1as ese truco?"},iria:{n:"Iria",tr:1,look:{p:1,pelo:"#7a3b22",ropa:"#ff9f3a",pan:"#5b3a78"},ruta:[[-18,-2],[-8,-6],[0,-2],[-10,6]],eq:[["zumbix",5],["plumeta",5]],a:"Zumbix ha notado electricidad en el aire. \xA1Eres t\xFA!",b:"Se nos han fundido los plomos."},marcos:{n:"Marcos",tr:1,look:{p:3,pelo:"#40261a",ropa:"#4ab8ff",piel:"#a86f4a",pan:"#f0e2c0"},ruta:[[8,78],[16,72],[6,66],[-4,74]],eq:[["medulina",6],["narvito",6]],a:"La marea est\xE1 perfecta para un combate.",b:"Me has dejado seco."},gus:{n:"Gus",tr:1,look:{p:0,pelo:"#a0522d",ropa:"#8a6d3b",gorro:"#5b7a3a",barba:1},ruta:[[-40,-10],[-46,-18],[-38,-22],[-34,-12]],eq:[["musgopo",7],["cascarin",7]],a:"En este bosque mando yo. Bueno, yo y Musgopo.",b:"Los \xE1rboles no van a hablar de otra cosa."},tina:{n:"Tina",tr:1,look:{p:2,pelo:"#30203a",ropa:"#5fc2b0"},ruta:[[-58,-10],[-66,-16],[-60,-26],[-52,-18]],eq:[["zumbix",8],["plumeta",8],["musgopo",8]],a:"\xA1Chsss! Vas a asustar a los brumos. Mejor luchamos.",b:"Tu equipo sabe moverse sin hacer ruido."},noa:{n:"Noa",tr:1,look:{p:1,pelo:"#1f2a4a",ropa:"#2a8fe0",piel:"#d9a57c"},ruta:[[34,20],[32,32],[36,42],[30,26]],eq:[["narvito",10],["medulina",10]],a:"El lago refleja a quien va a perder. \xBFTe asomas?",b:"Pues s\xED que me reflejaba a m\xED."},hugo:{n:"Hugo",tr:1,look:{p:4,pelo:"#e8553f",ropa:"#3a3a48",ropa2:"#ff7a1a"},ruta:[[20,-22],[28,-26],[22,-30],[14,-24]],eq:[["tiznito",12],["guijo",12]],a:"Aqu\xED arriba solo sube quien aguanta el calor.",b:"Me has bajado los humos."},sara:{n:"Sara",tr:1,look:{p:2,pelo:"#f0d9a0",ropa:"#a83a5a"},ruta:[[52,-30],[60,-38],[66,-48],[56,-36]],eq:[["draguin",13],["mordonte",13]],a:"Busco dragones. T\xFA me sirves para calentar.",b:"Con esa fuerza, a lo mejor el drag\xF3n eres t\xFA."},olmo:{n:"Olmo",gu:1,look:{p:2,pelo:"#e6e1d0",ropa:"#3f8f45",ropa2:"#d9b493",barba:1,bata:1},en:xu("gBosque",0,-2.4),eq:[["cascarin",8],["musgopo",9],["musgopo",10]],a:"La chispa verde es del bosque. Demu\xE9strame que se la vas a devolver a la isla y no a tu bolsillo.",b:"El bosque se f\xEDa de ti. Toma la chispa verde."},marina:{n:"Marina",gu:1,look:{p:1,pelo:"#2a6fc0",ropa:"#dff0ff",ropa2:"#2a8fe0",pan:"#2a6fc0",piel:"#c98d62"},en:xu("gLago",0,-2.4),eq:[["narvito",11],["medulina",12],["zumbix",12]],a:"La chispa azul no se compra ni se pide. Se gana.",b:"Fluyes bien. La chispa azul es tuya."},ceniza:{n:"Ceniza",gu:1,look:{p:4,pelo:"#d9d4e6",ropa:"#5a1f2a",ropa2:"#ff7a1a",pan:"#2a1a24",piel:"#8f5f42"},en:xu("gVolcan",0,-2.4),eq:[["tiznito",14],["guijo",15],["cabrascua",16]],a:"Muchos llegan hasta aqu\xED. Casi todos bajan rodando.",b:"T\xFA no ruedas. Ll\xE9vate la chispa roja, y corre antes de que me arrepienta."}},vu=[["Un faro apagado","Habla con Candela, junto a la fuente.",()=>Yn.candela.en],["La primera rival","Vera te espera en la salida norte del pueblo.",()=>Yn.vera.en],["Tu primer candil","Ac\xE9rcate a un brumo en la pradera, debil\xEDtalo y l\xE1nzale un candil.",()=>[-6,6]],["Un equipo de verdad","Re\xFAne 3 brumos y gana a 2 entrenadores.",()=>[-4,14]],["La chispa verde","Gana a Olmo en el Bosque Musgoso. Mejor con nivel 10.",()=>Yn.olmo.en],["La chispa azul","Gana a Marina en el Lago Espejo. Mejor con nivel 13.",()=>Yn.marina.en],["Vera ha mejorado","Vera te corta el paso camino del monte.",()=>[8,-17]],["La chispa roja","Gana a Ceniza en el Monte Rescoldo. Mejor con nivel 16.",()=>Yn.ceniza.en],["Encender el faro","Lleva las tres chispas a Candela, al pie del faro.",()=>[22,69]],["El primer farol","Una luz brilla en la cima del Monte Rescoldo.",()=>Xe.cima],["Cap\xEDtulo 1 completado","Sigue explorando: evoluciones, criaturas raras, revanchas y duelos.",()=>null]],S0=[[-26,40],[18,50],[-34,70],[36,72],[-20,20],[14,0],[20,26],[-30,8],[-44,-30],[-72,-20],[-60,-44],[-50,-4],[-30,-30],[0,-30],[-10,-46],[44,48],[70,42],[76,22],[30,-8],[54,2],[40,-26],[62,-30],[76,-52],[50,-76],[30,-66],[47,-60],[-70,10],[-50,40],[-10,84],[4,26]];var ud="isla-candil-1",As=new qs({canvas:Le("#c"),antialias:!0,powerPreference:"high-performance"});As.shadowMap.enabled=!0;As.shadowMap.type=Bs;var Ao=Math.min(devicePixelRatio,2);As.setPixelRatio(Ao);var Tn=new kt(55,1,.1,500),hd=()=>{As.setSize(innerWidth,innerHeight,!1),Tn.aspect=innerWidth/innerHeight,Tn.fov=Tn.aspect<1?62:48,Tn.updateProjectionMatrix()};addEventListener("resize",hd);hd();var N=null,rn=null,Mu=0,Ft=0,je=!0,I0=0,Ni=()=>Date.now()/1e3+Mu,AM=()=>Ni()/780%1,L0=()=>({v:1,nom:"",look:0,eq:[],caja:[],bolsa:{candil:0,baya:0},din:200,paso:0,vistos:{},tengo:{},venc:{},cof:{},pos:[-4,51.5],rum:Math.PI,cod:y0(),amigo:"",cebo:0,son:1,rap:0,ch:0,regalo:0}),wM=()=>{try{let n=JSON.parse(localStorage.getItem(ud));return n?.v===1?{...L0(),...n}:null}catch{return null}},Un=()=>{if(I0=0,!!N?.nom){N.pos=[+ee.p.x.toFixed(1),+ee.p.z.toFixed(1)];try{localStorage.setItem(ud,JSON.stringify(N))}catch{}}},Ui=[{p:0,pelo:"#5b3324",ropa:"#ff5a4e"},{p:4,pelo:"#e8b13a",ropa:"#2a8fe0",piel:"#f2c09a"},{p:1,pelo:"#a3442a",ropa:"#3fa446"},{p:3,pelo:"#2a1c1a",ropa:"#ffc83d",piel:"#9a6844"},{p:2,pelo:"#2c2440",ropa:"#9a74c9",piel:"#e2ad84"},{p:0,pelo:"#22202a",ropa:"#2fa39a",gorro:"#ff5a4e",piel:"#d59c70"}],ee={p:new L(-4,0,51.5),rum:Math.PI,v:0,vy:0,aire:0,g:null,sig:null,sp:new L,sv:0,sk:""},fe={dentro:!1,p:new L,q:null,g:null,sig:null,sp:new L,nom:"",rum:0,v:0},Qi=Math.PI,Po=.34,D0=7.2,N0=()=>N.eq.find(n=>n.ps>0)||N.eq[0],Nn=(n,e=1)=>{N.bolsa[n]=(N.bolsa[n]||0)+e},Lo=n=>{N.vistos[n]=1},la=n=>{Lo(n.e),N.tengo[n.e]=1},T0=(n,e)=>{let t=n.indexOf(e);t>=0&&n.splice(t,1)},Fi=n=>{n?.parent?.remove(n)},bu=(n,e)=>{let t=nf(e);return t.position.y=1.95,n.add(t),t},wo=[],ca=new Map,Co=new Map,CM=()=>{let n={pradera:22,bosque:15,lago:10,playa:12,volcan:14},e=so(5);for(let t in n){let i=n[t],s=0;for(;i&&s++<9e3;){let r=(e()-.5)*200,a=(e()-.5)*200,o=Et(r,a);qr(r,a)!==t||o<.35||o>17||Zs(r,a)<1.5||!Xl(r,a,1.4)||wo.some(c=>Math.hypot(c.x-r,c.z-a)<8)||["gBosque","gLago","gVolcan"].some(c=>Math.hypot(Xe[c][0]-r,Xe[c][1]-a)<9)||(wo.push({x:r,z:a,zo:t,i:wo.length}),i--)}}},RM=(n,e,t)=>{let i=so(n.i*7919+e*104729),s=Js[n.zo],r=i(),a=i(),o=r<(t?.32:.06)&&s.ra?s.ra:s.sp[Math.floor(a*s.sp.length)],c=s.nv[0]+Math.floor(i()*(s.nv[1]-s.nv[0]+1))+(o===s.ra?1:0);return{b:li(o,c,i,i()<1/45),f:i()*9,br:i()<.4}};function PM(n){let e=Ni(),t=Math.max(N.cebo,fe.dentro&&fe.cebo||0)>e;for(let i of wo){let s=Math.hypot(i.x-ee.p.x,i.z-ee.p.z),r=Math.floor((e+i.i*37)/300),a=i.i+":"+r,o=ca.get(i.i);if(o&&(o.k!==a||s>62||Co.get(a))){if(o.k!==a&&s<25&&!Co.get(o.k))continue;Fi(o.g),ca.delete(i.i),o=null}if(s>55||Co.get(a)||N.paso<1)continue;if(!o){let v=RM(i,r,t);o={...v,k:a,h:i,g:Zi(v.b.e,v.b.raro),x:i.x,z:i.z,sus:0},rn.e.add(o.g),ca.set(i.i,o)}let c=e*.16+o.f,l=Math.sin(c*1.7)>.35,u=i.x+Math.sin(c)*3.6,h=i.z+Math.cos(c*.83)*3.6,f=1.6,d=Math.hypot(o.x-ee.p.x,o.z-ee.p.z);!je&&o.br&&d<6.5&&e>(o.no||0)&&N.eq.some(v=>v.ps>0)?(o.sus||(o.sus=1,$e("alerta"),o.ex=bu(o.g,"!"),o.ex.position.y=o.g.userData.alt+.7+o.g.userData.vuela,setTimeout(()=>Fi(o.ex),1100)),u=ee.p.x,h=ee.p.z,f=3.1):d>12&&(o.sus=0),Et(u,h)<.2&&(u=i.x,h=i.z);let g=u-o.x,_=h-o.z,m=Math.hypot(g,_),p=m>.25&&!(l&&f<2)&&!je;if(p){let v=Math.min(m,f*n);o.x+=g/m*v,o.z+=_/m*v;let E=Math.atan2(g,_);o.g.rotation.y+=Math.atan2(Math.sin(E-o.g.rotation.y),Math.cos(E-o.g.rotation.y))*Math.min(1,n*7)}o.g.position.set(o.x,Et(o.x,o.z),o.z),s<40&&_s(o.g,Ft,p?f/3:0),o.g.visible=s<52,!je&&d<.95+o.g.userData.alt*.22&&Math.abs(o.g.position.y-ee.p.y)<1.6&&e>(o.no||0)&&N.eq.some(v=>v.ps>0)&&IM(o)}}async function IM(n){je=!0;let e=n.h.zo;Lo(n.b.e),$e("alerta");let t;await vs(()=>{}),t=await po({G:N,tipo:"salvaje",rival:{nom:"Salvaje",eq:[n.b]},zona:e,looks:[Ui[N.look]],entrada:`\xA1Un ${_t(n.b)}${n.b.raro?" de color raro":""} salvaje!`,listo:.6}),t.captura||t.g===0?(Co.set(n.k,1),st.manda({t:"quita",k:n.k})):n.no=Ni()+7,t.captura?await U0(t.captura):t.g===0&&(N.din+=4+n.b.nv*3),await Su(t)}async function U0(n){let e=!N.tengo[n.e];la(n),N.eq.length<6?N.eq.push(n):(N.caja.push(n),lt(`${_t(n)} espera en la caja: tu equipo est\xE1 lleno.`)),e&&await Qe(`Nuevo en el brumario: ${qe[n.e].n}`,[{html:`<div style="text-align:center"><img style="width:180px;height:180px" src="${er(n.e,n.raro)}" alt=""><p>${Qs(qe[n.e].t)}</p><p style="margin:8px 0">${qe[n.e].d}</p></div>`},{t:"\xA1Bien!",pr:1}])}async function Su(n){N.eq.forEach(la),n?.g===1&&(await vs(()=>{N.eq.forEach(Xr);let e=Math.floor(N.din*.1);N.din-=e,fd(-12,43.5)}),await It("Alba","Te han tra\xEDdo hasta aqu\xED. Tu equipo ya est\xE1 como nuevo.","Prueba a entrenar un poco m\xE1s, o cambia de brumo cuando el tipo no te convenga.")),N.paso===2&&N.eq.length+N.caja.length>=2&&(Do(),await It("","\xA1Tu primer brumo salvaje! Cuantos m\xE1s tipos distintos tengas, mejor.")),LM(),Zn(),Un(),je=!1}var LM=()=>{N.paso===3&&N.eq.length+N.caja.length>=3&&Object.keys(N.venc).filter(n=>Yn[n]?.tr).length>=2&&(Do(),$e("nivel"))},Do=()=>{N.paso++,Zn(),Le("#mis").animate?.([{transform:"scale(1.12)"},{transform:"none"}],500),$e("cosa")},fd=(n,e,t)=>{ee.p.set(n,Et(n,e),e),ee.sp.set(n+1,0,e+1),t!=null&&(ee.rum=t)},ws={};function DM(){for(let n in Yn){let e=Yn[n],t=$s(e.look),i=bu(t,e.n),s=e.en||e.ruta[0];i.visible=!1,t.position.set(s[0],0,s[1]),rn.e.add(t),ws[n]={k:n,q:e,g:t,s:i,v:0,no:0}}}var NM=n=>{let e=Yn[n];if(n==="candela"&&N.paso>=8)return[22,69];if(n==="vera")return N.paso<2?e.en:N.paso===6?[8,-17]:N.paso>6?[2,51.5]:[-28,-7];if(e.en)return e.en;let t=e.ruta,i=Ni()*.55+n.length*31,s=t.map((a,o)=>Math.hypot(a[0]-t[(o+1)%t.length][0],a[1]-t[(o+1)%t.length][1])+4),r=i%s.reduce((a,o)=>a+o);for(let a=0;a<t.length;a++){if(r<s[a]){let o=Math.min(1,r/(s[a]-4)),c=t[a],l=t[(a+1)%t.length];return[c[0]+(l[0]-c[0])*o,c[1]+(l[1]-c[1])*o]}r-=s[a]}},F0=n=>{let e=N.venc[n]?.n||0;return Math.min(40,e*3)},UM=n=>{let e=N.venc[n];return!e||Date.now()-e.t>6e5};function FM(n){for(let e in ws){let t=ws[e],i=t.g.position,s=Math.hypot(i.x-ee.p.x,i.z-ee.p.z),r=t.reta,[a,o]=r?[ee.p.x,ee.p.z]:NM(e),c=a-i.x,l=o-i.z,u=Math.hypot(c,l);t.d=s,t.g.visible=s<60,u>30&&(i.x=a,i.z=o);let h=r?1.7:.1,f=je&&!r&&s<6,d=0;u>h&&!f&&(d=Math.min(u/n,r?4.5:u>2.5?3:1.1),i.x+=c/u*d*n,i.z+=l/u*d*n,ql(i,.3));let g=d?Math.atan2(c,l):s<4.5?Math.atan2(ee.p.x-i.x,ee.p.z-i.z):t.g.rotation.y;if(t.g.rotation.y+=Math.atan2(Math.sin(g-t.g.rotation.y),Math.cos(g-t.g.rotation.y))*Math.min(1,n*8),i.y=Et(i.x,i.z),s<45&&Ys(t.g,Ft,d/5),t.s.visible=s<9,r&&u<=h+.15&&!t.va&&(t.va=1,dd(e)),!je&&t.q.tr&&!N.venc[e]&&N.paso>=3&&s<5.2&&Ni()>t.no&&N.eq.some(_=>_.ps>0)){je=!0,t.reta=1,$e("alerta");let _=bu(t.g,"!");_.position.y=2.6,setTimeout(()=>Fi(_),900)}}}async function dd(n){let e=ws[n],t=e.q,i=N.venc[n];je=!0,await It(t.n,i?"\xBFLa revancha? He estado entrenando desde la \xFAltima vez.":t.a);let s=t.eq.map(([a,o])=>{o+=F0(n);let c=a;for(;qe[c].evo&&o>=qe[c].evo[1];)c=qe[c].evo[0];return li(c,o)});s.forEach(a=>Lo(a.e)),await vs(()=>{});let r=await po({G:N,tipo:"entrenador",rival:{nom:t.n,eq:s},zona:qr(e.g.position.x,e.g.position.z),looks:[Ui[N.look],t.look],entrada:`\xA1${t.n} quiere luchar!`,listo:t.gu?1.3:1});if(e.reta=e.va=0,e.no=Ni()+25,r.g===0){let a=s.reduce((o,c)=>o+c.nv,0)*(t.gu?14:7);if(N.din+=a,N.venc[n]={n:(i?.n||0)+1,t:Date.now()},await It(t.n,t.b),lt(`Ganas ${a} monedas.`),!i&&t.gu){$e("captura");let o={olmo:"trebol",marina:"perla",ceniza:"colmillo"}[n];Nn(o),Nn("candilon",3),N.ch++,await It("",`Consigues una chispa del faro (${N.ch} de 3), 3 grandes candiles y un objeto: ${nt[o].n}.`),Do()}}await Su(r)}async function OM(){let n=N.paso===1,e=b0[N.ini]||"narvito",t=n?[li(e,3,Math.random,!1)]:[li("zumbix",12),li("plumeta",12),li(e,13,Math.random,!1)];n||(t[1]=li("vendavala",12)),t.forEach(s=>Lo(s.e)),je=!0,await It("Vera",...n?[`\xBFAs\xED que Candela tambi\xE9n te ha dado un brumo, ${N.nom}? Pues yo eleg\xED primero.`,"Vamos a ver qui\xE9n encuentra antes las tres chispas. Pero antes, \xA1un combate!"]:["\xA1Dos chispas! Yo llevo una y media. La media es que casi gano a Marina.","\xA1No vas a subir al monte sin pasar por m\xED!"]),await vs(()=>{});let i=await po({G:N,tipo:"entrenador",rival:{nom:"Vera",eq:t},zona:"pradera",looks:[Ui[N.look],Yn.vera.look],entrada:"\xA1Vera quiere luchar!",listo:n?.5:1.2});i.g===0&&(N.eq.forEach(Xr),n?(Nn("candil",10),Nn("baya",4),await It("Vera","Vale, vale. Suerte de principiante.","Toma, me sobran candiles. Debilita primero al brumo y luego l\xE1nzale uno."),lt("Recibes 10 candiles y 4 bayas dulces.")):(Nn("tonico"),N.din+=300,await It("Vera","\xA1Otra vez! Est\xE1 bien. T\xFA ve a por Ceniza. Yo vigilo que nadie te siga.","Ll\xE9vate este t\xF3nico. Y que conste que no te estoy ayudando."),lt("Recibes un t\xF3nico y 300 monedas.")),Do()),await Su(i)}async function BM(n){let e=ws[n],t=e.q;je=!0;try{if(n==="candela")return await zM();if(n==="vera")return N.paso===0?await It("Vera","Candela te est\xE1 buscando. Est\xE1 junto a la fuente."):N.paso===1||N.paso===6?await OM():await It("Vera",N.paso>9?"\xBFHas visto a Faroli\xF3n? \xA1Cu\xE9ntamelo todo! Despacio. Con dibujos.":"No me sigas. Bueno, s\xEDgueme, pero de lejos.");if(n==="alba"){if(!N.eq.length)return await It("Alba","Curo a los brumos cansados. Vuelve cuando tengas uno.");N.eq.forEach(Xr),$e("cura"),await It("Alba","\xA1Listo! Todo tu equipo est\xE1 como nuevo.");return}if(n==="tobias")return await kM();if(n==="lila"&&!N.regalo&&Object.keys(N.tengo).length>=8)return N.regalo=1,Nn("perla"),$e("cosa"),await It("Lila","\xA1Ocho brumos distintos! Mi cuaderno est\xE1 precioso.","Toma, una perla de luna. A Medulina le encantan.");if(t.tr||t.gu){if(t.gu&&!N.venc[n]){let i={olmo:4,marina:5,ceniza:7}[n];if(N.paso<i)return await It(t.n,"Todav\xEDa no es tu momento. Vuelve cuando la isla te traiga hasta aqu\xED.")}return N.eq.some(i=>i.ps>0)?UM(n)?t.tr&&N.paso<2?await It(t.n,"Cuando tengas algo m\xE1s de equipo, hablamos."):await Qe(t.n,[{t:"\xA1Luchamos!",pr:1},{t:"Ahora no"}],{txt:`${t.eq.length} brumos, nivel ${Math.max(...t.eq.map(i=>i[1]))+F0(n)}`})===0?await dd(n):void 0:await It(t.n,t.b,"Dame unos minutos para entrenar y te pido la revancha."):await It(t.n,"Tu equipo no se tiene en pie. Pasa antes por la casa de curas.")}await It(t.n,t.habla[Math.floor(Math.random()*t.habla.length)])}finally{je=!1,Zn(),Un()}}async function zM(){let n=(...e)=>It("Candela",...e);if(N.paso===0){await n(`\xA1${N.nom}! Menos mal. El faro se apag\xF3 anoche y la bruma ha cubierto la isla.`,"De la bruma salen criaturas. Las llamamos brumos. No son malas, pero sin la luz del faro se pierden.","La llama se parti\xF3 en tres chispas: una en el bosque, otra en el lago y otra en el monte. Necesito que las encuentres.","No ir\xE1s sin compa\xF1\xEDa. Elige a uno de estos tres.");let e;for(;;){let s=await Qe("Elige tu primer brumo",sf.map(r=>({img:jr(r),t:qe[r].n,s:Qs(qe[r].t)})),{cls:"tres",fijo:!0});if(e=sf[s],await Qe(qe[e].n,[{t:`Me quedo con ${qe[e].n}`,pr:1},{t:"Quiero ver a los otros"}],{txt:qe[e].d,fijo:!0})===0)break}let t=li(e,5,Math.random,!1);t.iv=t.iv.map(s=>Math.max(s,12)),t.ps=it(t).ps,N.ini=e,N.eq.push(t),la(t),$e("captura");let i=await co(`\xBFLe pones un mote a ${qe[e].n}?`,"","Puedes dejarlo en blanco.");i&&(t.mote=i),Do(),await n(`${_t(t)} y t\xFA vais a hacer buen equipo.`,"Vera ya ha salido hacia el norte. Alc\xE1nzala, y ten cuidado: siempre quiere pelea.");return}if(N.paso===8){await n("\xA1Las tres chispas! Ap\xE1rtate un poco, que esto calienta."),await vs(()=>{N.paso=9,rn.faro(!0)}),$e("captura"),await n("\xA1El faro vuelve a alumbrar la isla!","\xBFHas visto eso? Algo ha contestado desde la cima del Monte Rescoldo.","Mi abuela contaba que Faroli\xF3n encendi\xF3 el primer farol. Toma, por si es verdad."),Nn("candilon",5),Nn("bayon",3),lt("Recibes 5 grandes candiles y 3 bayas doradas."),Zn();return}await n(N.paso>9?"Has devuelto la luz a la isla. Pero la bruma viene de m\xE1s lejos\u2026 Eso ser\xE1 otra historia.":["","Vera est\xE1 en la salida norte.","En la pradera hay brumos tranquilos para empezar.","Un equipo de tres aguanta mucho mejor. Y los entrenadores de la pradera te har\xE1n fuerte.","Olmo guarda la chispa verde. El fuego y el viento le dan miedo.","Marina guarda la chispa azul. Al agua le sientan mal las plantas y la electricidad.","Vera anda cerca del monte. Ten\xEDa cara de tramar algo.","Ceniza guarda la chispa roja. Lleva agua. Mucha agua.","","Sube a la cima del monte. Con el equipo curado, por favor."][N.paso])}async function kM(){for(;;){let n=["candil","candilon","baya","bayon","cebo","tonico","colmillo","escama","pluma","trebol"],e=await Qe("Tienda de Tob\xEDas",n.map(a=>({t:nt[a].n,s:`${nt[a].d} Tienes ${N.bolsa[a]||0}.`,d:`${nt[a].c} m.`,no:N.din<nt[a].c})),{txt:`Tienes ${N.din} monedas.`});if(e<0)return;let t=n[e],i=nt[t].c,s=[1,5,10].filter(a=>a*i<=N.din),r=s.length>1?await Qe(nt[t].n,s.map(a=>({t:`Comprar ${a}`,d:`${a*i} m.`}))):0;r<0||(N.din-=s[r]*i,Nn(t,s[r]),$e("cosa"),lt(`Compras ${s[r]} \xD7 ${nt[t].n}.`),Un())}}var Di=null;function pd(n){let e=N.paso===9;if(e&&!Di&&(Di=Zi("farolion"),rn.e.add(Di)),!e&&Di&&(Fi(Di),Di=null),!Di)return;let[t,i]=Xe.cima;Di.position.set(t,Et(t,i),i),_s(Di,Ft),Di.rotation.y=Math.atan2(ee.p.x-t,ee.p.z-i),!je&&Math.hypot(ee.p.x-t,ee.p.z-i)<3.4&&Ni()>(pd.no||0)&&N.eq.some(s=>s.ps>0)&&O0()}async function O0(){je=!0,await It("","Una criatura dorada te mira. El farol de su cola late al mismo ritmo que el faro.","Faroli\xF3n quiere saber si mereces la luz."),Lo("farolion"),await vs(()=>{});let n=await po({G:N,tipo:"salvaje",rival:{nom:"Faroli\xF3n",eq:[li("farolion",20,Math.random,!1)]},zona:"volcan",looks:[Ui[N.look]],entrada:"\xA1Faroli\xF3n te pone a prueba!",listo:1.2});pd.no=Ni()+15,n.captura&&await U0(n.captura),n.g===0&&(n.captura||(await It("","Faroli\xF3n inclina la cabeza, deja una luz en tus manos y se marcha."),Nn("perla"),Nn("trebol")),N.paso=10,$e("captura"),await Qe("Fin del cap\xEDtulo 1",[{t:"Seguir explorando",pr:1}],{txt:"Has encendido el faro. Quedan brumos por encontrar, evoluciones por ver y revanchas por ganar."})),await Su(n)}var md=[];function VM(){let n=Ut([["b","#a8683a",0,.2,0,.62,.4,.42],["b","#8a5230",0,.45,0,.66,.16,.46],["b","#ffc83d",0,.36,.22,.14,.18,.06]]);S0.forEach(([e,t],i)=>{let s=new dt(n,wi),r=0;for(;(Et(e,t)<.3||!Xl(e,t,.6))&&r++<80;)e+=(r%3-1)*.9-e*.01,t+=(r*7%3-1)*.9-t*.01;s.position.set(e,Et(e,t),t),s.rotation.y=i,s.castShadow=!0,rn.e.add(s),md.push(s)})}var gd=()=>md.forEach((n,e)=>{let t=N.cof[e];n.visible=!t||Date.now()-t>9e5});async function GM(n){N.cof[n]=Date.now(),gd(),$e("cosa");let e=Math.random(),[t,i]=e<.34?["candil",3]:e<.56?["baya",2]:e<.68?["bayon",1]:e<.79?["candilon",1]:e<.87?["cebo",1]:e<.92?["tonico",1]:e<.95?["perla",1]:[["colmillo","escama","pluma"][n%3],1];Nn(t,i),lt(`Encuentras ${i>1?i+" \xD7 ":""}${nt[t].n}.`),Un()}var st,Ki=(n,e,t)=>Number.isFinite(+n)?Math.max(e,Math.min(t,+n)):0,od=(n,e)=>String(n??"").slice(0,e),HM=()=>st.manda({t:"hola",nom:N.nom,look:N.look,cod:N.cod,r:Date.now()/1e3});function WM(){fe.dentro&&lt(`${fe.nom} ha salido de la isla.`),fe.dentro=!1,Mu=0,Fi(fe.g),Fi(fe.sig),fe.g=fe.sig=null,fe.sk="",n0(),Zn()}async function qM(n){if(n.t==="conectado")return HM();if(n.t==="adios")return WM();if(n.t==="hola"){fe.nom=od(n.nom,12)||"Alguien",fe.look=Math.floor(Ki(n.look,0,5)),od(n.cod,6)<N.cod&&Math.abs(Ki(n.r,0,1e11)-Date.now()/1e3)<86400&&(Mu=Ki(n.r,0,1e11)-Date.now()/1e3),Fi(fe.g),fe.g=$s(Ui[fe.look]),bu(fe.g,fe.nom),rn.e.add(fe.g),fe.dentro=!0,fe.q=null,N.amigo=st.destino||N.amigo,$e("captura"),lt(`${fe.nom} est\xE1 en la isla.`),Zn();return}if(fe.dentro){if(n.t==="p"){fe.q=[Ki(n.x,-150,150),Ki(n.y,-5,60),Ki(n.z,-150,150),Ki(n.r,-99,99),Ki(n.v,0,1),!!n.a],fe.oc=!!n.o,fe.cebo=Ki(n.c,0,1e11),fe.g.userData.ya||(fe.g.userData.ya=1,fe.p.set(fe.q[0],fe.q[1],fe.q[2]));let e=Object.hasOwn(qe,n.e)?n.e+(n.s?"*":""):"";e!==fe.sk&&(Fi(fe.sig),fe.sig=e?Zi(n.e,!!n.s):null,fe.sig&&rn.e.add(fe.sig),fe.sk=e,fe.sp.copy(fe.p));return}if(n.t==="quita"){Co.set(od(n.k,30),1);return}if(n.t==="saluda"){fe.sal=Ft+2,lt(`${fe.nom} te saluda.`),$e("toque");return}if(n.t==="reto"){if(je||!N.eq.length)return st.manda({t:"x-reto",no:1});je=!0,$e("alerta");let e=(Array.isArray(n.eq)?n.eq:[]).slice(0,6).map($r).filter(Boolean);if((e.length?await Qe(`${fe.nom} te reta`,[{t:"\xA1Acepto el duelo!",pr:1},{t:"Ahora no"}],{txt:n.ig?"Duelo igualado: todos luchan con nivel 20.":"Cada uno con sus niveles de verdad."}):1)!==0||!fe.dentro){st.manda({t:"x-reto",no:1}),je=!1;return}let i=z0(n.ig);st.limpia(),st.manda({t:"x-reto",eq:i}),await k0(i.map(B0),e,!1);return}if(n.t==="trato"){let e=$r(n.b);if(je||!e||!N.eq.length)return st.manda({t:"x-trato",no:1});je=!0,$e("alerta");let t=await Qe(`${fe.nom} te ofrece ${_t(e)}`,[...N.eq.map(i=>ui(i)),{t:"No quiero cambiar"}],{txt:`Nivel ${e.nv}, tipo ${qe[e.e].t}${e.raro?", de color raro":""}. \xBFQu\xE9 le das a cambio?`});if(t<0||t>=N.eq.length||!fe.dentro){st.manda({t:"x-trato",no:1}),je=!1;return}st.manda({t:"x-trato",b:N.eq[t]});try{(await st.espera("x-trato2")).si?await V0(t,e):lt(`${fe.nom} ha dicho que no.`)}catch{lt("Se ha cortado la conexi\xF3n. Nadie ha cambiado nada.")}je=!1}}}var B0=n=>$r(n),z0=n=>N.eq.map(e=>({e:e.e,nv:n?20:e.nv,iv:e.iv,raro:e.raro,mote:e.mote,ob:e.ob,m:e.m}));async function k0(n,e,t){let i=fe.nom,s=await t0({red:st,soyJuez:t,yo:{nom:N.nom,eq:n},otro:{nom:i,eq:e},zona:"pradera",looks:[Ui[N.look],Ui[fe.look]]});st.limpia(),s&&(N.din+=s.g===0?50:20,(N.due||=[0,0])[s.g===0?0:1]++,lt(`Duelos: ${N.due[0]} ganados, ${N.due[1]} perdidos.`)),Zn(),Un(),je=!1}async function V0(n,e){let t=N.eq[n];N.eq[n]=e,la(e),$e("captura"),lt(`${_t(t)} se va con ${fe.nom} y llega ${_t(e)}.`),Un(),Zn(),await Qe(`\xA1Bienvenido, ${_t(e)}!`,[{html:`<div style="text-align:center"><img style="width:180px;height:180px" src="${er(e.e,e.raro)}" alt=""></div>`},{t:"Seguir",pr:1}])}async function XM(){je=!0;let n=fe.nom,e=await Qe(n,[{t:"Duelo",s:"Cada uno con sus niveles",pr:1,no:!N.eq.length},{t:"Duelo igualado",s:"Todos a nivel 20",no:!N.eq.length},{t:"Intercambiar un brumo",no:!N.eq.length},{t:"Saludar"}]);try{if(e===3&&(st.manda({t:"saluda"}),ee.sal=Ft+2),e===0||e===1){let t=z0(e===1);st.limpia(),st.manda({t:"reto",ig:e,eq:t}),lt(`Esperando a que ${n} acepte\u2026`);let i=await st.espera("x-reto"),s=(Array.isArray(i.eq)?i.eq:[]).slice(0,6).map($r).filter(Boolean);i.no||!s.length?lt(`${n} no puede luchar ahora.`):await k0(t.map(B0),s,!0)}if(e===2){let t=await Qe("\xBFQu\xE9 brumo ofreces?",N.eq.map(i=>ui(i)));if(t>=0){st.limpia(),st.manda({t:"trato",b:N.eq[t]}),lt(`Esperando a ${n}\u2026`);let i=await st.espera("x-trato"),s=i.no?null:$r(i.b);if(!s)lt(`${n} no quiere cambiar ahora.`);else{let r=await Qe(`\xBF${_t(N.eq[t])} por ${_t(s)}?`,[{...ui(s)},{t:"Acepto el cambio",pr:1},{t:"No"}],{fijo:!0});st.manda({t:"x-trato2",si:r===1}),r===1&&await V0(t,s)}}}}catch{lt("Se ha cortado la conexi\xF3n.")}je=!1}async function sr(){if(!window.RTCPeerConnection||window.SIN_RED)return Qe("Jugar a dos",[{t:"Entendido",pr:1}],{txt:"Aqu\xED no se pueden conectar dos m\xF3viles. Funciona en la versi\xF3n que se abre desde su propia p\xE1gina web."});for(;;){let n={solo:"Los dos m\xF3viles, con Internet y en la misma wifi. Uno abre su isla y el otro escribe el c\xF3digo.",abriendo:"Abriendo tu isla\u2026",espera:"Tu isla est\xE1 abierta. Dale tu c\xF3digo al otro jugador.",buscando:"Buscando el otro m\xF3vil\u2026",juntos:`Est\xE1s jugando con ${fe.nom}.`,fallo:""}[st.estado]+(st.error?" "+st.error:""),e=!["solo","fallo"].includes(st.estado),t=[{html:`<div style="text-align:center;font-weight:800;font-size:40px;letter-spacing:.12em;line-height:1.2">${N.cod}<small style="letter-spacing:0">Tu c\xF3digo (siempre es el mismo)</small></div>`}];e?t.push({t:st.estado==="juntos"?"Dejar de jugar juntos":"Cancelar",k:"x"}):(t.push({t:"Abrir mi isla",s:"El otro escribe tu c\xF3digo",pr:1,k:"a"}),N.amigo&&t.push({t:`Volver a la isla ${Ji(N.amigo)}`,k:"v"}),t.push({t:"Entrar con un c\xF3digo",k:"e"})),sr.ab=1,sr.cam=0;let i=await Qe("Jugar a dos",t,{txt:n}),s=t[i]?.k;if(sr.ab=0,sr.cam){if(st.estado==="juntos")return;continue}if(i<0)return;if(s==="x")return st.cierra();if(s==="a"){st.abre();continue}if(s==="v"){st.une(st.destino=N.amigo);continue}if(s==="e"){let r=(await co("C\xF3digo del otro m\xF3vil","","Seis letras o n\xFAmeros.",6,1)||"").toUpperCase().replace(/[^A-Z0-9]/g,"");if(r.length!==6||r===N.cod)return lt(r===N.cod?"Ese es tu propio c\xF3digo.":"El c\xF3digo tiene seis letras o n\xFAmeros.");st.une(st.destino=r);continue}}}async function $M(){for(je=!0;;){let n=await Qe("Men\xFA",[{t:"Equipo",s:`${N.eq.length} de 6`,no:!N.eq.length},{t:"Mochila",s:`${N.din} monedas`},{t:"Brumario",s:`${Object.keys(N.tengo).length} de ${ro.length} capturados`},{t:"Jugar a dos",s:st.estado==="juntos"?`Con ${Ji(fe.nom)}`:"Dos m\xF3viles en la misma isla",pr:1},{t:"C\xF3mo se juega"},{t:"Ajustes"}]);if(n<0)break;if(n===0&&await G0(),n===1&&await JM(),n===2&&await KM(),n===3){await sr();break}n===4&&await It("","Mueve la palanca de la izquierda para andar y correr. Arrastra el dedo por el resto de la pantalla para girar la c\xE1mara.","Toca a un brumo salvaje para luchar. Debil\xEDtalo y usa un candil desde la mochila para capturarlo.","Gana experiencia todo el equipo: entera quien lucha y la mitad los dem\xE1s.","Tipos: el agua gana al fuego y a la roca, el fuego a las plantas, las plantas al agua y a la roca, la chispa al agua y al viento, la roca al fuego, al viento y a la chispa, y el viento a las plantas.","Algunos brumos evolucionan por nivel, otros con un objeto y otros nunca."),n===5&&await YM()}je=!1,Zn(),Un()}async function YM(){for(;;){let n=await Qe("Ajustes",[{t:"Sonido",d:N.son?"S\xED":"No"},{t:"Combates r\xE1pidos",d:N.rap?"S\xED":"No"},{t:"Borrar la partida",s:"Empezar de cero"}]);if(n<0)return;n===0&&(N.son^=1,cf(!N.son)),n===1&&(N.rap^=1,fo.v=N.rap?1.8:1),n===2&&await Qe("\xBFBorrar toda la partida?",[{t:"No, seguir",pr:1},{t:"S\xED, borrarla"}],{txt:"Perder\xE1s tu equipo y tu historia. No se puede recuperar."})===1&&(localStorage.removeItem(ud),N=null,location.reload(),await new Promise(()=>{}))}}async function G0(){for(;;){let n=N.eq.length,e=await Qe("Equipo",[...N.eq.map((s,r)=>ui(s)),{t:"Caja",s:`${N.caja.length} brumos guardados`,no:!N.caja.length}]);if(e<0)return;if(e<n){await jM(N.eq[e]);continue}let t=await Qe("Caja",N.caja.map(s=>ui(s)),{txt:N.eq.length<6?"Toca uno para llevarlo contigo.":"Tu equipo est\xE1 lleno. Al sacar uno, elegir\xE1s a cu\xE1l guardas."});if(t<0)continue;let i=N.caja[t];if(N.eq.length>=6){let s=await Qe("\xBFA qui\xE9n guardas?",N.eq.map(r=>ui(r)));if(s<0)continue;N.caja[t]=Xr(N.eq[s]),N.eq[s]=i}else N.caja.splice(t,1),N.eq.push(i)}}async function jM(n){for(;;){let e=it(n),t=qe[n.e],i=n.nv<60?Ri(n.nv+1)-n.exp:0,s=await Qe(_t(n),[{html:`<div style="display:flex;gap:14px;align-items:center"><img style="width:130px;height:130px" src="${er(n.e,n.raro)}" alt=""><div style="font-size:15px">${Qs(t.t)} Nivel ${n.nv}<br>Vida ${n.ps}/${e.ps} \xB7 Ataque ${e.atq}<br>Defensa ${e.def} \xB7 Velocidad ${e.vel}<br>${i?`Faltan ${i} de experiencia<br>`:""}Amuleto: ${n.ob?nt[n.ob].n:"ninguno"}</div></div>`},{html:n.m.map(r=>`<div class="op" style="display:block;border-radius:14px;margin-bottom:6px"><b>${pt[r.m].n}</b> ${Qs(pt[r.m].t)}<small style="display:block">${pt[r.m].p?"Potencia "+pt[r.m].p+" \xB7 ":""}${r.u}/${pt[r.m].u} usos \xB7 ${pt[r.m].d}</small></div>`).join("")},{t:"Poner el primero",s:"Sale primero y te acompa\xF1a",no:N.eq[0]===n,pr:1},{t:"Usar un objeto"},{t:"Cambiar el mote"},{t:"Guardar en la caja",no:N.eq.length<2}],{txt:`${t.n}. ${t.d}`});if(s<0)return;if(s===2){T0(N.eq,n),N.eq.unshift(n);return}if(s===3&&await ZM(n),s===4){let r=await co("Mote",n.mote||"","D\xE9jalo en blanco para usar su nombre.");r!=null&&(r?n.mote=r:delete n.mote)}if(s===5){T0(N.eq,n),N.caja.push(Xr(n));return}}}var H0=(n,e)=>{let t=nt[n];return t.v?e.ps>0&&(e.ps<it(e).ps||t.e&&e.est):t.evo?qe[e.e].evoCon?.[0]===n:t.nivel?e.nv<60:!!t.am};async function ZM(n){let e=Object.keys(nt).filter(i=>N.bolsa[i]>0&&!nt[i].f&&!nt[i].cebo);if(!e.length)return lt("No llevas objetos para darle.");let t=await Qe(`\xBFQu\xE9 usas con ${_t(n)}?`,e.map(i=>({t:nt[i].n,s:nt[i].d,d:"\xD7"+N.bolsa[i],no:!H0(i,n)})));t>=0&&await W0(e[t],n)}async function W0(n,e){let t=nt[n];if(N.bolsa[n]--,$e("cura"),t.v&&(e.ps=Math.min(it(e).ps,e.ps+t.v),t.e&&(e.est=null)),t.am&&(e.ob&&Nn(e.ob),e.ob=n,lt(`${_t(e)} lleva ${t.n}.`)),t.evo&&(await lo(e,qe[e.e].evoCon[1]),la(e)),t.nivel){let i=it(e).ps;e.nv++,e.exp=Ri(e.nv),e.ps>0&&(e.ps+=it(e).ps-i),$e("nivel"),lt(`${_t(e)} sube al nivel ${e.nv}.`);for(let[r,a]of qe[e.e].m)if(r===e.nv&&!e.m.some(o=>o.m===a)){let o={m:a,u:pt[a].u};if(e.m.length<4)e.m.push(o),lt(`Aprende ${pt[a].n}.`);else{let c=await Qe(`${_t(e)} quiere aprender ${pt[a].n}`,[...e.m.map(l=>({t:pt[l.m].n,s:pt[l.m].d})),{t:"No aprenderlo"}],{txt:"\xBFQu\xE9 olvida a cambio?"});c>=0&&c<e.m.length&&(e.m[c]=o)}}let s=qe[e.e].evo;s&&e.nv>=s[1]&&(await lo(e,s[0]),la(e))}Un()}async function JM(){for(;;){let n=Object.keys(nt).filter(r=>N.bolsa[r]>0);if(!n.length)return lt("La mochila est\xE1 vac\xEDa.");let e=await Qe("Mochila",n.map(r=>({t:nt[r].n,s:nt[r].d,d:"\xD7"+N.bolsa[r]})),{txt:`Tienes ${N.din} monedas.`});if(e<0)return;let t=n[e],i=nt[t];if(i.f){lt("Los candiles se lanzan en combate.");continue}if(i.cebo){if(N.cebo>Ni()){lt("Ya hay un cebo puesto.");continue}N.bolsa[t]--,N.cebo=Ni()+i.cebo;for(let[r,a]of ca)Math.hypot(a.x-ee.p.x,a.z-ee.p.z)>9&&(Fi(a.g),ca.delete(r));lt("El cebo huele de maravilla. Durante tres minutos saldr\xE1n m\xE1s raros.");return}if(!N.eq.length)continue;let s=await Qe(i.n,N.eq.map(r=>ui(r,{no:!H0(t,r)})));s>=0&&await W0(t,N.eq[s])}}async function KM(){for(;;){let n=await Qe("Brumario",ro.map(s=>({img:jr(s,0,N.vistos[s]?"":"som"),t:N.vistos[s]?qe[s].n:"???",s:N.tengo[s]?"Capturado":N.vistos[s]?"Visto":""})),{cls:"g",txt:`Vistos ${Object.keys(N.vistos).length}, capturados ${Object.keys(N.tengo).length} de ${ro.length}.`});if(n<0)return;let e=ro[n],t=qe[e];if(!N.vistos[e]){lt("Todav\xEDa no lo has visto.");continue}let i=Object.keys(Js).filter(s=>Js[s].sp?.includes(e)||Js[s].ra===e).map(s=>Js[s].n);await Qe(t.n,[{html:`<div style="text-align:center"><img style="width:200px;height:200px" src="${er(e)}" alt=""><br>${Qs(t.t)}</div>`}],{txt:`${t.d} ${i.length?"Vive en: "+i.join(", ")+".":"No se deja ver en libertad."} ${t.evo?`Evoluciona en el nivel ${t.evo[1]}.`:t.evoCon?`Evoluciona con una ${nt[t.evoCon[0]].n.toLowerCase()}.`:"No evoluciona m\xE1s."}`})}}var q0=null;function Zn(){if(!N)return;let n=vu[N.paso];Le("#mis").innerHTML=`<b>${n[0]}</b>${n[1]}${N.paso===3?` (${Math.min(3,N.eq.length+N.caja.length)}/3 y ${Math.min(2,Object.keys(N.venc).filter(e=>Yn[e]?.tr).length)}/2)`:""}`,Le("#eq0").innerHTML=N.eq.map(e=>{let t=e.ps/it(e).ps;return`<i class="${t<=0?"z":t<.22?"b":t<.5?"m":""}" style="background-image:url(${er(e.e,e.raro)})"></i>`}).join("")}function QM(){let n=document.createElement("canvas");n.width=n.height=240;let e=n.getContext("2d"),t=e.createImageData(240,240),i={pueblo:[240,220,180],playa:[243,221,163],pradera:[130,200,90],bosque:[60,140,70],lago:[110,190,110],volcan:[140,115,105]};for(let s=0;s<57600;s++){let r=s%240-120,a=Math.floor(s/240)-120,o=Et(r,a),c=o<0?[70,180,210]:i[qr(r,a)];o>0&&Zs(r,a)<1.8&&(c=[235,210,160]);let l=o>0?.9+Math.min(.2,o*.02):1;t.data.set([c[0]*l,c[1]*l,c[2]*l,255],s*4)}return e.putImageData(t,0,0),n}function X0(n,e){let t=n.getContext("2d"),i=n.width,s=i/e/2,r=(f,d)=>[i/2+(f-(e>100?0:ee.p.x))*s,i/2+(d-(e>100?0:ee.p.z))*s];t.fillStyle="#46b4d2",t.fillRect(0,0,i,i);let[a,o]=r(-120,-120);t.drawImage(q0,a,o,240*s,240*s);let c=(f,d,g,_)=>{let[m,p]=r(f,d);t.beginPath(),t.arc(m,p,_,0,7),t.fillStyle=g,t.fill(),t.lineWidth=3,t.strokeStyle="#2a2140",t.stroke()};c(...Xe.cura,"#ff6f8a",7),c(...Xe.tienda,"#3f8fd0",7);let l=vu[N.paso][2]();if(l){let[f,d]=l;if(e<100){let g=f-ee.p.x,_=d-ee.p.z,m=Math.hypot(g,_),p=e*.84;m>p&&(f=ee.p.x+g/m*p,d=ee.p.z+_/m*p)}c(f,d,"#ffc83d",11)}if(fe.dentro){let{x:f,z:d}=fe.p;if(e<100){let g=f-ee.p.x,_=d-ee.p.z,m=Math.hypot(g,_),p=e*.84;m>p&&(f=ee.p.x+g/m*p,d=ee.p.z+_/m*p)}c(f,d,"#b07aff",10)}let[u,h]=r(ee.p.x,ee.p.z);t.save(),t.translate(u,h),t.rotate(-ee.rum),t.beginPath(),t.moveTo(0,14),t.lineTo(10,-9),t.lineTo(-10,-9),t.closePath(),t.fillStyle="#ff5a4e",t.fill(),t.strokeStyle="#fff",t.lineWidth=4,t.stroke(),t.restore()}async function eb(){je=!0;let n=Qe("Isla Candil",[{html:'<canvas id="mg" width="720" height="720" style="width:100%;border-radius:18px;display:block"></canvas>'}],{txt:"Amarillo: tu misi\xF3n. Rosa: casa de curas. Azul: tienda."+(fe.dentro?` Morado: ${fe.nom}.`:"")});X0(Le("#mg"),118);let e=Le("#mg").getContext("2d");e.font='700 27px "Baloo 2",sans-serif',e.textAlign="center";for(let[t,i,s]of[["Villa Candil",-4,60],["Bosque Musgoso",-54,-6],["Lago Espejo",62,44],["Monte Rescoldo",46,-78],["Pradera del Soplo",-14,-22],["Faro",38,76]]){let r=(i+118)/236*720,a=(s+118)/236*720;e.lineWidth=7,e.strokeStyle="#2a2140",e.strokeText(t,r,a),e.fillStyle="#fff",e.fillText(t,r,a)}await n,je=!1}var Qt={x:0,y:0,id:null},En={id:null},jn={},Io=Le("#c"),$0=n=>{let e=Le("#joy").getBoundingClientRect(),t=Qt.cx??e.left+e.width/2,i=Qt.cy??e.top+e.height/2,s=(n.clientX-t)/48,r=(n.clientY-i)/48,a=Math.hypot(s,r);a>1&&(s/=a,r/=a),Qt.x=s,Qt.y=r,Le("#joy i").style.transform=`translate(${s*40}px,${r*40}px)`};Io.addEventListener("pointerdown",n=>{if(Kl(),n.clientX<innerWidth*.45&&n.clientY>innerHeight*.5&&Qt.id===null){Qt.id=n.pointerId;let e=Le("#joy").getBoundingClientRect();Math.hypot(n.clientX-e.left-62,n.clientY-e.top-62)>75&&(Qt.cx=n.clientX,Qt.cy=n.clientY),$0(n)}else En.id===null&&(En.id=n.pointerId,En.x=n.clientX,En.y=n.clientY);try{Io.setPointerCapture(n.pointerId)}catch{}});Io.addEventListener("pointermove",n=>{n.pointerId===Qt.id?$0(n):n.pointerId===En.id&&(Qi-=(n.clientX-En.x)*.0065,Po=Math.max(.02,Math.min(1.15,Po+(n.clientY-En.y)*.005)),En.x=n.clientX,En.y=n.clientY,En.t=Ft)});var Y0=n=>{n.pointerId===Qt.id&&(Qt.id=null,Qt.x=Qt.y=0,Qt.cx=Qt.cy=void 0,Le("#joy i").style.transform=""),n.pointerId===En.id&&(En.id=null)};Io.addEventListener("pointerup",Y0);Io.addEventListener("pointercancel",Y0);addEventListener("keydown",n=>{n.target.tagName!=="INPUT"&&(jn[n.code]=1,n.code==="Space"&&(n.preventDefault(),Le("#dia").hidden?j0():Le("#dia").click()),(n.code==="KeyE"||n.code==="Enter")&&!je&&Le("#acc").click())});addEventListener("keyup",n=>{jn[n.code]=0});addEventListener("blur",()=>{for(let n in jn)jn[n]=0});document.addEventListener("gesturestart",n=>n.preventDefault());document.addEventListener("contextmenu",n=>n.preventDefault());addEventListener("pointerdown",Kl,!0);var j0=()=>{!je&&!ee.aire&&(ee.vy=6.4,ee.aire=1,$e("salto"))},Es=null;Le("#sal").onpointerdown=j0;Le("#acc").onclick=()=>{!je&&Es&&($e("toque"),Es.f())};Le("#men").onclick=()=>{je||$M()};Le("#mapa").onclick=Le("#mis").onclick=()=>{je||eb()};Le("#eq0").onclick=async()=>{je||!N.eq.length||(je=!0,await G0(),je=!1,Zn(),Un())};var tb=()=>{let n=null,e=(t,i,s,r)=>{t<i&&(!n||t<n.d)&&(n={d:t,t:s,f:r})};for(let t in ws)e(ws[t].d,2.9,"Hablar",()=>BM(t));return md.forEach((t,i)=>{t.visible&&e(Math.hypot(t.position.x-ee.p.x,t.position.z-ee.p.z),1.9,"Abrir",()=>GM(i))}),fe.dentro&&e(Math.hypot(fe.p.x-ee.p.x,fe.p.z-ee.p.z)+.5,4,fe.nom,XM),n},Ro=new nn;{let n=new dt(Ut([["c","#ffc83d",0,0,0,.34,.7,.34,Math.PI]]),gs);Ro.add(n)}var E0="",Eo=0,Z0=new L,oa=new L,nb=new L,A0=(n,e)=>nb.set(n.x+Math.cos(e)*1.5,n.y,n.z-Math.sin(e)*1.5);function w0(n,e,t,i,s){let r=Math.hypot(t.x-e.x,t.z-e.z),a=.5+n.userData.alt*.3,o=0;if(r>14)e.copy(t),e.x+=1;else if(r>a){o=Math.min((r-a)*4.5,8),e.x+=(t.x-e.x)/r*o*i,e.z+=(t.z-e.z)/r*o*i,ql(e,.25);let c=Math.atan2(t.x-e.x,t.z-e.z);n.rotation.y+=Math.atan2(Math.sin(c-n.rotation.y),Math.cos(c-n.rotation.y))*Math.min(1,i*9)}n.position.set(e.x,Et(e.x,e.z),e.z),_s(n,Ft,Math.min(1,o/5))}function ld(n){let e=Qt.x+(jn.KeyD||jn.ArrowRight?1:0)-(jn.KeyA||jn.ArrowLeft?1:0),t=Qt.y+(jn.KeyS||jn.ArrowDown?1:0)-(jn.KeyW||jn.ArrowUp?1:0),i=Math.hypot(e,t);if(i>1&&(e/=i,t/=i,i=1),(je||i<.12)&&(i=0),i){let u=Math.atan2(e,t)+Qi,h=Et(ee.p.x,ee.p.z),f=(i>.85?6.6:3.4*i+.4)*(h<.05?.6:1),d=ee.p.x+Math.sin(u)*f*n,g=ee.p.z+Math.cos(u)*f*n,_=(m,p)=>Et(m,p)>-.55;_(d,g)?(ee.p.x=d,ee.p.z=g):_(d,ee.p.z)?ee.p.x=d:_(ee.p.x,g)&&(ee.p.z=g),ql(ee.p,.32),ee.rum+=Math.atan2(Math.sin(u-ee.rum),Math.cos(u-ee.rum))*Math.min(1,n*12),ee.v=f/6.6,Qt.id!==null&&En.id===null&&Ft-(En.t||0)>1.2&&(Qi+=Math.atan2(Math.sin(u+Math.PI-Qi),Math.cos(u+Math.PI-Qi))*-Math.sin(Math.atan2(e,t))*0+-e*n*.85)}else ee.v=0;let s=Et(ee.p.x,ee.p.z);ee.aire?(ee.vy-=17*n,ee.p.y+=ee.vy*n,ee.p.y<=s&&(ee.p.y=s,ee.aire=0,ee.vy=0)):ee.p.y=s,ee.g.position.copy(ee.p),ee.g.rotation.y=ee.rum,Ys(ee.g,Ft,ee.v,ee.aire,(ee.sal||0)>Ft);let r=N.eq.length?N0():null,a=r?r.e+r.raro:"";if(a!==ee.sk&&(Fi(ee.sig),ee.sig=r?Zi(r.e,r.raro):null,ee.sig&&(rn.e.add(ee.sig),ee.sp.set(ee.p.x-Math.sin(ee.rum)*2,0,ee.p.z-Math.cos(ee.rum)*2)),ee.sk=a),ee.sig&&w0(ee.sig,ee.sp,A0(ee.p,ee.rum),n),fe.dentro&&fe.q){let u=Math.min(1,n*9),h=fe.q;fe.p.x+=(h[0]-fe.p.x)*u,fe.p.y+=(h[1]-fe.p.y)*u,fe.p.z+=(h[2]-fe.p.z)*u,fe.g.position.copy(fe.p),fe.g.rotation.y+=Math.atan2(Math.sin(h[3]-fe.g.rotation.y),Math.cos(h[3]-fe.g.rotation.y))*u,Ys(fe.g,Ft,h[4],h[5],(fe.sal||0)>Ft),fe.sig&&w0(fe.sig,fe.sp,A0(fe.p,fe.g.rotation.y),n)}FM(n),PM(n),pd(n);let o=vu[N.paso][2]();Ro.visible=!!o,o&&(Ro.position.set(o[0],Et(o[0],o[1])+3.1+Math.sin(Ft*3)*.2,o[1]),Ro.rotation.y=Ft*2),Es=je?null:tb();let c=Le("#acc");c.hidden===!!Es&&(c.hidden=!Es),Es&&c.textContent!==Es.t&&(c.textContent=Es.t);let l=qr(ee.p.x,ee.p.z);if(l!==E0){if(Eo===0&&(Eo=Ft),Ft-Eo>.7){E0=l,Eo=0;let u=Le("#zon");u.textContent=Js[l].n,u.classList.add("v"),clearTimeout(ld.z),ld.z=setTimeout(()=>u.classList.remove("v"),2200)}}else Eo=0}function ib(n){oa.lerp(Z0.set(ee.p.x,ee.p.y+1.25,ee.p.z),Math.min(1,n*14));let e=D0*(Tn.aspect<1?1:.85),t=Math.cos(Po);Tn.position.set(oa.x+Math.sin(Qi)*e*t,oa.y+Math.sin(Po)*e,oa.z+Math.cos(Qi)*e*t);let i=Math.max(Et(Tn.position.x,Tn.position.z),0)+.45;Tn.position.y<i&&(Tn.position.y=i),Tn.lookAt(oa)}var aa=0,cd=0,yu=0;function J0(n){if(Ft+=n,df()){rn&&(aa+=n,aa>.5&&(aa=0,C0())),Jm(As,n,Ft);return}if(rn){if(ee.g)ld(n),ib(n),aa+=n,aa>.09&&(aa=0,C0()),cd+=n,cd>.2&&(cd=0,X0(Le("#mapa canvas"),42)),(I0+=n)>12&&(Un(),gd()),rn.act(Ft,ee.p,AM());else{let e=Ft*.06+2.6;Tn.position.set(-4+Math.sin(e)*34,15,46+Math.cos(e)*34),Tn.lookAt(0,5,48),rn.act(Ft,Z0.set(0,3,50),.2)}As.render(rn.e,Tn)}}var C0=()=>{if(!st?.dentro)return;let n=N.eq.length?N0():null;st.manda({t:"p",x:+ee.p.x.toFixed(2),y:+ee.p.y.toFixed(2),z:+ee.p.z.toFixed(2),r:+ee.rum.toFixed(2),v:+ee.v.toFixed(2),a:ee.aire,e:n?.e,s:n?.raro?1:0,o:je?1:0,c:N.cebo})},R0=0,K0=n=>{requestAnimationFrame(K0);let e=(n-R0)/1e3;R0=n,!window.QUIETO&&(e>.024&&e<.2?++yu>150&&Ao>1&&(Ao=Math.max(1,Ao-.25),As.setPixelRatio(Ao),hd(),yu=0):yu>0&&(yu-=.5),J0(Math.min(.05,e||.016)))};async function P0(n){if($e("toque"),n){N=L0();let e="";for(;!e;)e=await co("\xBFC\xF3mo te llamas?","","Puede ser un apodo. Lo ver\xE1 quien juegue contigo.")||"";N.nom=e;let t=await Qe("Elige tu aspecto",Ui.map((i,s)=>({img:`<img src="${sb(s)}" alt="Aspecto ${s+1}">`,t:""})),{cls:"tres",fijo:!0});N.look=Math.max(0,t)}Le("#ini").hidden=!0,await vs(()=>{ee.g=$s(Ui[N.look]),rn.e.add(ee.g,Ro),fd(...N.pos,N.rum),Qi=0,oa.copy(ee.p),st=M0({codigo:N.cod,recibe:qM,cambia:e=>{sr.ab&&(sr.cam=1,Gm())}}),DM(),VM(),gd(),rn.faro(N.paso>=9),cf(!N.son),fo.v=N.rap?1.8:1,Le("#hud").hidden=!1,Zn(),oo("mundo")}),n&&await It("",`Despiertas en Villa Candil. Hay bruma por todas partes, ${N.nom}.`,"Mueve la palanca de la izquierda para andar. Arrastra por la derecha para mirar alrededor.","Sigue la flecha amarilla: Candela te espera junto a la fuente."),je=!1,Un();try{navigator.wakeLock?.request("screen").catch(()=>{})}catch{}}var Ts;function sb(n){if(!Ts){let t=new qs({antialias:!0,alpha:!0,preserveDrawingBuffer:!0});t.setSize(200,260);let i=new yi,s=new kt(22,200/260,.1,50);i.add(new Xi("#fff","#a98",1.9));let r=new $i("#fff3dd",2.2);r.position.set(-3,5,6),i.add(r),s.position.set(0,1.1,4.6),s.lookAt(0,.75,0),Ts={q:t,s:i,c:s}}let e=$s(Ui[n]);return e.rotation.y=.4,Ys(e,0),Ts.s.add(e),Ts.q.render(Ts.s,Ts.c),Ts.s.remove(e),Ts.q.domElement.toDataURL()}document.addEventListener("visibilitychange",()=>{document.hidden?Un():(Kl(),navigator.wakeLock?.request("screen").catch(()=>{}))});addEventListener("pagehide",Un);setTimeout(async()=>{try{await Promise.race([document.fonts?.load('700 44px "Baloo 2"'),new Promise(e=>setTimeout(e,1500))])}catch{}rn=Om(),CM(),q0=QM();let n=wM();Le("#inib").innerHTML=n?'<button class="pr" id="b-c">Continuar</button><button id="b-n">Nueva historia</button>':'<button class="pr" id="b-n">Empezar la historia</button>',n&&(Le("#b-c").onclick=()=>{N=n,P0()}),Le("#b-n").onclick=async()=>{n&&await Qe("\xBFEmpezar de cero?",[{t:"No, continuar la que tengo",pr:1},{t:"S\xED, borrar y empezar"}],{txt:"Se perder\xE1 la partida guardada."})!==1||P0(!0)},requestAnimationFrame(K0)},60);window.PWA&&"serviceWorker"in navigator&&navigator.serviceWorker.register("sw.js").catch(()=>{});location.hostname==="localhost"&&(window.__j={get G(){return N},set G(n){N=n},yo:ee,ot:fe,gente:ws,sal:ca,HUECOS:wo,paso:J0,vel:fo,ponme:fd,contra:dd,r:As,get ocupado(){return je},set ocupado(n){je=n},get M(){return rn},get red(){return st},crea:li,cam:(n,e,t)=>{Qi=n,Po=e,t&&(D0=t)},jefe:O0,pinta:Zn,lucha:df,off:n=>{Mu=n},L:Xe});})();
