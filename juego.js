(()=>{var Q_=Object.create;var Rh=Object.defineProperty;var ex=Object.getOwnPropertyDescriptor;var tx=Object.getOwnPropertyNames;var nx=Object.getPrototypeOf,ix=Object.prototype.hasOwnProperty;var sx=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}},kr=(n,e)=>{for(var t in e)Rh(n,t,{get:e[t],enumerable:!0})},rx=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of tx(e))!ix.call(n,s)&&s!==t&&Rh(n,s,{get:()=>e[s],enumerable:!(i=ex(e,s))||i.enumerable});return n};var ym=(n,e,t)=>(t=n!=null?Q_(nx(n)):{},rx(e||!n||!n.__esModule?Rh(t,"default",{value:n,enumerable:!0}):t,n));var wp=sx((Tw,Ap)=>{"use strict";var ue={};ue.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)};ue.localCName=ue.generateIdentifier();ue.splitLines=function(n){return n.trim().split(`
`).map(e=>e.trim())};ue.splitSections=function(n){return n.split(`
m=`).map((t,i)=>(i>0?"m="+t:t).trim()+`\r
`)};ue.getDescription=function(n){let e=ue.splitSections(n);return e&&e[0]};ue.getMediaSections=function(n){let e=ue.splitSections(n);return e.shift(),e};ue.matchPrefix=function(n,e){return ue.splitLines(n).filter(t=>t.indexOf(e)===0)};ue.parseCandidate=function(n){let e;n.indexOf("a=candidate:")===0?e=n.substring(12).split(" "):e=n.substring(10).split(" ");let t={foundation:e[0],component:{1:"rtp",2:"rtcp"}[e[1]]||e[1],protocol:e[2].toLowerCase(),priority:parseInt(e[3],10),ip:e[4],address:e[4],port:parseInt(e[5],10),type:e[7]};for(let i=8;i<e.length;i+=2)switch(e[i]){case"raddr":t.relatedAddress=e[i+1];break;case"rport":t.relatedPort=parseInt(e[i+1],10);break;case"tcptype":t.tcpType=e[i+1];break;case"ufrag":t.ufrag=e[i+1],t.usernameFragment=e[i+1];break;default:t[e[i]]===void 0&&(t[e[i]]=e[i+1]);break}return t};ue.writeCandidate=function(n){let e=[];e.push(n.foundation);let t=n.component;t==="rtp"?e.push(1):t==="rtcp"?e.push(2):e.push(t),e.push(n.protocol.toUpperCase()),e.push(n.priority),e.push(n.address||n.ip),e.push(n.port);let i=n.type;return e.push("typ"),e.push(i),i!=="host"&&n.relatedAddress&&n.relatedPort!==void 0&&(e.push("raddr"),e.push(n.relatedAddress),e.push("rport"),e.push(n.relatedPort)),n.tcpType&&n.protocol.toLowerCase()==="tcp"&&(e.push("tcptype"),e.push(n.tcpType)),(n.usernameFragment||n.ufrag)&&(e.push("ufrag"),e.push(n.usernameFragment||n.ufrag)),"candidate:"+e.join(" ")};ue.parseIceOptions=function(n){return n.substring(14).split(" ")};ue.parseRtpMap=function(n){let e=n.substring(9).split(" "),t={payloadType:parseInt(e.shift(),10)};return e=e[0].split("/"),t.name=e[0],t.clockRate=parseInt(e[1],10),t.channels=e.length===3?parseInt(e[2],10):1,t.numChannels=t.channels,t};ue.writeRtpMap=function(n){let e=n.payloadType;n.preferredPayloadType!==void 0&&(e=n.preferredPayloadType);let t=n.channels||n.numChannels||1;return"a=rtpmap:"+e+" "+n.name+"/"+n.clockRate+(t!==1?"/"+t:"")+`\r
`};ue.parseExtmap=function(n){let e=n.substring(9).split(" ");return{id:parseInt(e[0],10),direction:e[0].indexOf("/")>0?e[0].split("/")[1]:"sendrecv",uri:e[1],attributes:e.slice(2).join(" ")}};ue.writeExtmap=function(n){return"a=extmap:"+(n.id||n.preferredId)+(n.direction&&n.direction!=="sendrecv"?"/"+n.direction:"")+" "+n.uri+(n.attributes?" "+n.attributes:"")+`\r
`};ue.parseFmtp=function(n){let e={},t=n.substring(n.indexOf(" ")+1).split(";");for(let i=0;i<t.length;i++){let[s,...r]=t[i].trim().split("=");e[s.trim()]=r.length?r.join("="):void 0}return e};ue.writeFmtp=function(n){let e="",t=n.payloadType;if(n.preferredPayloadType!==void 0&&(t=n.preferredPayloadType),n.parameters&&Object.keys(n.parameters).length){let i=[];Object.keys(n.parameters).forEach(s=>{n.parameters[s]!==void 0?i.push(s+"="+n.parameters[s]):i.push(s)}),e+="a=fmtp:"+t+" "+i.join(";")+`\r
`}return e};ue.parseRtcpFb=function(n){let e=n.substring(n.indexOf(" ")+1).split(" ");return{type:e.shift(),parameter:e.join(" ")}};ue.writeRtcpFb=function(n){let e="",t=n.payloadType;return n.preferredPayloadType!==void 0&&(t=n.preferredPayloadType),n.rtcpFeedback&&n.rtcpFeedback.length&&n.rtcpFeedback.forEach(i=>{e+="a=rtcp-fb:"+t+" "+i.type+(i.parameter&&i.parameter.length?" "+i.parameter:"")+`\r
`}),e};ue.parseSsrcMedia=function(n){let e=n.indexOf(" "),t={ssrc:parseInt(n.substring(7,e),10)},i=n.indexOf(":",e);return i>-1?(t.attribute=n.substring(e+1,i),t.value=n.substring(i+1)):t.attribute=n.substring(e+1),t};ue.parseSsrcGroup=function(n){let e=n.substring(13).split(" ");return{semantics:e.shift(),ssrcs:e.map(t=>parseInt(t,10))}};ue.getMid=function(n){let e=ue.matchPrefix(n,"a=mid:")[0];if(e)return e.substring(6)};ue.parseFingerprint=function(n){let e=n.substring(14).split(" ");return{algorithm:e[0].toLowerCase(),value:e[1].toUpperCase()}};ue.getDtlsParameters=function(n,e){return{role:"auto",fingerprints:ue.matchPrefix(n+e,"a=fingerprint:").map(ue.parseFingerprint)}};ue.writeDtlsParameters=function(n,e){let t="a=setup:"+e+`\r
`;return n.fingerprints.forEach(i=>{t+="a=fingerprint:"+i.algorithm+" "+i.value+`\r
`}),t};ue.parseCryptoLine=function(n){let e=n.substring(9).split(" ");return{tag:parseInt(e[0],10),cryptoSuite:e[1],keyParams:e[2],sessionParams:e.slice(3)}};ue.writeCryptoLine=function(n){return"a=crypto:"+n.tag+" "+n.cryptoSuite+" "+(typeof n.keyParams=="object"?ue.writeCryptoKeyParams(n.keyParams):n.keyParams)+(n.sessionParams?" "+n.sessionParams.join(" "):"")+`\r
`};ue.parseCryptoKeyParams=function(n){if(n.indexOf("inline:")!==0)return null;let e=n.substring(7).split("|");return{keyMethod:"inline",keySalt:e[0],lifeTime:e[1],mkiValue:e[2]?e[2].split(":")[0]:void 0,mkiLength:e[2]?e[2].split(":")[1]:void 0}};ue.writeCryptoKeyParams=function(n){return n.keyMethod+":"+n.keySalt+(n.lifeTime?"|"+n.lifeTime:"")+(n.mkiValue&&n.mkiLength?"|"+n.mkiValue+":"+n.mkiLength:"")};ue.getCryptoParameters=function(n,e){return ue.matchPrefix(n+e,"a=crypto:").map(ue.parseCryptoLine)};ue.getIceParameters=function(n,e){let t=ue.matchPrefix(n+e,"a=ice-ufrag:")[0],i=ue.matchPrefix(n+e,"a=ice-pwd:")[0];return t&&i?{usernameFragment:t.substring(12),password:i.substring(10)}:null};ue.writeIceParameters=function(n){let e="a=ice-ufrag:"+n.usernameFragment+`\r
a=ice-pwd:`+n.password+`\r
`;return n.iceLite&&(e+=`a=ice-lite\r
`),e};ue.parseRtpParameters=function(n){let e={codecs:[],headerExtensions:[],fecMechanisms:[],rtcp:[]},i=ue.splitLines(n)[0].split(" ");e.profile=i[2];for(let r=3;r<i.length;r++){let a=i[r],c=ue.matchPrefix(n,"a=rtpmap:"+a+" ")[0];if(c){let o=ue.parseRtpMap(c),l=ue.matchPrefix(n,"a=fmtp:"+a+" ");switch(o.parameters=l.length?ue.parseFmtp(l[0]):{},o.rtcpFeedback=ue.matchPrefix(n,"a=rtcp-fb:"+a+" ").map(ue.parseRtcpFb),e.codecs.push(o),o.name.toUpperCase()){case"RED":case"ULPFEC":e.fecMechanisms.push(o.name.toUpperCase());break;default:break}}}ue.matchPrefix(n,"a=extmap:").forEach(r=>{e.headerExtensions.push(ue.parseExtmap(r))});let s=ue.matchPrefix(n,"a=rtcp-fb:* ").map(ue.parseRtcpFb);return e.codecs.forEach(r=>{s.forEach(a=>{r.rtcpFeedback.find(o=>o.type===a.type&&o.parameter===a.parameter)||r.rtcpFeedback.push(a)})}),e};ue.writeRtpDescription=function(n,e){let t="";t+="m="+n+" ",t+=e.codecs.length>0?"9":"0",t+=" "+(e.profile||"UDP/TLS/RTP/SAVPF")+" ",t+=e.codecs.map(s=>s.preferredPayloadType!==void 0?s.preferredPayloadType:s.payloadType).join(" ")+`\r
`,t+=`c=IN IP4 0.0.0.0\r
`,t+=`a=rtcp:9 IN IP4 0.0.0.0\r
`,e.codecs.forEach(s=>{t+=ue.writeRtpMap(s),t+=ue.writeFmtp(s),t+=ue.writeRtcpFb(s)});let i=0;return e.codecs.forEach(s=>{s.maxptime>i&&(i=s.maxptime)}),i>0&&(t+="a=maxptime:"+i+`\r
`),e.headerExtensions&&e.headerExtensions.forEach(s=>{t+=ue.writeExtmap(s)}),t};ue.parseRtpEncodingParameters=function(n){let e=[],t=ue.parseRtpParameters(n),i=t.fecMechanisms.indexOf("RED")!==-1,s=t.fecMechanisms.indexOf("ULPFEC")!==-1,r=ue.matchPrefix(n,"a=ssrc:").map(u=>ue.parseSsrcMedia(u)).filter(u=>u.attribute==="cname"),a=r.length>0&&r[0].ssrc,c,o=ue.matchPrefix(n,"a=ssrc-group:FID").map(u=>u.substring(17).split(" ").map(h=>parseInt(h,10)));o.length>0&&o[0].length>1&&o[0][0]===a&&(c=o[0][1]),t.codecs.forEach(u=>{if(u.name.toUpperCase()==="RTX"&&u.parameters.apt){let f={ssrc:a,codecPayloadType:parseInt(u.parameters.apt,10)};a&&c&&(f.rtx={ssrc:c}),e.push(f),i&&(f=JSON.parse(JSON.stringify(f)),f.fec={ssrc:a,mechanism:s?"red+ulpfec":"red"},e.push(f))}}),e.length===0&&a&&e.push({ssrc:a});let l=ue.matchPrefix(n,"b=");return l.length&&(l[0].indexOf("b=TIAS:")===0?l=parseInt(l[0].substring(7),10):l[0].indexOf("b=AS:")===0?l=parseInt(l[0].substring(5),10)*1e3*.95-2e3*8:l=void 0,e.forEach(u=>{u.maxBitrate=l})),e};ue.parseRtcpParameters=function(n){let e={},t=ue.matchPrefix(n,"a=ssrc:").map(r=>ue.parseSsrcMedia(r)).filter(r=>r.attribute==="cname")[0];t&&(e.cname=t.value,e.ssrc=t.ssrc);let i=ue.matchPrefix(n,"a=rtcp-rsize");e.reducedSize=i.length>0,e.compound=i.length===0;let s=ue.matchPrefix(n,"a=rtcp-mux");return e.mux=s.length>0,e};ue.writeRtcpParameters=function(n){let e="";return n.reducedSize&&(e+=`a=rtcp-rsize\r
`),n.mux&&(e+=`a=rtcp-mux\r
`),n.ssrc!==void 0&&n.cname&&(e+="a=ssrc:"+n.ssrc+" cname:"+n.cname+`\r
`),e};ue.parseMsid=function(n){let e,t=ue.matchPrefix(n,"a=msid:");if(t.length===1)return e=t[0].substring(7).split(" "),{stream:e[0],track:e[1]};let i=ue.matchPrefix(n,"a=ssrc:").map(s=>ue.parseSsrcMedia(s)).filter(s=>s.attribute==="msid");if(i.length>0)return e=i[0].value.split(" "),{stream:e[0],track:e[1]}};ue.parseSctpDescription=function(n){let e=ue.parseMLine(n),t=ue.matchPrefix(n,"a=max-message-size:"),i;t.length>0&&(i=parseInt(t[0].substring(19),10)),isNaN(i)&&(i=65536);let s=ue.matchPrefix(n,"a=sctp-port:");if(s.length>0)return{port:parseInt(s[0].substring(12),10),protocol:e.fmt,maxMessageSize:i};let r=ue.matchPrefix(n,"a=sctpmap:");if(r.length>0){let a=r[0].substring(10).split(" ");return{port:parseInt(a[0],10),protocol:a[1],maxMessageSize:i}}};ue.writeSctpDescription=function(n,e){let t=[];return n.protocol!=="DTLS/SCTP"?t=["m="+n.kind+" 9 "+n.protocol+" "+e.protocol+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctp-port:"+e.port+`\r
`]:t=["m="+n.kind+" 9 "+n.protocol+" "+e.port+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctpmap:"+e.port+" "+e.protocol+` 65535\r
`],e.maxMessageSize!==void 0&&t.push("a=max-message-size:"+e.maxMessageSize+`\r
`),t.join("")};ue.generateSessionId=function(){return Math.random().toString().substr(2,22)};ue.writeSessionBoilerplate=function(n,e,t){let i,s=e!==void 0?e:2;return n?i=n:i=ue.generateSessionId(),`v=0\r
o=`+(t||"thisisadapterortc")+" "+i+" "+s+` IN IP4 127.0.0.1\r
s=-\r
t=0 0\r
`};ue.getDirection=function(n,e){let t=ue.splitLines(n);for(let i=0;i<t.length;i++)switch(t[i]){case"a=sendrecv":case"a=sendonly":case"a=recvonly":case"a=inactive":return t[i].substring(2);default:}return e?ue.getDirection(e):"sendrecv"};ue.getKind=function(n){return ue.splitLines(n)[0].split(" ")[0].substring(2)};ue.isRejected=function(n){return n.split(" ",2)[1]==="0"};ue.parseMLine=function(n){let t=ue.splitLines(n)[0].substring(2).split(" ");return{kind:t[0],port:parseInt(t[1],10),protocol:t[2],fmt:t.slice(3).join(" ")}};ue.parseOLine=function(n){let t=ue.matchPrefix(n,"o=")[0].substring(2).split(" ");return{username:t[0],sessionId:t[1],sessionVersion:parseInt(t[2],10),netType:t[3],addressType:t[4],address:t[5]}};ue.isValidSDP=function(n){if(typeof n!="string"||n.length===0)return!1;let e=ue.splitLines(n);for(let t=0;t<e.length;t++)if(e[t].length<2||e[t].charAt(1)!=="=")return!1;return!0};typeof Ap=="object"&&(Ap.exports=ue)});var Km=0,lf=1,Qm=2;var or=1,e0=2,ya=3,Ns=0,rn=1,Kn=2,cr=0,ba=1,uf=2,hf=3,ff=4,t0=5;var lr=100,n0=101,i0=102,s0=103,r0=104,a0=200,o0=201,c0=202,l0=203,df=204,pf=205,u0=206,h0=207,f0=208,d0=209,p0=210,m0=211,g0=212,_0=213,x0=214,Qc=0,el=1,tl=2,aa=3,nl=4,il=5,sl=6,rl=7,Il=0,v0=1,y0=2,Xi=0,mf=1,gf=2,_f=3,xf=4,vf=5,yf=6,bf=7;var Mf=300,fs=301,Us=302,Eo=303,Ao=304,al=1e3,zi=1001,ol=1002,Rt=1003,Ll=1004;var Sf=1005;var Nn=1006,b0=1007;var ur=1008;var kn=1009,Tf=1010,Ef=1011,Ma=1012,Dl=1013,Ci=1014,On=1015,Ri=1016,Nl=1017,Ul=1018,hr=1020,Af=35902,wf=35899,Cf=1021,Rf=1022,Pi=1023,Gi=1026,$i=1027,Sa=1028,Ol=1029,Os=1030,Fl=1031;var Bl=1033,wo=33776,Co=33777,Ro=33778,Po=33779,zl=35840,kl=35841,Gl=35842,Vl=35843,Hl=36196,Wl=37492,ql=37496,Xl=37488,$l=37489,Io=37490,Yl=37491,jl=37808,Zl=37809,Jl=37810,Kl=37811,Ql=37812,eu=37813,tu=37814,nu=37815,iu=37816,su=37817,ru=37818,au=37819,ou=37820,cu=37821,lu=36492,uu=36494,hu=36495,fu=36283,du=36284,Lo=36285,pu=36286;var eo=2300,cl=2301,Jc=2302,tf=2303,nf=2400,sf=2401,rf=2402;var M0=3200;var Do=0,S0=1,ds="",Dn="srgb",to="srgb-linear",no="linear",_t="srgb";var Kc=7680;var T0=519,E0=512,A0=513,w0=514,Pf=515,C0=516,R0=517,If=518,Lf=519,Df=35044;var Nf="300 es",ci=2e3,oa=2001;function ax(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var ox={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(ox.Float16Array=Float16Array);function cx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function io(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function P0(){let n=io("canvas");return n.style.display="block",n}var bm={},ca=null;function so(...n){let e="THREE."+n.shift();ca?ca("log",e,...n):console.log(e,...n)}function I0(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ze(...n){n=I0(n);let e="THREE."+n.shift();if(ca)ca("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function We(...n){n=I0(n);let e="THREE."+n.shift();if(ca)ca("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function ki(...n){let e=n.join(" ");e in bm||(bm[e]=!0,Ze(...n))}function L0(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var D0={[Qc]:Qc,[tl]:sl,[nl]:nl,[aa]:il,[el]:el,[sl]:tl,[rl]:rl,[il]:aa},Vi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ph=Math.PI/180,ll=180/Math.PI;function fr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(bn[n&255]+bn[n>>8&255]+bn[n>>16&255]+bn[n>>24&255]+"-"+bn[e&255]+bn[e>>8&255]+"-"+bn[e>>16&15|64]+bn[e>>24&255]+"-"+bn[t&63|128]+bn[t>>8&255]+"-"+bn[t>>16&255]+bn[t>>24&255]+bn[i&255]+bn[i>>8&255]+bn[i>>16&255]+bn[i>>24&255]).toLowerCase()}function ut(n,e,t){return Math.max(e,Math.min(t,n))}function lx(n,e){return(n%e+e)%e}function Ih(n,e,t){return(1-t)*n+t*e}function mu(n){return Math.pow(2,Math.floor(Math.log2(n)))}function gu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function N0(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=gu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function U0(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=gu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var zf=class zf{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ut(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ut(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};zf.prototype.isVector2=!0;var ze=zf,li=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,c){let o=i[s+0],l=i[s+1],u=i[s+2],f=i[s+3],h=r[a+0],d=r[a+1],m=r[a+2],x=r[a+3];if(f!==x||o!==h||l!==d||u!==m){let g=o*h+l*d+u*m+f*x;g<0&&(h=-h,d=-d,m=-m,x=-x,g=-g);let p=1-c;if(g<.9995){let y=Math.acos(g),E=Math.sin(y);p=Math.sin(p*y)/E,c=Math.sin(c*y)/E,o=o*p+h*c,l=l*p+d*c,u=u*p+m*c,f=f*p+x*c}else{o=o*p+h*c,l=l*p+d*c,u=u*p+m*c,f=f*p+x*c;let y=1/Math.sqrt(o*o+l*l+u*u+f*f);o*=y,l*=y,u*=y,f*=y}}e[t]=o,e[t+1]=l,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,a){let c=i[s],o=i[s+1],l=i[s+2],u=i[s+3],f=r[a],h=r[a+1],d=r[a+2],m=r[a+3];return e[t]=c*m+u*f+o*d-l*h,e[t+1]=o*m+u*h+l*f-c*d,e[t+2]=l*m+u*d+c*h-o*f,e[t+3]=u*m-c*f-o*h-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,c=Math.cos,o=Math.sin,l=c(i/2),u=c(s/2),f=c(r/2),h=o(i/2),d=o(s/2),m=o(r/2);switch(a){case"XYZ":this._x=h*u*f+l*d*m,this._y=l*d*f-h*u*m,this._z=l*u*m+h*d*f,this._w=l*u*f-h*d*m;break;case"YXZ":this._x=h*u*f+l*d*m,this._y=l*d*f-h*u*m,this._z=l*u*m-h*d*f,this._w=l*u*f+h*d*m;break;case"ZXY":this._x=h*u*f-l*d*m,this._y=l*d*f+h*u*m,this._z=l*u*m+h*d*f,this._w=l*u*f-h*d*m;break;case"ZYX":this._x=h*u*f-l*d*m,this._y=l*d*f+h*u*m,this._z=l*u*m-h*d*f,this._w=l*u*f+h*d*m;break;case"YZX":this._x=h*u*f+l*d*m,this._y=l*d*f+h*u*m,this._z=l*u*m-h*d*f,this._w=l*u*f-h*d*m;break;case"XZY":this._x=h*u*f-l*d*m,this._y=l*d*f-h*u*m,this._z=l*u*m+h*d*f,this._w=l*u*f+h*d*m;break;default:Ze("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],c=t[5],o=t[9],l=t[2],u=t[6],f=t[10],h=i+c+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-o)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(i>c&&i>f){let d=2*Math.sqrt(1+i-c-f);this._w=(u-o)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(c>f){let d=2*Math.sqrt(1+c-i-f);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(o+u)/d}else{let d=2*Math.sqrt(1+f-i-c);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(o+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,c=t._x,o=t._y,l=t._z,u=t._w;return this._x=i*u+a*c+s*l-r*o,this._y=s*u+a*o+r*c-i*l,this._z=r*u+a*l+i*o-s*c,this._w=a*u-i*c-s*o-r*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,c=this.dot(e);c<0&&(i=-i,s=-s,r=-r,a=-a,c=-c);let o=1-t;if(c<.9995){let l=Math.acos(c),u=Math.sin(l);o=Math.sin(o*l)/u,t=Math.sin(t*l)/u,this._x=this._x*o+i*t,this._y=this._y*o+s*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this._onChangeCallback()}else this._x=this._x*o+i*t,this._y=this._y*o+s*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},kf=class kf{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Mm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Mm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,c=e.z,o=e.w,l=2*(a*s-c*i),u=2*(c*t-r*s),f=2*(r*i-a*t);return this.x=t+o*l+a*f-c*u,this.y=i+o*u+c*l-r*f,this.z=s+o*f+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ut(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,c=t.y,o=t.z;return this.x=s*o-r*c,this.y=r*a-i*o,this.z=i*c-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Lh.copy(this).projectOnVector(e),this.sub(Lh)}reflect(e){return this.sub(Lh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ut(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};kf.prototype.isVector3=!0;var F=kf,Lh=new F,Mm=new li,Gf=class Gf{constructor(e,t,i,s,r,a,c,o,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,c,o,l)}set(e,t,i,s,r,a,c,o,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=c,u[3]=t,u[4]=r,u[5]=o,u[6]=i,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],c=i[3],o=i[6],l=i[1],u=i[4],f=i[7],h=i[2],d=i[5],m=i[8],x=s[0],g=s[3],p=s[6],y=s[1],E=s[4],T=s[7],A=s[2],S=s[5],_=s[8];return r[0]=a*x+c*y+o*A,r[3]=a*g+c*E+o*S,r[6]=a*p+c*T+o*_,r[1]=l*x+u*y+f*A,r[4]=l*g+u*E+f*S,r[7]=l*p+u*T+f*_,r[2]=h*x+d*y+m*A,r[5]=h*g+d*E+m*S,r[8]=h*p+d*T+m*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],c=e[5],o=e[6],l=e[7],u=e[8];return t*a*u-t*c*l-i*r*u+i*c*o+s*r*l-s*a*o}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],c=e[5],o=e[6],l=e[7],u=e[8],f=u*a-c*l,h=c*o-u*r,d=l*r-a*o,m=t*f+i*h+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=f*x,e[1]=(s*l-u*i)*x,e[2]=(c*i-s*a)*x,e[3]=h*x,e[4]=(u*t-s*o)*x,e[5]=(s*r-c*t)*x,e[6]=d*x,e[7]=(i*o-l*t)*x,e[8]=(a*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,c){let o=Math.cos(r),l=Math.sin(r);return this.set(i*o,i*l,-i*(o*a+l*c)+a+e,-s*l,s*o,-s*(-l*a+o*c)+c+t,0,0,1),this}scale(e,t){return ki("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Dh.makeScale(e,t)),this}rotate(e){return ki("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Dh.makeRotation(-e)),this}translate(e,t){return ki("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Dh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Gf.prototype.isMatrix3=!0;var Je=Gf,Dh=new Je,Sm=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tm=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ux(){let n={enabled:!0,workingColorSpace:to,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===_t&&(s.r=cs(s.r),s.g=cs(s.g),s.b=cs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_t&&(s.r=ra(s.r),s.g=ra(s.g),s.b=ra(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ds?no:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[to]:{primaries:e,whitePoint:i,transfer:no,toXYZ:Sm,fromXYZ:Tm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Dn},outputColorSpaceConfig:{drawingBufferColorSpace:Dn}},[Dn]:{primaries:e,whitePoint:i,transfer:_t,toXYZ:Sm,fromXYZ:Tm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Dn}}}),n}var lt=ux();function cs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ra(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Gr,ul=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Gr===void 0&&(Gr=io("canvas")),Gr.width=e.width,Gr.height=e.height;let s=Gr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Gr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=io("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=cs(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(cs(t[i]/255)*255):t[i]=cs(t[i]);return{data:t,width:e.width,height:e.height}}else return Ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},hx=0,la=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:hx++}),this.uuid=fr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,c=s.length;a<c;a++)s[a].isDataTexture?r.push(Nh(s[a].image)):r.push(Nh(s[a]))}else r=Nh(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Nh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ul.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ze("Texture: Unable to serialize Texture."),{})}var fx=0,Uh=new F,Un=class n extends Vi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=zi,s=zi,r=Nn,a=ur,c=Pi,o=kn,l=n.DEFAULT_ANISOTROPY,u=ds){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fx++}),this.uuid=fr(),this.name="",this.source=new la(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=c,this.internalFormat=null,this.type=o,this.offset=new ze(0,0),this.repeat=new ze(1,1),this.center=new ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Uh).x}get height(){return this.source.getSize(Uh).y}get depth(){return this.source.getSize(Uh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ze(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Mf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case al:e.x=e.x-Math.floor(e.x);break;case zi:e.x=e.x<0?0:1;break;case ol:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case al:e.y=e.y-Math.floor(e.y);break;case zi:e.y=e.y<0?0:1;break;case ol:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Un.DEFAULT_IMAGE=null;Un.DEFAULT_MAPPING=Mf;Un.DEFAULT_ANISOTROPY=1;var Vf=class Vf{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ut(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,o=e.elements,l=o[0],u=o[4],f=o[8],h=o[1],d=o[5],m=o[9],x=o[2],g=o[6],p=o[10];if(Math.abs(u-h)<.01&&Math.abs(f-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(l+1)/2,T=(d+1)/2,A=(p+1)/2,S=(u+h)/4,_=(f+x)/4,M=(m+g)/4;return E>T&&E>A?E<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(E),s=S/i,r=_/i):T>A?T<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),i=S/s,r=M/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=_/r,s=M/r),this.set(i,s,r,t),this}let y=Math.sqrt((g-m)*(g-m)+(f-x)*(f-x)+(h-u)*(h-u));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(f-x)/y,this.z=(h-u)/y,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this.w=ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this.w=ut(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ut(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Vf.prototype.isVector4=!0;var Et=Vf,hl=class extends Vi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Et(0,0,e,t),this.scissorTest=!1,this.viewport=new Et(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Un({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Nn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let c=this.textures[r],o=c.images?c.images[0]:c.image;o.width=e,o.height=t,o.depth=i,c.isData3DTexture!==!0&&(c.isArrayTexture=o.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new la(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yn=class extends hl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ro=class extends Un{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Rt,this.minFilter=Rt,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var fl=class extends Un{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Rt,this.minFilter=Rt,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Pl=class Pl{constructor(e,t,i,s,r,a,c,o,l,u,f,h,d,m,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,c,o,l,u,f,h,d,m,x,g)}set(e,t,i,s,r,a,c,o,l,u,f,h,d,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=c,p[13]=o,p[2]=l,p[6]=u,p[10]=f,p[14]=h,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Pl().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Vr.setFromMatrixColumn(e,0).length(),r=1/Vr.setFromMatrixColumn(e,1).length(),a=1/Vr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),c=Math.sin(i),o=Math.cos(s),l=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let h=a*u,d=a*f,m=c*u,x=c*f;t[0]=o*u,t[4]=-o*f,t[8]=l,t[1]=d+m*l,t[5]=h-x*l,t[9]=-c*o,t[2]=x-h*l,t[6]=m+d*l,t[10]=a*o}else if(e.order==="YXZ"){let h=o*u,d=o*f,m=l*u,x=l*f;t[0]=h+x*c,t[4]=m*c-d,t[8]=a*l,t[1]=a*f,t[5]=a*u,t[9]=-c,t[2]=d*c-m,t[6]=x+h*c,t[10]=a*o}else if(e.order==="ZXY"){let h=o*u,d=o*f,m=l*u,x=l*f;t[0]=h-x*c,t[4]=-a*f,t[8]=m+d*c,t[1]=d+m*c,t[5]=a*u,t[9]=x-h*c,t[2]=-a*l,t[6]=c,t[10]=a*o}else if(e.order==="ZYX"){let h=a*u,d=a*f,m=c*u,x=c*f;t[0]=o*u,t[4]=m*l-d,t[8]=h*l+x,t[1]=o*f,t[5]=x*l+h,t[9]=d*l-m,t[2]=-l,t[6]=c*o,t[10]=a*o}else if(e.order==="YZX"){let h=a*o,d=a*l,m=c*o,x=c*l;t[0]=o*u,t[4]=x-h*f,t[8]=m*f+d,t[1]=f,t[5]=a*u,t[9]=-c*u,t[2]=-l*u,t[6]=d*f+m,t[10]=h-x*f}else if(e.order==="XZY"){let h=a*o,d=a*l,m=c*o,x=c*l;t[0]=o*u,t[4]=-f,t[8]=l*u,t[1]=h*f+x,t[5]=a*u,t[9]=d*f-m,t[2]=m*f-d,t[6]=c*u,t[10]=x*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(dx,e,px)}lookAt(e,t,i){let s=this.elements;return Xn.subVectors(e,t),Xn.lengthSq()===0&&(Xn.z=1),Xn.normalize(),Ts.crossVectors(i,Xn),Ts.lengthSq()===0&&(Math.abs(i.z)===1?Xn.x+=1e-4:Xn.z+=1e-4,Xn.normalize(),Ts.crossVectors(i,Xn)),Ts.normalize(),Mc.crossVectors(Xn,Ts),s[0]=Ts.x,s[4]=Mc.x,s[8]=Xn.x,s[1]=Ts.y,s[5]=Mc.y,s[9]=Xn.y,s[2]=Ts.z,s[6]=Mc.z,s[10]=Xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],c=i[4],o=i[8],l=i[12],u=i[1],f=i[5],h=i[9],d=i[13],m=i[2],x=i[6],g=i[10],p=i[14],y=i[3],E=i[7],T=i[11],A=i[15],S=s[0],_=s[4],M=s[8],I=s[12],C=s[1],z=s[5],H=s[9],N=s[13],W=s[2],U=s[6],k=s[10],L=s[14],Y=s[3],V=s[7],j=s[11],re=s[15];return r[0]=a*S+c*C+o*W+l*Y,r[4]=a*_+c*z+o*U+l*V,r[8]=a*M+c*H+o*k+l*j,r[12]=a*I+c*N+o*L+l*re,r[1]=u*S+f*C+h*W+d*Y,r[5]=u*_+f*z+h*U+d*V,r[9]=u*M+f*H+h*k+d*j,r[13]=u*I+f*N+h*L+d*re,r[2]=m*S+x*C+g*W+p*Y,r[6]=m*_+x*z+g*U+p*V,r[10]=m*M+x*H+g*k+p*j,r[14]=m*I+x*N+g*L+p*re,r[3]=y*S+E*C+T*W+A*Y,r[7]=y*_+E*z+T*U+A*V,r[11]=y*M+E*H+T*k+A*j,r[15]=y*I+E*N+T*L+A*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],c=e[5],o=e[9],l=e[13],u=e[2],f=e[6],h=e[10],d=e[14],m=e[3],x=e[7],g=e[11],p=e[15],y=o*d-l*h,E=c*d-l*f,T=c*h-o*f,A=a*d-l*u,S=a*h-o*u,_=a*f-c*u;return t*(x*y-g*E+p*T)-i*(m*y-g*A+p*S)+s*(m*E-x*A+p*_)-r*(m*T-x*S+g*_)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],c=e[9],o=e[2],l=e[6],u=e[10];return t*(a*u-c*l)-i*(r*u-c*o)+s*(r*l-a*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],c=e[5],o=e[6],l=e[7],u=e[8],f=e[9],h=e[10],d=e[11],m=e[12],x=e[13],g=e[14],p=e[15],y=t*c-i*a,E=t*o-s*a,T=t*l-r*a,A=i*o-s*c,S=i*l-r*c,_=s*l-r*o,M=u*x-f*m,I=u*g-h*m,C=u*p-d*m,z=f*g-h*x,H=f*p-d*x,N=h*p-d*g,W=y*N-E*H+T*z+A*C-S*I+_*M;if(W===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/W;return e[0]=(c*N-o*H+l*z)*U,e[1]=(s*H-i*N-r*z)*U,e[2]=(x*_-g*S+p*A)*U,e[3]=(h*S-f*_-d*A)*U,e[4]=(o*C-a*N-l*I)*U,e[5]=(t*N-s*C+r*I)*U,e[6]=(g*T-m*_-p*E)*U,e[7]=(u*_-h*T+d*E)*U,e[8]=(a*H-c*C+l*M)*U,e[9]=(i*C-t*H-r*M)*U,e[10]=(m*S-x*T+p*y)*U,e[11]=(f*T-u*S-d*y)*U,e[12]=(c*I-a*z-o*M)*U,e[13]=(t*z-i*I+s*M)*U,e[14]=(x*E-m*A-g*y)*U,e[15]=(u*A-f*E+h*y)*U,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,c=e.y,o=e.z,l=r*a,u=r*c;return this.set(l*a+i,l*c-s*o,l*o+s*c,0,l*c+s*o,u*c+i,u*o-s*a,0,l*o-s*c,u*o+s*a,r*o*o+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,c=t._z,o=t._w,l=r+r,u=a+a,f=c+c,h=r*l,d=r*u,m=r*f,x=a*u,g=a*f,p=c*f,y=o*l,E=o*u,T=o*f,A=i.x,S=i.y,_=i.z;return s[0]=(1-(x+p))*A,s[1]=(d+T)*A,s[2]=(m-E)*A,s[3]=0,s[4]=(d-T)*S,s[5]=(1-(h+p))*S,s[6]=(g+y)*S,s[7]=0,s[8]=(m+E)*_,s[9]=(g-y)*_,s[10]=(1-(h+x))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Vr.set(s[0],s[1],s[2]).length(),c=Vr.set(s[4],s[5],s[6]).length(),o=Vr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),vi.copy(this);let l=1/a,u=1/c,f=1/o;return vi.elements[0]*=l,vi.elements[1]*=l,vi.elements[2]*=l,vi.elements[4]*=u,vi.elements[5]*=u,vi.elements[6]*=u,vi.elements[8]*=f,vi.elements[9]*=f,vi.elements[10]*=f,t.setFromRotationMatrix(vi),i.x=a,i.y=c,i.z=o,this}makePerspective(e,t,i,s,r,a,c=ci,o=!1){let l=this.elements,u=2*r/(t-e),f=2*r/(i-s),h=(t+e)/(t-e),d=(i+s)/(i-s),m,x;if(o)m=r/(a-r),x=a*r/(a-r);else if(c===ci)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(c===oa)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,c=ci,o=!1){let l=this.elements,u=2/(t-e),f=2/(i-s),h=-(t+e)/(t-e),d=-(i+s)/(i-s),m,x;if(o)m=1/(a-r),x=a/(a-r);else if(c===ci)m=-2/(a-r),x=-(a+r)/(a-r);else if(c===oa)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Pl.prototype.isMatrix4=!0;var ht=Pl,Vr=new F,vi=new ht,dx=new F(0,0,0),px=new F(1,1,1),Ts=new F,Mc=new F,Xn=new F,Em=new ht,Am=new li,Ti=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],c=s[8],o=s[1],l=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(ut(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(c,d),this._z=Math.atan2(o,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ut(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-ut(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(c,d));break;case"XZY":this._z=Math.asin(-ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(c,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Em.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Em,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Am.setFromEuler(this),this.setFromQuaternion(Am,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ti.DEFAULT_ORDER="XYZ";var ao=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},mx=0,wm=new F,Hr=new li,is=new ht,Sc=new F,qa=new F,gx=new F,_x=new li,Cm=new F(1,0,0),Rm=new F(0,1,0),Pm=new F(0,0,1),Im={type:"added"},xx={type:"removed"},Wr={type:"childadded",child:null},Oh={type:"childremoved",child:null},Fh=!0,Bh=!0,Xt=class n extends Vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mx++}),this.uuid=fr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new F,t=new Ti,i=new li,s=new F(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ht},normalMatrix:{value:new Je}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=Fh,this.matrixWorldAutoUpdate=Bh,this.matrixWorldNeedsUpdate=!1,this.layers=new ao,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Hr.setFromAxisAngle(e,t),this.quaternion.multiply(Hr),this}rotateOnWorldAxis(e,t){return Hr.setFromAxisAngle(e,t),this.quaternion.premultiply(Hr),this}rotateX(e){return this.rotateOnAxis(Cm,e)}rotateY(e){return this.rotateOnAxis(Rm,e)}rotateZ(e){return this.rotateOnAxis(Pm,e)}translateOnAxis(e,t){return wm.copy(e).applyQuaternion(this.quaternion),this.position.add(wm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Cm,e)}translateY(e){return this.translateOnAxis(Rm,e)}translateZ(e){return this.translateOnAxis(Pm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(is.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Sc.copy(e):Sc.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),qa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?is.lookAt(qa,Sc,this.up):is.lookAt(Sc,qa,this.up),this.quaternion.setFromRotationMatrix(is),s&&(is.extractRotation(s.matrixWorld),Hr.setFromRotationMatrix(is),this.quaternion.premultiply(Hr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(We("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Im),Wr.child=e,this.dispatchEvent(Wr),Wr.child=null):We("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(xx),Oh.child=e,this.dispatchEvent(Oh),Oh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),is.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),is.multiply(e.parent.matrixWorld)),e.applyMatrix4(is),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Im),Wr.child=e,this.dispatchEvent(Wr),Wr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qa,e,gx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qa,_x,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,c=r.length;a<c;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(c=>({...c})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(c,o){return c[o.uuid]===void 0&&(c[o.uuid]=o.toJSON(e)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let o=c.shapes;if(Array.isArray(o))for(let l=0,u=o.length;l<u;l++){let f=o[l];r(e.shapes,f)}else r(e.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let o=0,l=this.material.length;o<l;o++)c.push(r(e.materials,this.material[o]));s.material=c}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let c=0;c<this.children.length;c++)s.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let c=0;c<this.animations.length;c++){let o=this.animations[c];s.animations.push(r(e.animations,o))}}if(t){let c=a(e.geometries),o=a(e.materials),l=a(e.textures),u=a(e.images),f=a(e.shapes),h=a(e.skeletons),d=a(e.animations),m=a(e.nodes);c.length>0&&(i.geometries=c),o.length>0&&(i.materials=o),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(c){let o=[];for(let l in c){let u=c[l];delete u.metadata,o.push(u)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ki('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Fh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ki('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Fh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ki('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Bh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ki('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Bh=e}};Xt.DEFAULT_UP=new F(0,1,0);var Jt=class extends Xt{constructor(){super(),this.isGroup=!0,this.type="Group"}},vx={type:"move"},ua=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,c=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,i),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,m=.005;l.inputState.pinching&&h>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));c!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(vx)))}return c!==null&&(c.visible=s!==null),o!==null&&(o.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Jt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},O0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yi={h:0,s:0,l:0},er={h:0,s:0,l:0};function zh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var $e=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Dn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=lt.workingColorSpace){return this.r=e,this.g=t,this.b=i,lt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=lt.workingColorSpace){if(e=lx(e,1),t=ut(t,0,1),i=ut(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=zh(a,r,e+1/3),this.g=zh(a,r,e),this.b=zh(a,r,e-1/3)}return lt.colorSpaceToWorking(this,s),this}setStyle(e,t=Dn){function i(r){r!==void 0&&parseFloat(r)<1&&Ze("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],c=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ze("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Dn){let i=O0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=cs(e.r),this.g=cs(e.g),this.b=cs(e.b),this}copyLinearToSRGB(e){return this.r=ra(e.r),this.g=ra(e.g),this.b=ra(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Dn){return lt.workingToColorSpace(Mn.copy(this),e),Math.round(ut(Mn.r*255,0,255))*65536+Math.round(ut(Mn.g*255,0,255))*256+Math.round(ut(Mn.b*255,0,255))}getHexString(e=Dn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace(Mn.copy(this),t);let i=Mn.r,s=Mn.g,r=Mn.b,a=Math.max(i,s,r),c=Math.min(i,s,r),o,l,u=(c+a)/2;if(c===a)o=0,l=0;else{let f=a-c;switch(l=u<=.5?f/(a+c):f/(2-a-c),a){case i:o=(s-r)/f+(s<r?6:0);break;case s:o=(r-i)/f+2;break;case r:o=(i-s)/f+4;break}o/=6}return e.h=o,e.s=l,e.l=u,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace(Mn.copy(this),t),e.r=Mn.r,e.g=Mn.g,e.b=Mn.b,e}getStyle(e=Dn){lt.workingToColorSpace(Mn.copy(this),e);let t=Mn.r,i=Mn.g,s=Mn.b;return e!==Dn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(yi),this.setHSL(yi.h+e,yi.s+t,yi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(yi),e.getHSL(er),yi.s===0&&(yi.h=er.h),er.s===0&&(er.h=yi.h);let i=Ih(yi.h,er.h,t),s=Ih(yi.s,er.s,t),r=Ih(yi.l,er.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mn=new $e;$e.NAMES=O0;var oo=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new $e(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ei=class extends Xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ti,this.environmentIntensity=1,this.environmentRotation=new Ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},bi=new F,ss=new F,kh=new F,rs=new F,qr=new F,Xr=new F,Lm=new F,Gh=new F,Vh=new F,Hh=new F,Wh=new Et,qh=new Et,Xh=new Et,ha=class n{constructor(e=new F,t=new F,i=new F){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),bi.subVectors(e,t),s.cross(bi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){bi.subVectors(s,t),ss.subVectors(i,t),kh.subVectors(e,t);let a=bi.dot(bi),c=bi.dot(ss),o=bi.dot(kh),l=ss.dot(ss),u=ss.dot(kh),f=a*l-c*c;if(f===0)return r.set(0,0,0),null;let h=1/f,d=(l*o-c*u)*h,m=(a*u-c*o)*h;return r.set(1-d-m,m,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,rs)===null?!1:rs.x>=0&&rs.y>=0&&rs.x+rs.y<=1}static getInterpolation(e,t,i,s,r,a,c,o){return this.getBarycoord(e,t,i,s,rs)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,rs.x),o.addScaledVector(a,rs.y),o.addScaledVector(c,rs.z),o)}static getInterpolatedAttribute(e,t,i,s,r,a){return Wh.setScalar(0),qh.setScalar(0),Xh.setScalar(0),Wh.fromBufferAttribute(e,t),qh.fromBufferAttribute(e,i),Xh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Wh,r.x),a.addScaledVector(qh,r.y),a.addScaledVector(Xh,r.z),a}static isFrontFacing(e,t,i,s){return bi.subVectors(i,t),ss.subVectors(e,t),bi.cross(ss).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bi.subVectors(this.c,this.b),ss.subVectors(this.a,this.b),bi.cross(ss).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,c;qr.subVectors(s,i),Xr.subVectors(r,i),Gh.subVectors(e,i);let o=qr.dot(Gh),l=Xr.dot(Gh);if(o<=0&&l<=0)return t.copy(i);Vh.subVectors(e,s);let u=qr.dot(Vh),f=Xr.dot(Vh);if(u>=0&&f<=u)return t.copy(s);let h=o*f-u*l;if(h<=0&&o>=0&&u<=0&&o-u>0)return a=o/(o-u),t.copy(i).addScaledVector(qr,a);Hh.subVectors(e,r);let d=qr.dot(Hh),m=Xr.dot(Hh);if(m>=0&&d<=m)return t.copy(r);let x=d*l-o*m;if(x<=0&&l>=0&&m<=0)return c=l/(l-m),t.copy(i).addScaledVector(Xr,c);let g=u*m-d*f;if(g<=0&&f-u>=0&&d-m>=0)return Lm.subVectors(r,s),c=(f-u)/(f-u+(d-m)),t.copy(s).addScaledVector(Lm,c);let p=1/(g+x+h);return a=x*p,c=h*p,t.copy(i).addScaledVector(qr,a).addScaledVector(Xr,c)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ui=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Mi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Mi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Mi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,c=r.count;a<c;a++)e.isMesh===!0?e.getVertexPosition(a,Mi):Mi.fromBufferAttribute(r,a),Mi.applyMatrix4(e.matrixWorld),this.expandByPoint(Mi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Tc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Tc.copy(i.boundingBox)),Tc.applyMatrix4(e.matrixWorld),this.union(Tc)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Mi),Mi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Xa),Ec.subVectors(this.max,Xa),$r.subVectors(e.a,Xa),Yr.subVectors(e.b,Xa),jr.subVectors(e.c,Xa),!$h(yx,$r,Yr,jr,Ec)))return!1;Es.subVectors(Yr,$r),As.subVectors(jr,Yr),tr.subVectors($r,jr);let t=[0,-Es.z,Es.y,0,-As.z,As.y,0,-tr.z,tr.y,Es.z,0,-Es.x,As.z,0,-As.x,tr.z,0,-tr.x,-Es.y,Es.x,0,-As.y,As.x,0,-tr.y,tr.x,0];return $h(t,$r,Yr,jr,Ec)?(Ac.crossVectors(Es,As),t=[Ac.x,Ac.y,Ac.z],$h(t,$r,Yr,jr,Ec)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Mi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Mi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(as[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),as[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),as[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),as[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),as[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),as[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),as[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),as[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(as),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},as=[new F,new F,new F,new F,new F,new F,new F,new F],Mi=new F,Tc=new ui,$r=new F,Yr=new F,jr=new F,Es=new F,As=new F,tr=new F,Xa=new F,Ec=new F,Ac=new F,nr=new F,yx=[1,0,0,0,1,0,0,0,1];function $h(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){nr.fromArray(n,r);let c=s.x*Math.abs(nr.x)+s.y*Math.abs(nr.y)+s.z*Math.abs(nr.z),o=e.dot(nr),l=t.dot(nr),u=i.dot(nr);if(Math.max(-Math.max(o,l,u),Math.min(o,l,u))>c)return!1}return!0}var jt=new F,wc=new ze,bx=0,nn=class extends Vi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:bx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Df,this.updateRanges=[],this.gpuType=On,this.version=0,this._normalizationScale=e!==void 0?gu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)wc.fromBufferAttribute(this,t),wc.applyMatrix3(e),this.setXY(t,wc.x,wc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix3(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):N0(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):U0(e,this.array)}};var fa=class extends nn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var da=class extends nn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var dt=class extends nn{constructor(e,t,i){super(new Float32Array(e),t,i)}},Mx=new ui,$a=new F,Yh=new F,Cs=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Mx.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$a.subVectors(e,this.center);let t=$a.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector($a,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Yh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($a.copy(e.center).add(Yh)),this.expandByPoint($a.copy(e.center).sub(Yh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Sx=0,oi=new ht,jh=new Xt,Zr=new F,$n=new ui,Ya=new ui,Fi=new F,Cc=new F,Rc=new F,sn=class n extends Vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sx++}),this.uuid=fr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ax(e)?da:fa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Je().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return oi.makeRotationFromQuaternion(e),this.applyMatrix4(oi),this}rotateX(e){return oi.makeRotationX(e),this.applyMatrix4(oi),this}rotateY(e){return oi.makeRotationY(e),this.applyMatrix4(oi),this}rotateZ(e){return oi.makeRotationZ(e),this.applyMatrix4(oi),this}translate(e,t,i){return oi.makeTranslation(e,t,i),this.applyMatrix4(oi),this}scale(e,t,i){return oi.makeScale(e,t,i),this.applyMatrix4(oi),this}lookAt(e){return jh.lookAt(e),jh.updateMatrix(),this.applyMatrix4(jh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zr).negate(),this.translate(Zr.x,Zr.y,Zr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new dt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ui);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];$n.setFromBufferAttribute(r),this.morphTargetsRelative?(Cc.addVectors(this.boundingBox.min,$n.min),Rc.addVectors(this.boundingBox.max,$n.max),this.boundingBox.expandByPoint(Cc),this.boundingBox.expandByPoint(Rc)):(this.boundingBox.expandByPoint($n.min),this.boundingBox.expandByPoint($n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&We('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let i=this.boundingSphere.center;if($n.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let c=t[r];Ya.setFromBufferAttribute(c),this.morphTargetsRelative?(Cc.addVectors($n.min,Ya.min),Rc.addVectors($n.max,Ya.max),$n.expandByPoint(Cc),$n.expandByPoint(Rc)):($n.expandByPoint(Ya.min),$n.expandByPoint(Ya.max))}$n.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Fi.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Fi));if(t)for(let r=0,a=t.length;r<a;r++){let c=t[r],o=this.morphTargetsRelative;for(let l=0,u=c.count;l<u;l++)Fi.fromBufferAttribute(c,l),o&&(Zr.fromBufferAttribute(e,l),Fi.add(Zr)),s=Math.max(s,i.distanceToSquared(Fi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&We('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){We("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new nn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let c=[],o=[],l=new Uint8Array(i.count);for(let I=0;I<i.count;I++)c[I]=new F,o[I]=new F;let u=new F,f=new F,h=new F,d=new ze,m=new ze,x=new ze,g=new F,p=new F;function y(I,C,z){l[I]=l[C]=l[z]=1,u.fromBufferAttribute(i,I),f.fromBufferAttribute(i,C),h.fromBufferAttribute(i,z),d.fromBufferAttribute(r,I),m.fromBufferAttribute(r,C),x.fromBufferAttribute(r,z),f.sub(u),h.sub(u),m.sub(d),x.sub(d);let H=1/(m.x*x.y-x.x*m.y);isFinite(H)&&(g.copy(f).multiplyScalar(x.y).addScaledVector(h,-m.y).multiplyScalar(H),p.copy(h).multiplyScalar(m.x).addScaledVector(f,-x.x).multiplyScalar(H),c[I].add(g),c[C].add(g),c[z].add(g),o[I].add(p),o[C].add(p),o[z].add(p))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let I=0,C=E.length;I<C;++I){let z=E[I],H=z.start,N=z.count;for(let W=H,U=Math.min(e.count,H+N);W<U;W+=3)y(e.getX(W+0),e.getX(W+1),e.getX(W+2))}let T=new F,A=new F,S=new F,_=new F;function M(I){S.fromBufferAttribute(s,I),_.copy(S);let C=c[I];T.copy(C),T.sub(S.multiplyScalar(S.dot(C))).normalize(),T.lengthSq()===0&&(Math.abs(_.x)<.9?T.set(1,0,0):T.set(0,1,0),T.crossVectors(_,T).normalize()),A.crossVectors(_,C);let H=A.dot(o[I])<0?-1:1;a.setXYZW(I,T.x,T.y,T.z,H)}for(let I=0,C=i.count;I<C;++I)l[I]&&M(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new nn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);let s=new F,r=new F,a=new F,c=new F,o=new F,l=new F,u=new F,f=new F;if(e)for(let h=0,d=e.count;h<d;h+=3){let m=e.getX(h+0),x=e.getX(h+1),g=e.getX(h+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),c.fromBufferAttribute(i,m),o.fromBufferAttribute(i,x),l.fromBufferAttribute(i,g),c.add(u),o.add(u),l.add(u),i.setXYZ(m,c.x,c.y,c.z),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let h=0,d=t.count;h<d;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Fi.fromBufferAttribute(e,t),Fi.normalize(),e.setXYZ(t,Fi.x,Fi.y,Fi.z)}toNonIndexed(){function e(c,o){let l=c.array,u=c.itemSize,f=c.normalized,h=new l.constructor(o.length*u),d=0,m=0;for(let x=0,g=o.length;x<g;x++){c.isInterleavedBufferAttribute?d=o[x]*c.data.stride+c.offset:d=o[x]*u;for(let p=0;p<u;p++)h[m++]=l[d++]}return new nn(h,u,f)}if(this.index===null)return Ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let c in s){let o=s[c],l=e(o,i);t.setAttribute(c,l)}let r=this.morphAttributes;for(let c in r){let o=[],l=r[c];for(let u=0,f=l.length;u<f;u++){let h=l[u],d=e(h,i);o.push(d)}t.morphAttributes[c]=o}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let c=0,o=a.length;c<o;c++){let l=a[c];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let l in o)o[l]!==void 0&&(e[l]=o[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let o in i){let l=i[o];e.data.attributes[o]=l.toJSON(e.data)}let s={},r=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],u=[];for(let f=0,h=l.length;f<h;f++){let d=l[f];u.push(d.toJSON(e.data))}u.length>0&&(s[o]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let c=this.boundingSphere;return c!==null&&(e.data.boundingSphere=c.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],f=r[l];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let c=e.boundingBox;c!==null&&(this.boundingBox=c.clone());let o=e.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},co=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Df,this.updateRanges=[],this.version=0,this.uuid=fr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Dm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Dm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Dm(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=fr()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Ln=new F,pa=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?gu(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Ln.fromBufferAttribute(this,t),Ln.applyMatrix4(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ln.fromBufferAttribute(this,t),Ln.applyNormalMatrix(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ln.fromBufferAttribute(this,t),Ln.transformDirection(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){so("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new nn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){so("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):N0(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):U0(e,this.data.array)}},Zh=new F,Tx=new F,Ex=new Je,Si=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Zh.subVectors(i,t).cross(Tx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Zh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Ex.getNormalMatrix(e),s=this.coplanarPoint(Zh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Ax=0,Hi=class extends Vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ax++}),this.uuid=fr(),this.name="",this.type="Material",this.blending=ba,this.side=Ns,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=df,this.blendDst=pf,this.blendEquation=lr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=aa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=T0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Kc,this.stencilZFail=Kc,this.stencilZPass=Kc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ze(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let c in r){let o=r[c];delete o.metadata,a.push(o)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new $e().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Si().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ze().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ze().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ma=class extends Hi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new $e(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Jr,ja=new F,Kr=new F,Qr=new F,ea=new ze,Za=new ze,F0=new ht,Pc=new F,Ja=new F,Ic=new F,Nm=new ze,Jh=new ze,Um=new ze,lo=class extends Xt{constructor(e=new ma){if(super(),this.isSprite=!0,this.type="Sprite",Jr===void 0){Jr=new sn;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new co(t,5);Jr.setIndex([0,1,2,0,2,3]),Jr.setAttribute("position",new pa(i,3,0,!1)),Jr.setAttribute("uv",new pa(i,2,3,!1))}this.geometry=Jr,this.material=e,this.center=new ze(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&We('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Kr.setFromMatrixScale(this.matrixWorld),F0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Qr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Kr.multiplyScalar(-Qr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;Lc(Pc.set(-.5,-.5,0),Qr,a,Kr,s,r),Lc(Ja.set(.5,-.5,0),Qr,a,Kr,s,r),Lc(Ic.set(.5,.5,0),Qr,a,Kr,s,r),Nm.set(0,0),Jh.set(1,0),Um.set(1,1);let c=e.ray.intersectTriangle(Pc,Ja,Ic,!1,ja);if(c===null&&(Lc(Ja.set(-.5,.5,0),Qr,a,Kr,s,r),Jh.set(0,1),c=e.ray.intersectTriangle(Pc,Ic,Ja,!1,ja),c===null))return;let o=e.ray.origin.distanceTo(ja);o<e.near||o>e.far||t.push({distance:o,point:ja.clone(),uv:ha.getInterpolation(ja,Pc,Ja,Ic,Nm,Jh,Um,new ze),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Lc(n,e,t,i,s,r){ea.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Za.x=r*ea.x-s*ea.y,Za.y=s*ea.x+r*ea.y):Za.copy(ea),n.copy(e),n.x+=Za.x,n.y+=Za.y,n.applyMatrix4(F0)}var os=new F,Kh=new F,Dc=new F,Nc=new F,dl=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,os)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=os.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(os.copy(this.origin).addScaledVector(this.direction,t),os.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Kh.copy(e).add(t).multiplyScalar(.5),Dc.copy(t).sub(e).normalize(),Nc.copy(this.origin).sub(Kh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Dc),c=Nc.dot(this.direction),o=-Nc.dot(Dc),l=Nc.lengthSq(),u=Math.abs(1-a*a),f,h,d,m;if(u>0)if(f=a*o-c,h=a*c-o,m=r*u,f>=0)if(h>=-m)if(h<=m){let x=1/u;f*=x,h*=x,d=f*(f+a*h+2*c)+h*(a*f+h+2*o)+l}else h=r,f=Math.max(0,-(a*h+c)),d=-f*f+h*(h+2*o)+l;else h=-r,f=Math.max(0,-(a*h+c)),d=-f*f+h*(h+2*o)+l;else h<=-m?(f=Math.max(0,-(-a*r+c)),h=f>0?-r:Math.min(Math.max(-r,-o),r),d=-f*f+h*(h+2*o)+l):h<=m?(f=0,h=Math.min(Math.max(-r,-o),r),d=h*(h+2*o)+l):(f=Math.max(0,-(a*r+c)),h=f>0?r:Math.min(Math.max(-r,-o),r),d=-f*f+h*(h+2*o)+l);else h=a>0?-r:r,f=Math.max(0,-(a*h+c)),d=-f*f+h*(h+2*o)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Kh).addScaledVector(Dc,h),d}intersectSphere(e,t){if(e.radius<0)return null;os.subVectors(e.center,this.origin);let i=os.dot(this.direction),s=os.dot(os)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),c=i-a,o=i+a;return o<0?null:c<0?this.at(o,t):this.at(c,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,c,o,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return l>=0?(i=(e.min.x-h.x)*l,s=(e.max.x-h.x)*l):(i=(e.max.x-h.x)*l,s=(e.min.x-h.x)*l),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(c=(e.min.z-h.z)*f,o=(e.max.z-h.z)*f):(c=(e.max.z-h.z)*f,o=(e.min.z-h.z)*f),i>o||c>s)||((c>i||i!==i)&&(i=c),(o<s||s!==s)&&(s=o),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,os)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,c=this.direction,o=c.x,l=c.y,u=c.z,f=e.x-a.x,h=e.y-a.y,d=e.z-a.z,m=t.x-a.x,x=t.y-a.y,g=t.z-a.z,p=i.x-a.x,y=i.y-a.y,E=i.z-a.z,T=Math.abs(o),A=Math.abs(l),S=Math.abs(u),_,M,I,C,z,H,N,W,U,k,L,Y;if(T>=A&&T>=S?(I=o,H=f,U=m,Y=p,o>=0?(_=l,M=u,C=h,z=d,N=x,W=g,k=y,L=E):(_=u,M=l,C=d,z=h,N=g,W=x,k=E,L=y)):A>=S?(I=l,H=h,U=x,Y=y,l>=0?(_=u,M=o,C=d,z=f,N=g,W=m,k=E,L=p):(_=o,M=u,C=f,z=d,N=m,W=g,k=p,L=E)):(I=u,H=d,U=g,Y=E,u>=0?(_=o,M=l,C=f,z=h,N=m,W=x,k=p,L=y):(_=l,M=o,C=h,z=f,N=x,W=m,k=y,L=p)),I===0)return null;let V=_/I,j=M/I,re=1/I,se=C-V*H,Ee=z-j*H,J=N-V*U,le=W-j*U,q=k-V*Y,fe=L-j*Y,he=q*le-fe*J,Oe=se*fe-Ee*q,Gt=J*Ee-le*se;if(s){if(he<0||Oe<0||Gt<0)return null}else if((he<0||Oe<0||Gt<0)&&(he>0||Oe>0||Gt>0))return null;let Ve=he+Oe+Gt;if(Ve===0)return null;let xt=re*(he*H+Oe*U+Gt*Y);return(Ve>0?xt<0:xt>0)?null:this.at(xt/Ve,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Sn=class extends Hi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.combine=Il,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Om=new ht,ir=new dl,Uc=new Cs,Fm=new F,Oc=new F,Fc=new F,Bc=new F,Bm=new F,zm=new F,km=new F,zc=new ze,kc=new ze,Gc=new ze,Qh=new Et,Vc=new Et,Gm=new F,Hc=new F,nt=class extends Xt{constructor(e=new sn,t=new Sn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],c=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let o=this.morphTargetInfluences;if(a&&o){Vc.setScalar(0);for(let l=0,u=a.length;l<u;l++){let f=o[l];f!==0&&(Qh.fromBufferAttribute(a[l],t),c?Vc.addScaledVector(Qh,f):Vc.addScaledVector(Qh.sub(i),f))}i.add(Vc)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Uc.copy(i.boundingSphere),Uc.applyMatrix4(r),ir.copy(e.ray).recast(e.near),!(Uc.containsPoint(ir.origin)===!1&&(ir.intersectSphere(Uc,Fm)===null||ir.origin.distanceToSquared(Fm)>(e.far-e.near)**2))&&(Om.copy(r).invert(),ir.copy(e.ray).applyMatrix4(Om),!(i.boundingBox!==null&&ir.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ir)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,c=r.index,o=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(c!==null)if(Array.isArray(a))for(let m=0,x=h.length;m<x;m++){let g=h[m],p=a[g.materialIndex],y=Math.max(g.start,d.start),E=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let T=y,A=E;T<A;T+=3){let S=c.getX(T),_=c.getX(T+1),M=c.getX(T+2);s=Wc(this,p,e,i,l,u,f,S,_,M),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let y=c.getX(g),E=c.getX(g+1),T=c.getX(g+2);s=Wc(this,a,e,i,l,u,f,y,E,T),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(o!==void 0)if(Array.isArray(a))for(let m=0,x=h.length;m<x;m++){let g=h[m],p=a[g.materialIndex],y=Math.max(g.start,d.start),E=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let T=y,A=E;T<A;T+=3){let S=T,_=T+1,M=T+2;s=Wc(this,p,e,i,l,u,f,S,_,M),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let y=g,E=g+1,T=g+2;s=Wc(this,a,e,i,l,u,f,y,E,T),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function wx(n,e,t,i,s,r,a,c){let o;if(e.side===rn?o=i.intersectTriangle(a,r,s,!0,c):o=i.intersectTriangle(s,r,a,e.side===Ns,c),o===null)return null;Hc.copy(c),Hc.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Hc);return l<t.near||l>t.far?null:{distance:l,point:Hc.clone(),object:n}}function Wc(n,e,t,i,s,r,a,c,o,l){n.getVertexAttribute("position",c,Oc),n.getVertexAttribute("position",o,Fc),n.getVertexAttribute("position",l,Bc);let u=wx(n,e,t,i,Oc,Fc,Bc,Gm);if(u){let f=new F;ha.getBarycoord(Gm,Oc,Fc,Bc,f),s&&(n.getVertexAttribute("uv",c,zc),n.getVertexAttribute("uv",o,kc),n.getVertexAttribute("uv",l,Gc),u.uv=new ze().addScaledVector(zc,f.x).addScaledVector(kc,f.y).addScaledVector(Gc,f.z)),r&&(n.getVertexAttribute("uv1",c,zc),n.getVertexAttribute("uv1",o,kc),n.getVertexAttribute("uv1",l,Gc),u.uv1=new ze().addScaledVector(zc,f.x).addScaledVector(kc,f.y).addScaledVector(Gc,f.z)),a&&(n.getVertexAttribute("normal",c,Bm),n.getVertexAttribute("normal",o,zm),n.getVertexAttribute("normal",l,km),u.normal=new F().addScaledVector(Bm,f.x).addScaledVector(zm,f.y).addScaledVector(km,f.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:c,b:o,c:l,normal:new F,materialIndex:0};ha.getNormal(Oc,Fc,Bc,h.normal),u.face=h,u.barycoord=f}return u}var rr=class extends Un{constructor(e=null,t=1,i=1,s,r,a,c,o,l=Rt,u=Rt,f,h){super(null,a,c,o,l,u,s,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ga=class extends nn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ta=new ht,Vm=new ht,qc=[],Hm=new ui,Cx=new ht,Ka=new nt,Qa=new Cs,jn=class extends nt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ga(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Cx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ui),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ta),Hm.copy(e.boundingBox).applyMatrix4(ta),this.boundingBox.union(Hm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Cs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ta),Qa.copy(e.boundingSphere).applyMatrix4(ta),this.boundingSphere.union(Qa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let c=0;c<i.length;c++)i[c]=s[a+c]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Ka.geometry=this.geometry,Ka.material=this.material,Ka.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qa.copy(this.boundingSphere),Qa.applyMatrix4(i),e.ray.intersectsSphere(Qa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ta),Vm.multiplyMatrices(i,ta),Ka.matrixWorld=Vm,Ka.raycast(e,qc);for(let a=0,c=qc.length;a<c;a++){let o=qc[a];o.instanceId=r,o.object=this,t.push(o)}qc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ga(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new rr(new Float32Array(s*this.count),s,this.count,Sa,On));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let c=this.geometry.morphTargetsRelative?1:1-a,o=s*e;return r[o]=c,r.set(i,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},sr=new Cs,Rx=new ze(.5,.5),Xc=new F,Rs=class{constructor(e=new Si,t=new Si,i=new Si,s=new Si,r=new Si,a=new Si){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let c=this.planes;return c[0].copy(e),c[1].copy(t),c[2].copy(i),c[3].copy(s),c[4].copy(r),c[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ci,i=!1){let s=this.planes,r=e.elements,a=r[0],c=r[1],o=r[2],l=r[3],u=r[4],f=r[5],h=r[6],d=r[7],m=r[8],x=r[9],g=r[10],p=r[11],y=r[12],E=r[13],T=r[14],A=r[15];if(s[0].setComponents(l-a,d-u,p-m,A-y).normalize(),s[1].setComponents(l+a,d+u,p+m,A+y).normalize(),s[2].setComponents(l+c,d+f,p+x,A+E).normalize(),s[3].setComponents(l-c,d-f,p-x,A-E).normalize(),i)s[4].setComponents(o,h,g,T).normalize(),s[5].setComponents(l-o,d-h,p-g,A-T).normalize();else if(s[4].setComponents(l-o,d-h,p-g,A-T).normalize(),t===ci)s[5].setComponents(l+o,d+h,p+g,A+T).normalize();else if(t===oa)s[5].setComponents(o,h,g,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),sr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),sr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(sr)}intersectsSprite(e){sr.center.set(0,0,0);let t=Rx.distanceTo(e.center);return sr.radius=.7071067811865476+t,sr.applyMatrix4(e.matrixWorld),this.intersectsSphere(sr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Xc.x=s.normal.x>0?e.max.x:e.min.x,Xc.y=s.normal.y>0?e.max.y:e.min.y,Xc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Xc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Wm=new ht,pl=class n{constructor(){this.coordinateSystem=ci,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Wm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Rs),i[s].setFromProjectionMatrix(Wm,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Rs),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var uo=class extends Un{constructor(e=[],t=fs,i,s,r,a,c,o,l,u){super(e,t,i,s,r,a,c,o,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ho=class extends Un{constructor(e,t,i,s,r,a,c,o,l){super(e,t,i,s,r,a,c,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ls=class extends Un{constructor(e,t,i=Ci,s,r,a,c=Rt,o=Rt,l,u=Gi,f=1){if(u!==Gi&&u!==$i)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,s,r,a,c,o,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new la(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},fo=class extends ls{constructor(e,t=Ci,i=fs,s,r,a=Rt,c=Rt,o,l=Gi){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,i,s,r,a,c,o,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},po=class extends Un{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ps=class n extends sn{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let c=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let o=[],l=[],u=[],f=[],h=0,d=0;m("z","y","x",-1,-1,i,t,e,a,r,0),m("z","y","x",1,-1,i,t,-e,a,r,1),m("x","z","y",1,1,e,i,t,s,a,2),m("x","z","y",1,-1,e,i,-t,s,a,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(o),this.setAttribute("position",new dt(l,3)),this.setAttribute("normal",new dt(u,3)),this.setAttribute("uv",new dt(f,2));function m(x,g,p,y,E,T,A,S,_,M,I){let C=T/_,z=A/M,H=T/2,N=A/2,W=S/2,U=_+1,k=M+1,L=0,Y=0,V=new F;for(let j=0;j<k;j++){let re=j*z-N;for(let se=0;se<U;se++){let Ee=se*C-H;V[x]=Ee*y,V[g]=re*E,V[p]=W,l.push(V.x,V.y,V.z),V[x]=0,V[g]=0,V[p]=S>0?1:-1,u.push(V.x,V.y,V.z),f.push(se/_),f.push(1-j/M),L+=1}}for(let j=0;j<M;j++)for(let re=0;re<_;re++){let se=h+re+U*j,Ee=h+re+U*(j+1),J=h+(re+1)+U*(j+1),le=h+(re+1)+U*j;o.push(se,Ee,le),o.push(Ee,J,le),Y+=6}c.addGroup(d,Y,I),d+=Y,h+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var _a=class n extends sn{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],c=[],o=[],l=new F,u=new ze;a.push(0,0,0),c.push(0,0,1),o.push(.5,.5);for(let f=0,h=3;f<=t;f++,h+=3){let d=i+f/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),a.push(l.x,l.y,l.z),c.push(0,0,1),u.x=(a[h]/e+1)/2,u.y=(a[h+1]/e+1)/2,o.push(u.x,u.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new dt(a,3)),this.setAttribute("normal",new dt(c,3)),this.setAttribute("uv",new dt(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Wi=class n extends sn{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,c=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:c,thetaLength:o};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],h=[],d=[],m=0,x=[],g=i/2,p=0;y(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(u),this.setAttribute("position",new dt(f,3)),this.setAttribute("normal",new dt(h,3)),this.setAttribute("uv",new dt(d,2));function y(){let T=new F,A=new F,S=0,_=(t-e)/i;for(let M=0;M<=r;M++){let I=[],C=M/r,z=C*(t-e)+e;for(let H=0;H<=s;H++){let N=H/s,W=N*o+c,U=Math.sin(W),k=Math.cos(W);A.x=z*U,A.y=-C*i+g,A.z=z*k,f.push(A.x,A.y,A.z),T.set(U,_,k).normalize(),h.push(T.x,T.y,T.z),d.push(N,1-C),I.push(m++)}x.push(I)}for(let M=0;M<s;M++)for(let I=0;I<r;I++){let C=x[I][M],z=x[I+1][M],H=x[I+1][M+1],N=x[I][M+1];(e>0||I!==0)&&(u.push(C,z,N),S+=3),(t>0||I!==r-1)&&(u.push(z,H,N),S+=3)}l.addGroup(p,S,0),p+=S}function E(T){let A=m,S=new ze,_=new F,M=0,I=T===!0?e:t,C=T===!0?1:-1;for(let H=1;H<=s;H++)f.push(0,g*C,0),h.push(0,C,0),d.push(.5,.5),m++;let z=m;for(let H=0;H<=s;H++){let W=H/s*o+c,U=Math.cos(W),k=Math.sin(W);_.x=I*k,_.y=g*C,_.z=I*U,f.push(_.x,_.y,_.z),h.push(0,C,0),S.x=U*.5+.5,S.y=k*.5*C+.5,d.push(S.x,S.y),m++}for(let H=0;H<s;H++){let N=A+H,W=z+H;T===!0?u.push(W,W+1,N):u.push(W+1,W,N),M+=3}l.addGroup(p,M,T===!0?1:2),p+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ar=class n extends Wi{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,c=Math.PI*2){super(0,e,t,i,s,r,a,c),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:c}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},xa=class n extends sn{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];c(s),l(i),u(),this.setAttribute("position",new dt(r,3)),this.setAttribute("normal",new dt(r.slice(),3)),this.setAttribute("uv",new dt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function c(y){let E=new F,T=new F,A=new F;for(let S=0;S<t.length;S+=3)d(t[S+0],E),d(t[S+1],T),d(t[S+2],A),o(E,T,A,y)}function o(y,E,T,A){let S=A+1,_=[];for(let M=0;M<=S;M++){_[M]=[];let I=y.clone().lerp(T,M/S),C=E.clone().lerp(T,M/S),z=S-M;for(let H=0;H<=z;H++)H===0&&M===S?_[M][H]=I:_[M][H]=I.clone().lerp(C,H/z)}for(let M=0;M<S;M++)for(let I=0;I<2*(S-M)-1;I++){let C=Math.floor(I/2);I%2===0?(h(_[M][C+1]),h(_[M+1][C]),h(_[M][C])):(h(_[M][C+1]),h(_[M+1][C+1]),h(_[M+1][C]))}}function l(y){let E=new F;for(let T=0;T<r.length;T+=3)E.x=r[T+0],E.y=r[T+1],E.z=r[T+2],E.normalize().multiplyScalar(y),r[T+0]=E.x,r[T+1]=E.y,r[T+2]=E.z}function u(){let y=new F;for(let E=0;E<r.length;E+=3){y.x=r[E+0],y.y=r[E+1],y.z=r[E+2];let T=g(y)/2/Math.PI+.5,A=p(y)/Math.PI+.5;a.push(T,1-A)}m(),f()}function f(){for(let y=0;y<a.length;y+=6){let E=a[y+0],T=a[y+2],A=a[y+4],S=Math.max(E,T,A),_=Math.min(E,T,A);S>.9&&_<.1&&(E<.2&&(a[y+0]+=1),T<.2&&(a[y+2]+=1),A<.2&&(a[y+4]+=1))}}function h(y){r.push(y.x,y.y,y.z)}function d(y,E){let T=y*3;E.x=e[T+0],E.y=e[T+1],E.z=e[T+2]}function m(){let y=new F,E=new F,T=new F,A=new F,S=new ze,_=new ze,M=new ze;for(let I=0,C=0;I<r.length;I+=9,C+=6){y.set(r[I+0],r[I+1],r[I+2]),E.set(r[I+3],r[I+4],r[I+5]),T.set(r[I+6],r[I+7],r[I+8]),S.set(a[C+0],a[C+1]),_.set(a[C+2],a[C+3]),M.set(a[C+4],a[C+5]),A.copy(y).add(E).add(T).divideScalar(3);let z=g(A);x(S,C+0,y,z),x(_,C+2,E,z),x(M,C+4,T,z)}}function x(y,E,T,A){A<0&&y.x===1&&(a[E]=y.x-1),T.x===0&&T.z===0&&(a[E]=A/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}},mo=class n extends xa{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var go=class n extends xa{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var _o=class n extends xa{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},qi=class n extends sn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,c=Math.floor(i),o=Math.floor(s),l=c+1,u=o+1,f=e/c,h=t/o,d=[],m=[],x=[],g=[];for(let p=0;p<u;p++){let y=p*h-a;for(let E=0;E<l;E++){let T=E*f-r;m.push(T,-y,0),x.push(0,0,1),g.push(E/c),g.push(1-p/o)}}for(let p=0;p<o;p++)for(let y=0;y<c;y++){let E=y+l*p,T=y+l*(p+1),A=y+1+l*(p+1),S=y+1+l*p;d.push(E,T,S),d.push(T,A,S)}this.setIndex(d),this.setAttribute("position",new dt(m,3)),this.setAttribute("normal",new dt(x,3)),this.setAttribute("uv",new dt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},xo=class n extends sn{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let c=[],o=[],l=[],u=[],f=e,h=(t-e)/s,d=new F,m=new ze;for(let x=0;x<=s;x++){for(let g=0;g<=i;g++){let p=r+g/i*a;d.x=f*Math.cos(p),d.y=f*Math.sin(p),o.push(d.x,d.y,d.z),l.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,u.push(m.x,m.y)}f+=h}for(let x=0;x<s;x++){let g=x*(i+1);for(let p=0;p<i;p++){let y=p+g,E=y,T=y+i+1,A=y+i+2,S=y+1;c.push(E,T,S),c.push(T,A,S)}}this.setIndex(c),this.setAttribute("position",new dt(o,3)),this.setAttribute("normal",new dt(l,3)),this.setAttribute("uv",new dt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var us=class n extends sn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:c},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let o=Math.min(a+c,Math.PI),l=0,u=[],f=new F,h=new F,d=[],m=[],x=[],g=[];for(let p=0;p<=i;p++){let y=[],E=p/i,T=a+E*c,A=e*Math.cos(T),S=Math.sqrt(e*e-A*A),_=0;p===0&&a===0?_=.5/t:p===i&&o===Math.PI&&(_=-.5/t);for(let M=0;M<=t;M++){let I=M/t,C=s+I*r;f.x=-S*Math.cos(C),f.y=A,f.z=S*Math.sin(C),m.push(f.x,f.y,f.z),h.copy(f).normalize(),x.push(h.x,h.y,h.z),g.push(I+_,1-E),y.push(l++)}u.push(y)}for(let p=0;p<i;p++)for(let y=0;y<t;y++){let E=u[p][y+1],T=u[p][y],A=u[p+1][y],S=u[p+1][y+1];(p!==0||a>0)&&d.push(E,T,S),(p!==i-1||o<Math.PI)&&d.push(T,A,S)}this.setIndex(d),this.setAttribute("position",new dt(m,3)),this.setAttribute("normal",new dt(x,3)),this.setAttribute("uv",new dt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var vo=class n extends sn{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,c=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:c},i=Math.floor(i),s=Math.floor(s);let o=[],l=[],u=[],f=[],h=new F,d=new F,m=new F;for(let x=0;x<=i;x++){let g=a+x/i*c;for(let p=0;p<=s;p++){let y=p/s*r;d.x=(e+t*Math.cos(g))*Math.cos(y),d.y=(e+t*Math.cos(g))*Math.sin(y),d.z=t*Math.sin(g),l.push(d.x,d.y,d.z),h.x=e*Math.cos(y),h.y=e*Math.sin(y),m.subVectors(d,h).normalize(),u.push(m.x,m.y,m.z),f.push(p/s),f.push(x/i)}}for(let x=1;x<=i;x++)for(let g=1;g<=s;g++){let p=(s+1)*x+g-1,y=(s+1)*(x-1)+g-1,E=(s+1)*(x-1)+g,T=(s+1)*x+g;o.push(p,y,T),o.push(y,E,T)}this.setIndex(o),this.setAttribute("position",new dt(l,3)),this.setAttribute("normal",new dt(u,3)),this.setAttribute("uv",new dt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function dr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(qm(s))s.isRenderTargetTexture?(Ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(qm(s[0])){let r=[];for(let a=0,c=s.length;a<c;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Tn(n){let e={};for(let t=0;t<n.length;t++){let i=dr(n[t]);for(let s in i)e[s]=i[s]}return e}function qm(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Px(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Uf(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}var _u={clone:dr,merge:Tn},Ix=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Zn=class extends Hi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ix,this.fragmentShader=Lx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=dr(e.uniforms),this.uniformsGroups=Px(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new $e().setHex(s.value);break;case"v2":this.uniforms[i].value=new ze().fromArray(s.value);break;case"v3":this.uniforms[i].value=new F().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Et().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Je().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ht().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ml=class extends Zn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var yo=class extends Hi{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new $e(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Do,this.normalScale=new ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var hs=class extends Hi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Do,this.normalScale=new ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.combine=Il,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},gl=class extends Hi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=M0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},_l=class extends Hi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function na(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function $c(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Is=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let c=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===c)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let c=t[1];e<c&&(i=2,r=c);for(let o=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let c=i+a>>>1;e<t[c]?a=c:i=c+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},xl=class extends Is{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nf,endingEnd:nf}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,c=s[r],o=s[a];if(c===void 0)switch(this.getSettings_().endingStart){case sf:r=e,c=2*t-i;break;case rf:r=s.length-2,c=t+s[r]-s[r+1];break;default:r=e,c=i}if(o===void 0)switch(this.getSettings_().endingEnd){case sf:a=e,o=2*i-t;break;case rf:a=1,o=i+s[1]-s[0];break;default:a=e-1,o=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-c),this._weightNext=l/(o-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,o=e*c,l=o-c,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,m=(i-t)/(s-t),x=m*m,g=x*m,p=-h*g+2*h*x-h*m,y=(1+h)*g+(-1.5-2*h)*x+(-.5+h)*m+1,E=(-1-d)*g+(1.5+d)*x+.5*m,T=d*g-d*x;for(let A=0;A!==c;++A)r[A]=p*a[u+A]+y*a[l+A]+E*a[o+A]+T*a[f+A];return r}},vl=class extends Is{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,o=e*c,l=o-c,u=(i-t)/(s-t),f=1-u;for(let h=0;h!==c;++h)r[h]=a[l+h]*f+a[o+h]*u;return r}},yl=class extends Is{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},bl=class extends Is{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,o=e*c,l=o-c,u=this.inTangents,f=this.outTangents;if(!u||!f){let m=(i-t)/(s-t),x=1-m;for(let g=0;g!==c;++g)r[g]=a[l+g]*x+a[o+g]*m;return r}let h=c*2,d=e-1;for(let m=0;m!==c;++m){let x=a[l+m],g=a[o+m],p=d*h+m*2,y=f[p],E=f[p+1],T=e*h+m*2,A=u[T],S=u[T+1],_=Nx(i,t,y,A,s);r[m]=B0(_,x,E,S,g)}return r}};function B0(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Dx(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Nx(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let c=B0(r,e,t,i,s)-n;if(Math.abs(c)<1e-10)break;let o=Dx(r,e,t,i,s);if(Math.abs(o)<1e-10)break;r=Math.max(0,Math.min(1,r-c/o))}return r}var Jn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=na(t,this.TimeBufferType),this.values=na(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:na(e.times,Array),values:na(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),$c(e.settings)&&(i.settings={inTangents:na(e.settings.inTangents,Array),outTangents:na(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new yl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new vl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new xl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new bl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case eo:t=this.InterpolantFactoryMethodDiscrete;break;case cl:t=this.InterpolantFactoryMethodLinear;break;case Jc:t=this.InterpolantFactoryMethodSmooth;break;case tf:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ze("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return eo;case this.InterpolantFactoryMethodLinear:return cl;case this.InterpolantFactoryMethodSmooth:return Jc;case this.InterpolantFactoryMethodBezier:return tf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;$c(this.settings)&&(Xm(this.settings.inTangents,e),Xm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;$c(this.settings)&&($m(this.settings.inTangents,e),$m(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let c=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*c,a*c)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(We("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(We("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let c=0;c!==r;c++){let o=i[c];if(typeof o=="number"&&isNaN(o)){We("KeyframeTrack: Time is not a valid number.",this,c,o),e=!1;break}if(a!==null&&a>o){We("KeyframeTrack: Out of order keys.",this,c,o,a),e=!1;break}a=o}if(s!==void 0&&cx(s))for(let c=0,o=s.length;c!==o;++c){let l=s[c];if(isNaN(l)){We("KeyframeTrack: Value is not a valid number.",this,c,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Jc,r=e.length-1,a=1;for(let c=1;c<r;++c){let o=!1,l=e[c],u=e[c+1];if(l!==u&&(c!==1||l!==e[0]))if(s)o=!0;else{let f=c*i,h=f-i,d=f+i;for(let m=0;m!==i;++m){let x=t[f+m];if(x!==t[h+m]||x!==t[d+m]){o=!0;break}}}if(o){if(c!==a){e[a]=e[c];let f=c*i,h=a*i;for(let d=0;d!==i;++d)t[h+d]=t[f+d]}++a}}if(r>0){e[a]=e[r];for(let c=r*i,o=a*i,l=0;l!==i;++l)t[o+l]=t[c+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,$c(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Xm(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function $m(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Jn.prototype.ValueTypeName="";Jn.prototype.TimeBufferType=Float32Array;Jn.prototype.ValueBufferType=Float32Array;Jn.prototype.DefaultInterpolation=cl;var Ls=class extends Jn{constructor(e,t,i){super(e,t,i)}};Ls.prototype.ValueTypeName="bool";Ls.prototype.ValueBufferType=Array;Ls.prototype.DefaultInterpolation=eo;Ls.prototype.InterpolantFactoryMethodLinear=void 0;Ls.prototype.InterpolantFactoryMethodSmooth=void 0;var Ml=class extends Jn{constructor(e,t,i,s){super(e,t,i,s)}};Ml.prototype.ValueTypeName="color";var Sl=class extends Jn{constructor(e,t,i,s){super(e,t,i,s)}};Sl.prototype.ValueTypeName="number";var Tl=class extends Is{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,o=(i-t)/(s-t),l=e*c;for(let u=l+c;l!==u;l+=4)li.slerpFlat(r,0,a,l-c,a,l,o);return r}},bo=class extends Jn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Tl(this.times,this.values,this.getValueSize(),e)}};bo.prototype.ValueTypeName="quaternion";bo.prototype.InterpolantFactoryMethodSmooth=void 0;var Ds=class extends Jn{constructor(e,t,i){super(e,t,i)}};Ds.prototype.ValueTypeName="string";Ds.prototype.ValueBufferType=Array;Ds.prototype.DefaultInterpolation=eo;Ds.prototype.InterpolantFactoryMethodLinear=void 0;Ds.prototype.InterpolantFactoryMethodSmooth=void 0;var El=class extends Jn{constructor(e,t,i,s){super(e,t,i,s)}};El.prototype.ValueTypeName="vector";var Al=class{constructor(e,t,i){let s=this,r=!1,a=0,c=0,o,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){c++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,c),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,c),a===c&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),o?o(u):u},this.setURLModifier=function(u){return o=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=l.length;f<h;f+=2){let d=l[f],m=l[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},z0=new Al,wl=class{constructor(e){this.manager=e!==void 0?e:z0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};wl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Mo=class extends Xt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new $e(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ai=class extends Mo{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ef=new ht,Ym=new F,jm=new F,Cl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ze(512,512),this.mapType=kn,this.map=null,this.mapPass=null,this.matrix=new ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Rs,this._frameExtents=new ze(1,1),this._viewportCount=1,this._viewports=[new Et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ym.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ym),jm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(jm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){ef.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(ef,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,c=s?s.w/r.y:1,o=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===oa||e.reversedDepth?t.set(.5*a,0,0,.5*a+o,0,.5*c,0,.5*c+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+o,0,.5*c,0,.5*c+l,0,0,.5,.5,0,0,0,1),t.multiply(ef)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Yc=new F,jc=new li,Bi=new F,So=class extends Xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Yc,jc,Bi),Bi.x===1&&Bi.y===1&&Bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yc,jc,Bi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Yc,jc,Bi),Bi.x===1&&Bi.y===1&&Bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yc,jc,Bi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ws=new F,Zm=new ze,Jm=new ze,Zt=class extends So{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ll*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ph*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ll*2*Math.atan(Math.tan(Ph*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ws.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ws.x,ws.y).multiplyScalar(-e/ws.z),ws.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ws.x,ws.y).multiplyScalar(-e/ws.z)}getViewSize(e,t){return this.getViewBounds(e,Zm,Jm),t.subVectors(Jm,Zm)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ph*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/o,t-=a.offsetY*i/l,s*=a.width/o,i*=a.height/l}let c=this.filmOffset;c!==0&&(r+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var To=class extends So{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,c=s+t,o=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,c-=u*this.view.offsetY,o=c-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,c,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},af=class extends Cl{constructor(){super(new To(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},wi=class extends Mo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.target=new Xt,this.shadow=new af}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ia=-90,sa=1,va=class extends Xt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Zt(ia,sa,e,t);s.layers=this.layers,this.add(s);let r=new Zt(ia,sa,e,t);r.layers=this.layers,this.add(r);let a=new Zt(ia,sa,e,t);a.layers=this.layers,this.add(a);let c=new Zt(ia,sa,e,t);c.layers=this.layers,this.add(c);let o=new Zt(ia,sa,e,t);o.layers=this.layers,this.add(o);let l=new Zt(ia,sa,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,c,o]=t;for(let l of t)this.remove(l);if(e===ci)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===oa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,c,o,l,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Rl=class extends Zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Of="\\[\\]\\.:\\/",Ux=new RegExp("["+Of+"]","g"),Ff="[^"+Of+"]",Ox="[^"+Of.replace("\\.","")+"]",Fx=/((?:WC+[\/:])*)/.source.replace("WC",Ff),Bx=/(WCOD+)?/.source.replace("WCOD",Ox),zx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ff),kx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ff),Gx=new RegExp("^"+Fx+Bx+zx+kx+"$"),Vx=["material","materials","bones","map"],Zc=["__proto__","constructor","prototype"],of=class{constructor(e,t,i){let s=i||Ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ct=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ux,"")}static parseTrackName(e){let t=Gx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Vx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let c=r[a];if(c.name===t||c.uuid===t)return c;let o=i(c.children);if(o)return o}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(Zc.includes(i)||Zc.includes(t.objectIndex)||Zc.includes(s)||Zc.includes(r)){We("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){We("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){We("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){We("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){We("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){We("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;We("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let c=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?c=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){We("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ct.Composite=of;Ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ct.prototype.GetterByBindingType=[Ct.prototype._getValue_direct,Ct.prototype._getValue_array,Ct.prototype._getValue_arrayElement,Ct.prototype._getValue_toArray];Ct.prototype.SetterByBindingTypeAndVersioning=[[Ct.prototype._setValue_direct,Ct.prototype._setValue_direct_setNeedsUpdate,Ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_array,Ct.prototype._setValue_array_setNeedsUpdate,Ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_arrayElement,Ct.prototype._setValue_arrayElement_setNeedsUpdate,Ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_fromArray,Ct.prototype._setValue_fromArray_setNeedsUpdate,Ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var L2=new Float32Array(1);var Hf=class Hf{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};Hf.prototype.isMatrix2=!0;var cf=Hf;function Bf(n,e,t,i){let s=Hx(i);switch(t){case Cf:return n*e;case Sa:return n*e/s.components*s.byteLength;case Ol:return n*e/s.components*s.byteLength;case Os:return n*e*2/s.components*s.byteLength;case Fl:return n*e*2/s.components*s.byteLength;case Rf:return n*e*3/s.components*s.byteLength;case Pi:return n*e*4/s.components*s.byteLength;case Bl:return n*e*4/s.components*s.byteLength;case wo:case Co:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ro:case Po:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case kl:case Vl:return Math.max(n,16)*Math.max(e,8)/4;case zl:case Gl:return Math.max(n,8)*Math.max(e,8)/2;case Hl:case Wl:case Xl:case $l:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ql:case Io:case Yl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case jl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Zl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Jl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Kl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ql:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case eu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case tu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case nu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case iu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case su:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case ru:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case au:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case ou:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case cu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case lu:case uu:case hu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case fu:case du:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Lo:case pu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Hx(n){switch(n){case kn:case Tf:return{byteLength:1,components:1};case Ma:case Ef:case Ri:return{byteLength:2,components:1};case Nl:case Ul:return{byteLength:2,components:4};case Ci:case Dl:case On:return{byteLength:4,components:1};case Af:case wf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function og(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function jx(n){let e=new WeakMap;function t(o,l){let u=o.array,f=o.usage,h=u.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,u,f),o.onUploadCallback();let m;if(u instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)m=n.HALF_FLOAT;else if(u instanceof Uint16Array)m=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=n.SHORT;else if(u instanceof Uint32Array)m=n.UNSIGNED_INT;else if(u instanceof Int32Array)m=n.INT;else if(u instanceof Int8Array)m=n.BYTE;else if(u instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,u){let f=l.array,h=l.updateRanges;if(n.bindBuffer(u,o),h.length===0)n.bufferSubData(u,0,f);else{h.sort(s);let d=0;for(let m=1;m<h.length;m++){let x=h[d],g=h[m];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++d,h[d]=g)}h.length=d+1;for(let m=0,x=h.length;m<x;m++){let g=h[m];n.bufferSubData(u,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o,l){return o.start-l.start}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function c(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let u=e.get(o);if(u===void 0)e.set(o,t(o,l));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,o,l),u.version=o.version}}return{get:r,remove:a,update:c}}var Zx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jx=`#ifdef USE_ALPHAHASH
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
#endif`,Kx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ev=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,nv=`#ifdef USE_AOMAP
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
#endif`,iv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sv=`#ifdef USE_BATCHING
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
#endif`,rv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,av=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ov=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lv=`#ifdef USE_IRIDESCENCE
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
#endif`,uv=`#ifdef USE_BUMPMAP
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
#endif`,hv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,gv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,_v=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,xv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,vv=`#define PI 3.141592653589793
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
} // validated`,yv=`vec3 transformedNormal = objectNormal;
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
#endif`,bv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Mv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Tv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ev="gl_FragColor = linearToOutputTexel( gl_FragColor );",Av=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wv=`#ifdef USE_ENVMAP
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
#endif`,Cv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Rv=`#ifdef USE_ENVMAP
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
#endif`,Pv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Iv=`#ifdef USE_ENVMAP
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
#endif`,Lv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Nv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Uv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ov=`#ifdef USE_GRADIENTMAP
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
}`,Fv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,kv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Gv=`#ifdef USE_ANISOTROPY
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
#endif`,Vv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xv=`PhysicalMaterial material;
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
#endif`,$v=`uniform sampler2D dfgLUT;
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
}`,Yv=`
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
#endif`,jv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Zv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Kv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ey=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ty=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ny=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,iy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ry=`#if defined( USE_POINTS_UV )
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
#endif`,ay=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,oy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ly=`#if defined( USE_MORPHCOLORS )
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
#endif`,uy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hy=`#ifdef USE_MORPHTARGETS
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
#endif`,fy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,py=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,my=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_y=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,xy=`#ifdef USE_NORMALMAP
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
#endif`,vy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,by=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,My=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ty=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ey=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ay=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ry=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Py=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Iy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ly=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ny=`float getShadowMask() {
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
}`,Uy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Oy=`#ifdef USE_SKINNING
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
#endif`,Fy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,By=`#ifdef USE_SKINNING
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
#endif`,zy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ky=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hy=`#ifdef USE_TRANSMISSION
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
#endif`,Wy=`#ifdef USE_TRANSMISSION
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
#endif`,qy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$y=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,jy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zy=`uniform sampler2D t2D;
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
}`,Jy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ky=`uniform float backgroundBlurriness;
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
}`,Qy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,e1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t1=`#include <common>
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
}`,n1=`#if DEPTH_PACKING == 3200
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
}`,i1=`#define DISTANCE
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
}`,s1=`#define DISTANCE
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
}`,r1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,a1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o1=`uniform float scale;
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
}`,c1=`uniform vec3 diffuse;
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
}`,l1=`#include <common>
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
}`,u1=`uniform vec3 diffuse;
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
}`,h1=`#define LAMBERT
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
}`,f1=`#define LAMBERT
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
}`,d1=`#define MATCAP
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
}`,p1=`#define MATCAP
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
}`,m1=`#define NORMAL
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
}`,g1=`#define NORMAL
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
}`,_1=`#define PHONG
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
}`,x1=`#define PHONG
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
}`,v1=`#define STANDARD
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
}`,y1=`#define STANDARD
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
}`,b1=`#define TOON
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
}`,M1=`#define TOON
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
}`,S1=`uniform float size;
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
}`,T1=`uniform vec3 diffuse;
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
}`,E1=`#include <common>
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
}`,A1=`uniform vec3 color;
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
}`,w1=`uniform float rotation;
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
}`,C1=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:Zx,alphahash_pars_fragment:Jx,alphamap_fragment:Kx,alphamap_pars_fragment:Qx,alphatest_fragment:ev,alphatest_pars_fragment:tv,aomap_fragment:nv,aomap_pars_fragment:iv,batching_pars_vertex:sv,batching_vertex:rv,begin_vertex:av,beginnormal_vertex:ov,bsdfs:cv,iridescence_fragment:lv,bumpmap_pars_fragment:uv,clipping_planes_fragment:hv,clipping_planes_pars_fragment:fv,clipping_planes_pars_vertex:dv,clipping_planes_vertex:pv,color_fragment:mv,color_pars_fragment:gv,color_pars_vertex:_v,color_vertex:xv,common:vv,defaultnormal_vertex:yv,displacementmap_pars_vertex:bv,displacementmap_vertex:Mv,emissivemap_fragment:Sv,emissivemap_pars_fragment:Tv,colorspace_fragment:Ev,colorspace_pars_fragment:Av,envmap_fragment:wv,envmap_common_pars_fragment:Cv,envmap_pars_fragment:Rv,envmap_pars_vertex:Pv,envmap_physical_pars_fragment:Gv,envmap_vertex:Iv,fog_vertex:Lv,fog_pars_vertex:Dv,fog_fragment:Nv,fog_pars_fragment:Uv,gradientmap_pars_fragment:Ov,lightmap_pars_fragment:Fv,lights_lambert_fragment:Bv,lights_lambert_pars_fragment:zv,lights_pars_begin:kv,lights_toon_fragment:Vv,lights_toon_pars_fragment:Hv,lights_phong_fragment:Wv,lights_phong_pars_fragment:qv,lights_physical_fragment:Xv,lights_physical_pars_fragment:$v,lights_fragment_begin:Yv,lights_fragment_maps:jv,lights_fragment_end:Zv,lightprobes_pars_fragment:Jv,logdepthbuf_fragment:Kv,logdepthbuf_pars_fragment:Qv,logdepthbuf_pars_vertex:ey,logdepthbuf_vertex:ty,map_fragment:ny,map_pars_fragment:iy,map_particle_fragment:sy,map_particle_pars_fragment:ry,metalnessmap_fragment:ay,metalnessmap_pars_fragment:oy,morphinstance_vertex:cy,morphcolor_vertex:ly,morphnormal_vertex:uy,morphtarget_pars_vertex:hy,morphtarget_vertex:fy,normal_fragment_begin:dy,normal_fragment_maps:py,normal_pars_fragment:my,normal_pars_vertex:gy,normal_vertex:_y,normalmap_pars_fragment:xy,clearcoat_normal_fragment_begin:vy,clearcoat_normal_fragment_maps:yy,clearcoat_pars_fragment:by,iridescence_pars_fragment:My,opaque_fragment:Sy,packing:Ty,premultiplied_alpha_fragment:Ey,project_vertex:Ay,dithering_fragment:wy,dithering_pars_fragment:Cy,roughnessmap_fragment:Ry,roughnessmap_pars_fragment:Py,shadowmap_pars_fragment:Iy,shadowmap_pars_vertex:Ly,shadowmap_vertex:Dy,shadowmask_pars_fragment:Ny,skinbase_vertex:Uy,skinning_pars_vertex:Oy,skinning_vertex:Fy,skinnormal_vertex:By,specularmap_fragment:zy,specularmap_pars_fragment:ky,tonemapping_fragment:Gy,tonemapping_pars_fragment:Vy,transmission_fragment:Hy,transmission_pars_fragment:Wy,uv_pars_fragment:qy,uv_pars_vertex:Xy,uv_vertex:$y,worldpos_vertex:Yy,background_vert:jy,background_frag:Zy,backgroundCube_vert:Jy,backgroundCube_frag:Ky,cube_vert:Qy,cube_frag:e1,depth_vert:t1,depth_frag:n1,distance_vert:i1,distance_frag:s1,equirect_vert:r1,equirect_frag:a1,linedashed_vert:o1,linedashed_frag:c1,meshbasic_vert:l1,meshbasic_frag:u1,meshlambert_vert:h1,meshlambert_frag:f1,meshmatcap_vert:d1,meshmatcap_frag:p1,meshnormal_vert:m1,meshnormal_frag:g1,meshphong_vert:_1,meshphong_frag:x1,meshphysical_vert:v1,meshphysical_frag:y1,meshtoon_vert:b1,meshtoon_frag:M1,points_vert:S1,points_frag:T1,shadow_vert:E1,shadow_frag:A1,sprite_vert:w1,sprite_frag:C1},Oo=class extends Yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new uo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ps(5,5,5),r=new Zn({name:"CubemapFromEquirect",uniforms:dr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:rn,blending:cr});r.uniforms.tEquirect.value=t;let a=new nt(s,r),c=t.minFilter;return t.minFilter===ur&&(t.minFilter=Nn),new va(1,10,this).update(e,a),t.minFilter=c,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},yu=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new va(1,10,null),this._boxMesh=new nt(new Ps(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===fs||e.mapping===Us?(this._cubemapMaterial===null&&(this._cubemapMaterial=G0(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=k0(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=G0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=k0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function bu(n,e,t){return new Oo(n,{minFilter:ur,generateMipmaps:e,type:Ri,colorSpace:to,depthBuffer:t})}function Ea(n,e,t){return new Zn({name:n,uniforms:e,vertexShader:et.cube_vert,fragmentShader:t,side:rn,blending:cr,depthTest:!1,depthWrite:!1})}function k0(n){return Ea(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function G0(n){return Ea(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var R1=256,V0=256,P1=512,Xf=class{constructor(e){this._cubeMapGenerator=new yu(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(mu(6/r),16),R1),c=Math.min(2*a,V0),o=2/c,l=2/a,u=Math.max(Math.sqrt(Math.max(r*r-l*l/3-o*o/6,0)),.25*l);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=bu(a,!1,!1),i.texture.minFilter=Nn);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=I1());let h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/c),h.sourceSize.value=c,h.radius.value=a>16?Math.ceil(4*u/o):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===fs||e.mapping===Us?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(mu(s),V0),P1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=bu(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function I1(){return Ea("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var be={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},ji={basic:{uniforms:Tn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:Tn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new $e(0)},envMapIntensity:{value:1}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:Tn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:Tn([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:Tn([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new $e(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:Tn([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:Tn([be.points,be.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:Tn([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:Tn([be.common,be.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:Tn([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:Tn([be.sprite,be.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distance:{uniforms:Tn([be.common,be.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distance_vert,fragmentShader:et.distance_frag},shadow:{uniforms:Tn([be.lights,be.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};ji.physical={uniforms:Tn([ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var xu={r:0,b:0,g:0},L1=new ht,cg=new Je;cg.set(-1,0,0,0,1,0,0,0,1);function D1(n,e,t,i,s,r){let a=new $e(0),c=s===!0?0:1,o,l,u=null,f=0,h=null,d=new WeakMap,m=null;function x(A){let S=A.isScene===!0?A.background:null;if(S&&S.isTexture){let _=S.mapping;(_===fs||_===Us||_===Eo||_===Ao)&&A.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=g(A):S=e.get(S)}return S}function g(A){let S=A.background,_=d.get(A);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},d.set(A,_));let M=A.backgroundBlurriness;if(_.texture!==S||_.version!==S.pmremVersion||_.blurriness!==M){let I=S.image;if(!(I&&(S.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;m===null&&(m=new Xf(n)),_.renderTarget=m.fromTexture(S,M,_.renderTarget),_.texture!==S&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),S.addEventListener("dispose",_.onTextureDispose),_.texture=S),_.version=S.pmremVersion,_.blurriness=M}return _.renderTarget.texture}function p(A){let S=!1,_=x(A);_===null?E(a,c):_&&_.isColor&&(E(_,1),S=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(A,S){let _=x(S);_&&_.isCubeTexture?(l===void 0&&(l=new nt(new Ps(1,1,1),new Zn({name:"BackgroundCubeMaterial",uniforms:dr(ji.backgroundCube.uniforms),vertexShader:ji.backgroundCube.vertexShader,fragmentShader:ji.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(M,I,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=_,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(L1.makeRotationFromEuler(S.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(cg),l.material.toneMapped=lt.getTransfer(_.colorSpace)!==_t,(u!==_||f!==_.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=_,f=_.version,h=n.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(o===void 0&&(o=new nt(new qi(2,2),new Zn({name:"BackgroundMaterial",uniforms:dr(ji.background.uniforms),vertexShader:ji.background.vertexShader,fragmentShader:ji.background.fragmentShader,side:Ns,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(o)),o.material.uniforms.t2D.value=_,o.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,o.material.toneMapped=lt.getTransfer(_.colorSpace)!==_t,_.matrixAutoUpdate===!0&&_.updateMatrix(),o.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||h!==n.toneMapping)&&(o.material.needsUpdate=!0,u=_,f=_.version,h=n.toneMapping),o.layers.enableAll(),A.unshift(o,o.geometry,o.material,0,0,null))}function E(A,S){A.getRGB(xu,Uf(n)),t.buffers.color.setClear(xu.r,xu.g,xu.b,S,r)}function T(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(A,S=1){a.set(A),c=S,E(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(A){c=A,E(a,c)},render:p,addToRenderList:y,dispose:T}}function N1(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,a=!1;function c(z,H,N,W,U){let k=!1,L=f(z,W,N,H);r!==L&&(r=L,l(r.object)),k=d(z,W,N,U),k&&m(z,W,N,U),U!==null&&e.update(U,n.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,T(z,H,N,W),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function o(){return n.createVertexArray()}function l(z){return n.bindVertexArray(z)}function u(z){return n.deleteVertexArray(z)}function f(z,H,N,W){let U=W.wireframe===!0,k=i[H.id];k===void 0&&(k={},i[H.id]=k);let L=z.isInstancedMesh===!0?z.id:0,Y=k[L];Y===void 0&&(Y={},k[L]=Y);let V=Y[N.id];V===void 0&&(V={},Y[N.id]=V);let j=V[U];return j===void 0&&(j=h(o()),V[U]=j),j}function h(z){let H=[],N=[],W=[];for(let U=0;U<t;U++)H[U]=0,N[U]=0,W[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:N,attributeDivisors:W,object:z,attributes:{},index:null}}function d(z,H,N,W){let U=r.attributes,k=H.attributes,L=0,Y=N.getAttributes();for(let V in Y)if(Y[V].location>=0){let re=U[V],se=k[V];if(se===void 0&&(V==="instanceMatrix"&&z.instanceMatrix&&(se=z.instanceMatrix),V==="instanceColor"&&z.instanceColor&&(se=z.instanceColor)),re===void 0||re.attribute!==se||se&&re.data!==se.data)return!0;L++}return r.attributesNum!==L||r.index!==W}function m(z,H,N,W){let U={},k=H.attributes,L=0,Y=N.getAttributes();for(let V in Y)if(Y[V].location>=0){let re=k[V];re===void 0&&(V==="instanceMatrix"&&z.instanceMatrix&&(re=z.instanceMatrix),V==="instanceColor"&&z.instanceColor&&(re=z.instanceColor));let se={};se.attribute=re,re&&re.data&&(se.data=re.data),U[V]=se,L++}r.attributes=U,r.attributesNum=L,r.index=W}function x(){let z=r.newAttributes;for(let H=0,N=z.length;H<N;H++)z[H]=0}function g(z){p(z,0)}function p(z,H){let N=r.newAttributes,W=r.enabledAttributes,U=r.attributeDivisors;N[z]=1,W[z]===0&&(n.enableVertexAttribArray(z),W[z]=1),U[z]!==H&&(n.vertexAttribDivisor(z,H),U[z]=H)}function y(){let z=r.newAttributes,H=r.enabledAttributes;for(let N=0,W=H.length;N<W;N++)H[N]!==z[N]&&(n.disableVertexAttribArray(N),H[N]=0)}function E(z,H,N,W,U,k,L){L===!0?n.vertexAttribIPointer(z,H,N,U,k):n.vertexAttribPointer(z,H,N,W,U,k)}function T(z,H,N,W){x();let U=W.attributes,k=N.getAttributes(),L=H.defaultAttributeValues;for(let Y in k){let V=k[Y];if(V.location>=0){let j=U[Y];if(j===void 0&&(Y==="instanceMatrix"&&z.instanceMatrix&&(j=z.instanceMatrix),Y==="instanceColor"&&z.instanceColor&&(j=z.instanceColor)),j!==void 0){let re=j.normalized,se=j.itemSize,Ee=e.get(j);if(Ee===void 0)continue;let J=Ee.buffer,le=Ee.type,q=Ee.bytesPerElement,fe=le===n.INT||le===n.UNSIGNED_INT||j.gpuType===Dl;if(j.isInterleavedBufferAttribute){let he=j.data,Oe=he.isInterleavedBuffer===!0?he.stride:he.itemSize,Gt=j.offset;if(he.isInstancedInterleavedBuffer||he.isInstancedBufferAttribute){for(let Ve=0;Ve<V.locationSize;Ve++)p(V.location+Ve,he.meshPerAttribute);z.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Ve=0;Ve<V.locationSize;Ve++)g(V.location+Ve);n.bindBuffer(n.ARRAY_BUFFER,J);for(let Ve=0;Ve<V.locationSize;Ve++)E(V.location+Ve,se/V.locationSize,le,re,Oe*q,(Gt+se/V.locationSize*Ve)*q,fe)}else{if(j.isInstancedBufferAttribute){for(let he=0;he<V.locationSize;he++)p(V.location+he,j.meshPerAttribute);z.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let he=0;he<V.locationSize;he++)g(V.location+he);n.bindBuffer(n.ARRAY_BUFFER,J);for(let he=0;he<V.locationSize;he++)E(V.location+he,se/V.locationSize,le,re,se*q,se/V.locationSize*he*q,fe)}}else if(L!==void 0){let re=L[Y];if(re!==void 0)switch(re.length){case 2:n.vertexAttrib2fv(V.location,re);break;case 3:n.vertexAttrib3fv(V.location,re);break;case 4:n.vertexAttrib4fv(V.location,re);break;default:n.vertexAttrib1fv(V.location,re)}}}}y()}function A(){I();for(let z in i){let H=i[z];for(let N in H){let W=H[N];for(let U in W){let k=W[U];for(let L in k)u(k[L].object),delete k[L];delete W[U]}}delete i[z]}}function S(z){if(i[z.id]===void 0)return;let H=i[z.id];for(let N in H){let W=H[N];for(let U in W){let k=W[U];for(let L in k)u(k[L].object),delete k[L];delete W[U]}}delete i[z.id]}function _(z){for(let H in i){let N=i[H];for(let W in N){let U=N[W];if(U[z.id]===void 0)continue;let k=U[z.id];for(let L in k)u(k[L].object),delete k[L];delete U[z.id]}}}function M(z){for(let H in i){let N=i[H],W=z.isInstancedMesh===!0?z.id:0,U=N[W];if(U!==void 0){for(let k in U){let L=U[k];for(let Y in L)u(L[Y].object),delete L[Y];delete U[k]}delete N[W],Object.keys(N).length===0&&delete i[H]}}}function I(){C(),a=!0,r!==s&&(r=s,l(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:c,reset:I,resetDefaultState:C,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfObject:M,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function U1(n,e,t){let i;function s(o){i=o}function r(o,l){n.drawArrays(i,o,l),t.update(l,i,1)}function a(o,l,u){u!==0&&(n.drawArraysInstanced(i,o,l,u),t.update(l,i,u))}function c(o,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,o,0,l,0,u);let h=0;for(let d=0;d<u;d++)h+=l[d];t.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=c}function O1(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Pi&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(_){let M=_===Ri&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==kn&&_!==On&&!M&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function o(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=o(l);u!==l&&(Ze("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),T=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:c,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:E,maxFragmentUniforms:T,maxSamples:A,samples:S}}function F1(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Si,c=new Je,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||i!==0||s;return s=h,i=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){let m=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,p=n.get(f);if(!s||m===null||m.length===0||r&&!g)r?u(null):l();else{let y=r?0:i,E=y*4,T=p.clippingState||null;o.value=T,T=u(m,h,E,d);for(let A=0;A!==E;++A)T[A]=t[A];p.clippingState=T,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){o.value!==t&&(o.value=t,o.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,h,d,m){let x=f!==null?f.length:0,g=null;if(x!==0){if(g=o.value,m!==!0||g===null){let p=d+x*4,y=h.matrixWorldInverse;c.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let E=0,T=d;E!==x;++E,T+=4)a.copy(f[E]).applyMatrix4(y,c),a.normal.toArray(g,T),g[T+3]=a.constant}o.value=g,o.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}var H0=256,B1=3,z1=20,lg=256,ug=16,k1=3,G1=new F,V1=new $e,Mu=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new yu(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:c=G1}=r,o=this._renderer;this._setSize(a);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=o.autoClear,h=o.autoClearColor,d=o.autoClearDepth,m=o.autoClearStencil,x=e.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,x===null&&(e.background=o.getClearColor(V1));let g=new va(i,s,u);return g.position.copy(c),g.update(o,e),o.autoClear=f,o.autoClearColor=h,o.autoClearDepth=d,o.autoClearStencil=m,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(H0,mu(e))}_fromTexture(e,t){e.mapping===fs||e.mapping===Us?this._setSize(e.image.length===0?H0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=bu(e,!1,!1),i=Math.log2(e)-B1;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=bu(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=H1(),this._integrationMaterial=W1());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/ug);for(let a=0;a<=i;a++){let c=n.lodToRoughness(a,i);if(a>i-k1)r.roughness.value=c,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let o=c>0?Math.log2(t)+.5*Math.log2(6/(lg*Math.pow(c,4)))+.5:0;s.roughness.value=c,s.lodBias.value=o,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=q1());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function H1(){return Ea("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${lg}u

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
	`)}function W1(){return Ea("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ug}},`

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
	`)}function q1(){return Ea("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${z1}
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
	`)}function X1(n){let e=new WeakMap,t=new WeakMap,i=null;function s(h,d=!1){return h==null?null:d?a(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===Eo||d===Ao)if(e.has(h)){let m=e.get(h).texture;return c(m,h.mapping)}else{let m=h.image;if(m&&m.height>0){let x=new Oo(m.height);return x.fromEquirectangularTexture(n,h),e.set(h,x),h.addEventListener("dispose",l),c(x.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,m=d===Eo||d===Ao,x=d===fs||d===Us;if(m||x){let g=t.get(h),p=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return i===null&&(i=new Mu(n)),g=m?i.fromEquirectangular(h,g):i.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),g.texture;if(g!==void 0)return g.texture;{let y=h.image;return m&&y&&y.height>0||x&&y&&o(y)?(i===null&&(i=new Mu(n)),g=m?i.fromEquirectangular(h):i.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),h.addEventListener("dispose",u),g.texture):null}}}return h}function c(h,d){return d===Eo?h.mapping=fs:d===Ao&&(h.mapping=Us),h}function o(h){let d=0,m=6;for(let x=0;x<m;x++)h[x]!==void 0&&d++;return d===m}function l(h){let d=h.target;d.removeEventListener("dispose",l);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function $1(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&ki("WebGLRenderer: "+i+" extension not supported."),s}}}function Y1(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function c(m){o(m.target)}function o(m){m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",c),delete s[m.id],a.unregister(m);let x=r.get(m);x&&(e.remove(x),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function l(m,x){return s[x.id]!==void 0||(x.addEventListener("dispose",c),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function u(m){let x=m.attributes;for(let g in x)e.update(x[g],n.ARRAY_BUFFER)}function f(m){let x=m.index,g=m.attributes.position,p=0;if(g===void 0)return;let y=x!==null?x.count:g.count-1,E=g.count>=65535?da:fa,T=new E(Math.ceil(y/3)*6,1),A=T.array;if(x!==null){let _=x.array;p=x.version;for(let M=0,I=0;M<y;M+=3){let C=_[M+0],z=_[M+1],H=_[M+2];A[I++]=C,A[I++]=z,A[I++]=z,A[I++]=H,A[I++]=H,A[I++]=C}}else{p=g.version;for(let _=0,M=0;_<y;_+=3){let I=_+0,C=_+1,z=_+2;A[M++]=I,A[M++]=C,A[M++]=C,A[M++]=z,A[M++]=z,A[M++]=I}}T.version=p;let S=r.get(m);S&&e.remove(S),r.set(m,T)}function h(m){let x=r.get(m);if(x){let g=m.index;g!==null&&x.version<g.version&&f(m)}else f(m);return r.get(m)}function d(){for(let m in s){let x=s[m].deref();x!==void 0&&o(x)}}return{get:l,update:u,getWireframeAttribute:h,dispose:d}}function j1(n,e,t){let i;function s(f){i=f}let r,a;function c(f){r=f.type,a=f.bytesPerElement}function o(f,h){n.drawElements(i,h,r,f*a),t.update(h,i,1)}function l(f,h,d){d!==0&&(n.drawElementsInstanced(i,h,r,f*a,d),t.update(h,i,d))}function u(f,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,f,0,d);let x=0;for(let g=0;g<d;g++)x+=h[g];t.update(x,i,1)}this.setMode=s,this.setIndex=c,this.render=o,this.renderInstances=l,this.renderMultiDraw=u}function Z1(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,c){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=c*(r/3);break;case n.LINES:t.lines+=c*(r/2);break;case n.LINE_STRIP:t.lines+=c*(r-1);break;case n.LINE_LOOP:t.lines+=c*r;break;case n.POINTS:t.points+=c*r;break;default:We("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function J1(n,e,t){let i=new WeakMap,s=new Et;function r(a,c,o){let l=a.morphTargetInfluences,u=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,f=u!==void 0?u.length:0,h=i.get(c);if(h===void 0||h.count!==f){let I=function(){_.dispose(),i.delete(c),c.removeEventListener("dispose",I)};h!==void 0&&h.texture.dispose();let d=c.morphAttributes.position!==void 0,m=c.morphAttributes.normal!==void 0,x=c.morphAttributes.color!==void 0,g=c.morphAttributes.position||[],p=c.morphAttributes.normal||[],y=c.morphAttributes.color||[],E=0;d===!0&&(E=1),m===!0&&(E=2),x===!0&&(E=3);let T=c.attributes.position.count*E,A=1;T>e.maxTextureSize&&(A=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);let S=new Float32Array(T*A*4*f),_=new ro(S,T,A,f);_.type=On,_.needsUpdate=!0;let M=E*4;for(let C=0;C<f;C++){let z=g[C],H=p[C],N=y[C],W=T*A*4*C;for(let U=0;U<z.count;U++){let k=U*M;d===!0&&(s.fromBufferAttribute(z,U),S[W+k+0]=s.x,S[W+k+1]=s.y,S[W+k+2]=s.z,S[W+k+3]=0),m===!0&&(s.fromBufferAttribute(H,U),S[W+k+4]=s.x,S[W+k+5]=s.y,S[W+k+6]=s.z,S[W+k+7]=0),x===!0&&(s.fromBufferAttribute(N,U),S[W+k+8]=s.x,S[W+k+9]=s.y,S[W+k+10]=s.z,S[W+k+11]=N.itemSize===4?s.w:1)}}h={count:f,texture:_,size:new ze(T,A)},i.set(c,h),c.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let m=c.morphTargetsRelative?1:1-d;o.getUniforms().setValue(n,"morphTargetBaseInfluence",m),o.getUniforms().setValue(n,"morphTargetInfluences",l)}o.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),o.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function K1(n,e,t,i,s){let r=new WeakMap;function a(l){let u=s.render.frame,f=l.geometry,h=e.get(l,f);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==u&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return h}function c(){r=new WeakMap}function o(l){let u=l.target;u.removeEventListener("dispose",o),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:c}}var Q1={[mf]:"LINEAR_TONE_MAPPING",[gf]:"REINHARD_TONE_MAPPING",[_f]:"CINEON_TONE_MAPPING",[xf]:"ACES_FILMIC_TONE_MAPPING",[yf]:"AGX_TONE_MAPPING",[bf]:"NEUTRAL_TONE_MAPPING",[vf]:"CUSTOM_TONE_MAPPING"};function eb(n,e,t,i,s,r){let a=new Yn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,o=null,l=null,u=new sn;u.setAttribute("position",new dt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new dt([0,2,0,0,2,0],2));let f=new ml({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new nt(u,f),d=new To(-1,1,1,-1,0,1),m=null,x=null,g=!1,p,y=null,E=[],T=!1,A=performance.now();this.setSize=function(S,_){a.setSize(S,_),c!==null&&c.setSize(S,_),o!==null&&o.setSize(S,_);for(let M=0;M<E.length;M++){let I=E[M];I.setSize&&I.setSize(S,_)}},this.setEffects=function(S){E=S,T=E.length>0&&E[0].isRenderPass===!0;let _=a.width,M=a.height;E.length>0&&c===null&&(c=new Yn(_,M,{type:Ri,depthBuffer:!1,stencilBuffer:!1}),o=new Yn(_,M,{type:Ri,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&E.some(C=>C.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&l===null&&(l=new ls(_,M),r===!0&&(l.format=$i,l.type=hr)),a.dispose(),a.depthTexture=I?l:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let C=0;C<E.length;C++){let z=E[C];z.setSize&&z.setSize(_,M),I&&z.needsDepthTexture===!0&&z.setDepthTexture&&z.setDepthTexture(l)}},this.begin=function(S,_){if(g||S.toneMapping===Xi&&E.length===0)return!1;if(y=_,_!==null){let M=_.width,I=_.height;(a.width!==M||a.height!==I)&&this.setSize(M,I)}return T===!1&&S.setRenderTarget(a),p=S.toneMapping,S.toneMapping=Xi,!0},this.hasRenderPass=function(){return T},this.end=function(S){S.toneMapping=p,g=!0;let _=performance.now(),M=(_-A)/1e3;A=_;let I=a,C=c;for(let z=0;z<E.length;z++){let H=E[z];H.enabled!==!1&&(H.render(S,C,I,M),H.needsSwap!==!1&&(I=C,C=C===c?o:c))}if(m!==S.outputColorSpace||x!==S.toneMapping){m=S.outputColorSpace,x=S.toneMapping,f.defines={},lt.getTransfer(m)===_t&&(f.defines.SRGB_TRANSFER="");let z=Q1[x];z&&(f.defines[z]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=I.texture,S.setRenderTarget(y),S.render(h,d),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),c!==null&&c.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),f.dispose()}}var hg=new Un,fg=new ls(1,1),dg=new fo(1),pg=new ro,mg=new fl,gg=new uo,W0=[],q0=[],X0=new Float32Array(16),$0=new Float32Array(9),Y0=new Float32Array(4);function Aa(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=W0[s];if(r===void 0&&(r=new Float32Array(s),W0[s]=r),e!==0){i.toArray(r,0);for(let a=1,c=0;a!==e;++a)c+=t,n[a].toArray(r,c)}return r}function an(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function on(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Su(n,e){let t=q0[e];t===void 0&&(t=new Int32Array(e),q0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function tb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function nb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;n.uniform2fv(this.addr,e),on(t,e)}}function ib(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(an(t,e))return;n.uniform3fv(this.addr,e),on(t,e)}}function sb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;n.uniform4fv(this.addr,e),on(t,e)}}function rb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(an(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),on(t,e)}else{if(an(t,i))return;Y0.set(i),n.uniformMatrix2fv(this.addr,!1,Y0),on(t,i)}}function ab(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(an(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),on(t,e)}else{if(an(t,i))return;$0.set(i),n.uniformMatrix3fv(this.addr,!1,$0),on(t,i)}}function ob(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(an(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),on(t,e)}else{if(an(t,i))return;X0.set(i),n.uniformMatrix4fv(this.addr,!1,X0),on(t,i)}}function cb(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function lb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;n.uniform2iv(this.addr,e),on(t,e)}}function ub(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;n.uniform3iv(this.addr,e),on(t,e)}}function hb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;n.uniform4iv(this.addr,e),on(t,e)}}function fb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function db(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;n.uniform2uiv(this.addr,e),on(t,e)}}function pb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;n.uniform3uiv(this.addr,e),on(t,e)}}function mb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;n.uniform4uiv(this.addr,e),on(t,e)}}function Tu(n){return n.version===0&&(n.compareFunction=Lf,n.needsUpdate=!0),n}function gb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Tu(fg):r=hg,t.setTexture2D(e||r,s)}function _b(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||mg,s)}function xb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Tu(dg):r=gg,t.setTextureCube(e||r,s)}function vb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||pg,s)}function yb(n){switch(n){case 5126:return tb;case 35664:return nb;case 35665:return ib;case 35666:return sb;case 35674:return rb;case 35675:return ab;case 35676:return ob;case 5124:case 35670:return cb;case 35667:case 35671:return lb;case 35668:case 35672:return ub;case 35669:case 35673:return hb;case 5125:return fb;case 36294:return db;case 36295:return pb;case 36296:return mb;case 35678:case 36198:case 36298:case 36306:case 35682:return gb;case 35679:case 36299:case 36307:return _b;case 35680:case 36300:case 36308:case 36293:return xb;case 36289:case 36303:case 36311:case 36292:return vb}}function bb(n,e){n.uniform1fv(this.addr,e)}function Mb(n,e){let t=Aa(e,this.size,2);n.uniform2fv(this.addr,t)}function Sb(n,e){let t=Aa(e,this.size,3);n.uniform3fv(this.addr,t)}function Tb(n,e){let t=Aa(e,this.size,4);n.uniform4fv(this.addr,t)}function Eb(n,e){let t=Aa(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Ab(n,e){let t=Aa(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function wb(n,e){let t=Aa(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Cb(n,e){n.uniform1iv(this.addr,e)}function Rb(n,e){n.uniform2iv(this.addr,e)}function Pb(n,e){n.uniform3iv(this.addr,e)}function Ib(n,e){n.uniform4iv(this.addr,e)}function Lb(n,e){n.uniform1uiv(this.addr,e)}function Db(n,e){n.uniform2uiv(this.addr,e)}function Nb(n,e){n.uniform3uiv(this.addr,e)}function Ub(n,e){n.uniform4uiv(this.addr,e)}function Ob(n,e,t){let i=this.cache,s=e.length,r=Su(t,s);an(i,r)||(n.uniform1iv(this.addr,r),on(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Tu(fg):a=hg;for(let c=0;c!==s;++c)t.setTexture2D(e[c]||a,r[c])}function Fb(n,e,t){let i=this.cache,s=e.length,r=Su(t,s);an(i,r)||(n.uniform1iv(this.addr,r),on(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||mg,r[a])}function Bb(n,e,t){let i=this.cache,s=e.length,r=Su(t,s);an(i,r)||(n.uniform1iv(this.addr,r),on(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Tu(dg):a=gg;for(let c=0;c!==s;++c)t.setTextureCube(e[c]||a,r[c])}function zb(n,e,t){let i=this.cache,s=e.length,r=Su(t,s);an(i,r)||(n.uniform1iv(this.addr,r),on(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||pg,r[a])}function kb(n){switch(n){case 5126:return bb;case 35664:return Mb;case 35665:return Sb;case 35666:return Tb;case 35674:return Eb;case 35675:return Ab;case 35676:return wb;case 5124:case 35670:return Cb;case 35667:case 35671:return Rb;case 35668:case 35672:return Pb;case 35669:case 35673:return Ib;case 5125:return Lb;case 36294:return Db;case 36295:return Nb;case 36296:return Ub;case 35678:case 36198:case 36298:case 36306:case 35682:return Ob;case 35679:case 36299:case 36307:return Fb;case 35680:case 36300:case 36308:case 36293:return Bb;case 36289:case 36303:case 36311:case 36292:return zb}}var $f=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=yb(t.type)}},Yf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=kb(t.type)}},jf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let c=s[r];c.setValue(e,t[c.id],i)}}},Wf=/(\w+)(\])?(\[|\.)?/g;function j0(n,e){n.seq.push(e),n.map[e.id]=e}function Gb(n,e,t){let i=n.name,s=i.length;for(Wf.lastIndex=0;;){let r=Wf.exec(i),a=Wf.lastIndex,c=r[1],o=r[2]==="]",l=r[3];if(o&&(c=c|0),l===void 0||l==="["&&a+2===s){j0(t,l===void 0?new $f(c,n,e):new Yf(c,n,e));break}else{let f=t.map[c];f===void 0&&(f=new jf(c),j0(t,f)),t=f}}}var Ta=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let c=e.getActiveUniform(t,a),o=e.getUniformLocation(t,c.name);Gb(c,o,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let c=t[r],o=i[c.id];o.needsUpdate!==!1&&c.setValue(e,o.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Z0(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Vb=37297,Hb=0;function Wb(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let c=a+1;i.push(`${c===e?">":" "} ${c}: ${t[a]}`)}return i.join(`
`)}var J0=new Je;function qb(n){lt._getMatrix(J0,lt.workingColorSpace,n);let e=`mat3( ${J0.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(n)){case no:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return Ze("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function K0(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let c=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Wb(n.getShaderSource(e),c)}else return r}function Xb(n,e){let t=qb(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var $b={[mf]:"Linear",[gf]:"Reinhard",[_f]:"Cineon",[xf]:"ACESFilmic",[yf]:"AgX",[bf]:"Neutral",[vf]:"Custom"};function Yb(n,e){let t=$b[e];return t===void 0?(Ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var vu=new F;function jb(){lt.getLuminanceCoefficients(vu);let n=vu.x.toFixed(4),e=vu.y.toFixed(4),t=vu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Zb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Uo).join(`
`)}function Jb(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Kb(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,c=1;r.type===n.FLOAT_MAT2&&(c=2),r.type===n.FLOAT_MAT3&&(c=3),r.type===n.FLOAT_MAT4&&(c=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:c}}return t}function Uo(n){return n!==""}function Q0(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function eg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Qb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zf(n){return n.replace(Qb,eM)}function eM(n,e){let t=et[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Zf(t)}var tM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tg(n){return n.replace(tM,nM)}function nM(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ng(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var iM={[or]:"SHADOWMAP_TYPE_PCF",[ya]:"SHADOWMAP_TYPE_VSM"};function sM(n){return iM[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var rM={[Us]:"ENVMAP_MODE_REFRACTION"};function aM(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":rM[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var oM={[Il]:"ENVMAP_BLENDING_MULTIPLY",[v0]:"ENVMAP_BLENDING_MIX",[y0]:"ENVMAP_BLENDING_ADD"};function cM(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":oM[n.combine]||"ENVMAP_BLENDING_NONE"}function lM(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,c=t.fragmentShader,o=sM(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=aM(t),f=cM(t),h=Zb(t),d=Jb(r),m=s.createProgram(),x,g,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Uo).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Uo).join(`
`),g.length>0&&(g+=`
`)):(x=[ng(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Uo).join(`
`),g=[ng(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Xi?"#define TONE_MAPPING":"",t.toneMapping!==Xi?et.tonemapping_pars_fragment:"",t.toneMapping!==Xi?Yb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,Xb("linearToOutputTexel",t.outputColorSpace),jb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Uo).join(`
`)),a=Zf(a),a=Q0(a,t),a=eg(a,t),c=Zf(c),c=Q0(c,t),c=eg(c,t),a=tg(a),c=tg(c),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===Nf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Nf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=p+x+a,E=p+g+c,T=Z0(s,s.VERTEX_SHADER,y),A=Z0(s,s.FRAGMENT_SHADER,E);s.attachShader(m,T),s.attachShader(m,A),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function S(C){if(n.debug.checkShaderErrors){let z=s.getProgramInfoLog(m)||"",H=s.getShaderInfoLog(T)||"",N=s.getShaderInfoLog(A)||"",W=z.trim(),U=H.trim(),k=N.trim(),L=!0,Y=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(L=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,T,A);else{let V=K0(s,T,"vertex"),j=K0(s,A,"fragment");We("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+W+`
`+V+`
`+j)}else W!==""?Ze("WebGLProgram: Program Info Log:",W):(U===""||k==="")&&(Y=!1);Y&&(C.diagnostics={runnable:L,programLog:W,vertexShader:{log:U,prefix:x},fragmentShader:{log:k,prefix:g}})}s.deleteShader(T),s.deleteShader(A),_=new Ta(s,m),M=Kb(s,m)}let _;this.getUniforms=function(){return _===void 0&&S(this),_};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(m,Vb)),I},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Hb++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=T,this.fragmentShader=A,this}var uM=0,Jf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Kf(e),t.set(e,i)),i}},Kf=class{constructor(e){this.id=uM++,this.code=e,this.usedTimes=0}};function hM(n){return n===Os||n===Io||n===Lo}function fM(n,e,t,i,s,r){let a=new ao,c=new Jf,o=new Set,l=[],u=new Map,f=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return o.add(_),_===0?"uv":`uv${_}`}function m(_,M,I,C,z,H){let N=C.fog,W=z.geometry,U=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,k=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,L=e.get(_.envMap||U,k),Y=h[_.type],V=i.precision;_.precision!==null&&(V=i.getMaxPrecision(_.precision),V!==_.precision&&Ze("WebGLProgram.getParameters:",_.precision,"not supported, using",V,"instead."));let j=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,re=j!==void 0?j.length:0,se=0;W.morphAttributes.position!==void 0&&(se=1),W.morphAttributes.normal!==void 0&&(se=2),W.morphAttributes.color!==void 0&&(se=3);let Ee,J,le,q;if(Y){let Se=ji[Y];Ee=Se.vertexShader,J=Se.fragmentShader}else{Ee=_.vertexShader,J=_.fragmentShader;let Se=c.getVertexShaderStage(_),st=c.getFragmentShaderStage(_);c.update(_,Se,st),le=Se.id,q=st.id}let fe=n.getRenderTarget(),he=n.state.buffers.depth.getReversed(),Oe=z.isInstancedMesh===!0,Gt=z.isBatchedMesh===!0,Ve=!!_.map,xt=!!_.matcap,Dt=!!L,ot=Dt&&L.isPMREMTexture===!0,fn=!!_.aoMap,Vt=!!_.lightMap,ii=!!_.bumpMap&&_.wireframe===!1,Nt=!!_.normalMap,gi=!!_.displacementMap,dn=!!_.emissiveMap,qn=!!_.metalnessMap,si=!!_.roughnessMap,ri=_.anisotropy>0,G=_.clearcoat>0,ai=_.diffuseRoughness>0,Ut=_.dispersion>0,Ot=_.retroreflectivity>0,ge=_.iridescence>0,en=_.sheen>0,qe=_.transmission>0,Qe=ri&&!!_.anisotropyMap,w=G&&!!_.clearcoatMap,v=G&&!!_.clearcoatNormalMap,X=G&&!!_.clearcoatRoughnessMap,ae=ai&&!!_.diffuseRoughnessMap,ie=ge&&!!_.iridescenceMap,pe=ge&&!!_.iridescenceThicknessMap,_e=en&&!!_.sheenColorMap,te=en&&!!_.sheenRoughnessMap,ne=!!_.specularMap,me=!!_.specularColorMap,Ae=!!_.specularIntensityMap,P=qe&&!!_.transmissionMap,ee=qe&&!!_.thicknessMap,oe=!!_.gradientMap,de=!!_.alphaMap,ye=_.alphaTest>0,Me=!!_.alphaHash,Xe=!!_.extensions,ce=Xi;_.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(ce=n.toneMapping);let tt=ot?L.isCompressedCubeTexture?L.image[0].mipmaps:L.mipmaps:null,De={shaderID:Y,shaderType:_.type,shaderName:_.name,vertexShader:Ee,fragmentShader:J,defines:_.defines,customVertexShaderID:le,customFragmentShaderID:q,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:V,batching:Gt,batchingColor:Gt&&z._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&z.instanceColor!==null,instancingMorph:Oe&&z.morphTexture!==null,outputColorSpace:fe===null?n.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:lt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ve,matcap:xt,envMap:Dt,envMapMode:Dt&&L.mapping,envMapPMREM:ot,envMapMaxLod:ot?tt.length-1:null,envMapSize:ot?tt[0].width:null,aoMap:fn,lightMap:Vt,bumpMap:ii,normalMap:Nt,displacementMap:gi,emissiveMap:dn,normalMapObjectSpace:Nt&&_.normalMapType===S0,normalMapTangentSpace:Nt&&_.normalMapType===Do,packedNormalMap:Nt&&_.normalMapType===Do&&hM(_.normalMap.format),metalnessMap:qn,roughnessMap:si,anisotropy:ri,anisotropyMap:Qe,clearcoat:G,clearcoatMap:w,clearcoatNormalMap:v,clearcoatRoughnessMap:X,diffuseRoughness:ai,diffuseRoughnessMap:ae,dispersion:Ut,retroreflection:Ot,iridescence:ge,iridescenceMap:ie,iridescenceThicknessMap:pe,sheen:en,sheenColorMap:_e,sheenRoughnessMap:te,specularMap:ne,specularColorMap:me,specularIntensityMap:Ae,transmission:qe,transmissionMap:P,thicknessMap:ee,gradientMap:oe,opaque:_.transparent===!1&&_.blending===ba&&_.alphaToCoverage===!1,alphaMap:de,alphaTest:ye,alphaHash:Me,combine:_.combine,mapUv:Ve&&d(_.map.channel),aoMapUv:fn&&d(_.aoMap.channel),lightMapUv:Vt&&d(_.lightMap.channel),bumpMapUv:ii&&d(_.bumpMap.channel),normalMapUv:Nt&&d(_.normalMap.channel),displacementMapUv:gi&&d(_.displacementMap.channel),emissiveMapUv:dn&&d(_.emissiveMap.channel),metalnessMapUv:qn&&d(_.metalnessMap.channel),roughnessMapUv:si&&d(_.roughnessMap.channel),anisotropyMapUv:Qe&&d(_.anisotropyMap.channel),clearcoatMapUv:w&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:v&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:te&&d(_.sheenRoughnessMap.channel),specularMapUv:ne&&d(_.specularMap.channel),specularColorMapUv:me&&d(_.specularColorMap.channel),specularIntensityMapUv:Ae&&d(_.specularIntensityMap.channel),transmissionMapUv:P&&d(_.transmissionMap.channel),thicknessMapUv:ee&&d(_.thicknessMap.channel),alphaMapUv:de&&d(_.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Nt||ri),vertexNormals:!!W.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!W.attributes.uv&&(Ve||de),fog:!!N,useFog:_.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||W.attributes.normal===void 0&&Nt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:he,skinning:z.isSkinnedMesh===!0,hasPositionAttribute:W.attributes.position!==void 0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:se,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:H.filter(Se=>Se.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:ce,decodeVideoTexture:Ve&&_.map.isVideoTexture===!0&&lt.getTransfer(_.map.colorSpace)===_t,decodeVideoTextureEmissive:dn&&_.emissiveMap.isVideoTexture===!0&&lt.getTransfer(_.emissiveMap.colorSpace)===_t,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Kn,flipSided:_.side===rn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Xe&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&_.extensions.multiDraw===!0||Gt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return De.vertexUv1s=o.has(1),De.vertexUv2s=o.has(2),De.vertexUv3s=o.has(3),o.clear(),De}function x(_){let M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(let I in _.defines)M.push(I),M.push(_.defines[I]);return _.isRawShaderMaterial===!1&&(g(M,_),p(M,_)),M.push(_.customProgramCacheKey),M.join()}function g(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapPMREM),_.push(M.envMapMaxLod),_.push(M.envMapSize),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.diffuseRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.numSunLights),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numSunLightShadows),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbeGrids),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function p(_,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function y(_){let M=h[_.type],I;if(M){let C=ji[M];I=_u.clone(C.uniforms)}else I=_.uniforms;return I}function E(_,M){let I=u.get(M);return I!==void 0?++I.usedTimes:(I=new lM(n,M,_,s),l.push(I),u.set(M,I)),I}function T(_){if(--_.usedTimes===0){let M=l.indexOf(_);l[M]=l[l.length-1],l.pop(),u.delete(_.cacheKey),_.destroy()}}function A(_){c.remove(_)}function S(){c.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:y,acquireProgram:E,releaseProgram:T,releaseShaderCache:A,programs:l,dispose:S}}function dM(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let c=n.get(a);return c===void 0&&(c={},n.set(a,c)),c}function i(a){n.delete(a)}function s(a,c,o){n.get(a)[c]=o}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function pM(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function ig(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function sg(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function c(h,d,m,x,g,p){let y=n[e];return y===void 0?(y={id:h.id,object:h,geometry:d,material:m,materialVariant:a(h),groupOrder:x,renderOrder:h.renderOrder,z:g,group:p},n[e]=y):(y.id=h.id,y.object=h,y.geometry=d,y.material=m,y.materialVariant=a(h),y.groupOrder=x,y.renderOrder=h.renderOrder,y.z=g,y.group=p),e++,y}function o(h,d,m,x,g,p,y){y.reversedDepth===!0&&(g=-g);let E=c(h,d,m,x,g,p);m.transmission>0?i.push(E):m.transparent===!0?s.push(E):t.push(E)}function l(h,d,m,x,g,p){let y=c(h,d,m,x,g,p);m.transmission>0?i.unshift(y):m.transparent===!0?s.unshift(y):t.unshift(y)}function u(h,d){t.length>1&&t.sort(h||pM),i.length>1&&i.sort(d||ig),s.length>1&&s.sort(d||ig)}function f(){for(let h=e,d=n.length;h<d;h++){let m=n[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:f,sort:u}}function mM(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new sg,n.set(i,[a])):s>=r.length?(a=new sg,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function gM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new $e};break;case"SpotLight":t={position:new F,direction:new F,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new $e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":t={color:new $e,position:new F,halfWidth:new F,halfHeight:new F};break}return n[e.id]=t,t}}}function _M(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var xM=0;function vM(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function yM(n){let e=new gM,t=_M(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,r=new ht,a=new ht;function c(l){let u=0,f=0,h=0,d=0,m=0,x=0,g=0,p=0,y=0,E=0,T=0,A=0,S=0,_=0,M=0,I=0;l.sort(vM);for(let z=0,H=l.length;z<H;z++){let N=l[z],W=N.color,U=N.intensity,k=N.distance,L=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Os?L=N.shadow.map.texture:L=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)u+=W.r*U,f+=W.g*U,h+=W.b*U;else if(N.isSunLight){let Y=e.get(N);if(Y.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let V=N.shadow,j=t.get(N);j.shadowIntensity=V.intensity,j.shadowBias=V.bias,j.shadowNormalBias=V.normalBias,j.shadowRadius=V.radius,j.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),i.sunShadow[m]=j,i.sunShadowMap[m]=L;let re=V.getViewportCount();for(let se=0;se<re;se++)i.sunShadowMatrix[x+se]=V.getMatrix(se),i.sunShadowCascade[x+se]=V._cascadeData[se];x+=re,m++}i.sun[d]=Y,d++}else if(N.isDirectionalLight){let Y=e.get(N);if(Y.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let V=N.shadow,j=t.get(N);j.shadowIntensity=V.intensity,j.shadowBias=V.bias,j.shadowNormalBias=V.normalBias,j.shadowRadius=V.radius,j.shadowMapSize=V.mapSize,i.directionalShadow[g]=j,i.directionalShadowMap[g]=L,i.directionalShadowMatrix[g]=N.shadow.matrix,A++}i.directional[g]=Y,g++}else if(N.isSpotLight){let Y=e.get(N);Y.position.setFromMatrixPosition(N.matrixWorld),Y.color.copy(W).multiplyScalar(U),Y.distance=k,Y.coneCos=Math.cos(N.angle),Y.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),Y.decay=N.decay,i.spot[y]=Y;let V=N.shadow;if(N.map&&(i.spotLightMap[M]=N.map,M++,V.updateMatrices(N),N.castShadow&&I++),i.spotLightMatrix[y]=V.matrix,N.castShadow){let j=t.get(N);j.shadowIntensity=V.intensity,j.shadowBias=V.bias,j.shadowNormalBias=V.normalBias,j.shadowRadius=V.radius,j.shadowMapSize=V.mapSize,i.spotShadow[y]=j,i.spotShadowMap[y]=L,_++}y++}else if(N.isRectAreaLight){let Y=e.get(N);Y.color.copy(W).multiplyScalar(U),Y.halfWidth.set(N.width*.5,0,0),Y.halfHeight.set(0,N.height*.5,0),i.rectArea[E]=Y,E++}else if(N.isPointLight){let Y=e.get(N);if(Y.color.copy(N.color).multiplyScalar(N.intensity),Y.distance=N.distance,Y.decay=N.decay,N.castShadow){let V=N.shadow,j=t.get(N);j.shadowIntensity=V.intensity,j.shadowBias=V.bias,j.shadowNormalBias=V.normalBias,j.shadowRadius=V.radius,j.shadowMapSize=V.mapSize,j.shadowCameraNear=V.camera.near,j.shadowCameraFar=V.camera.far,i.pointShadow[p]=j,i.pointShadowMap[p]=L,i.pointShadowMatrix[p]=N.shadow.matrix,S++}i.point[p]=Y,p++}else if(N.isHemisphereLight){let Y=e.get(N);Y.skyColor.copy(N.color).multiplyScalar(U),Y.groundColor.copy(N.groundColor).multiplyScalar(U),i.hemi[T]=Y,T++}}E>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=be.LTC_FLOAT_1,i.rectAreaLTC2=be.LTC_FLOAT_2):(i.rectAreaLTC1=be.LTC_HALF_1,i.rectAreaLTC2=be.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=h;let C=i.hash;(C.sunLength!==d||C.directionalLength!==g||C.pointLength!==p||C.spotLength!==y||C.rectAreaLength!==E||C.hemiLength!==T||C.numSunShadows!==m||C.numDirectionalShadows!==A||C.numPointShadows!==S||C.numSpotShadows!==_||C.numSpotMaps!==M)&&(i.sun.length=d,i.directional.length=g,i.spot.length=y,i.rectArea.length=E,i.point.length=p,i.hemi.length=T,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+M-I,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=I,C.sunLength=d,C.directionalLength=g,C.pointLength=p,C.spotLength=y,C.rectAreaLength=E,C.hemiLength=T,C.numSunShadows=m,C.numDirectionalShadows=A,C.numPointShadows=S,C.numSpotShadows=_,C.numSpotMaps=M,i.version=xM++)}function o(l,u){let f=0,h=0,d=0,m=0,x=0,g=0,p=u.matrixWorldInverse;for(let y=0,E=l.length;y<E;y++){let T=l[y];if(T.isSunLight){let A=i.sun[f];A.direction.setFromMatrixPosition(T.matrixWorld),A.direction.transformDirection(p),f++}else if(T.isDirectionalLight){let A=i.directional[h];A.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),h++}else if(T.isSpotLight){let A=i.spot[m];A.position.setFromMatrixPosition(T.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),m++}else if(T.isRectAreaLight){let A=i.rectArea[x];A.position.setFromMatrixPosition(T.matrixWorld),A.position.applyMatrix4(p),a.identity(),r.copy(T.matrixWorld),r.premultiply(p),a.extractRotation(r),A.halfWidth.set(T.width*.5,0,0),A.halfHeight.set(0,T.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),x++}else if(T.isPointLight){let A=i.point[d];A.position.setFromMatrixPosition(T.matrixWorld),A.position.applyMatrix4(p),d++}else if(T.isHemisphereLight){let A=i.hemi[g];A.direction.setFromMatrixPosition(T.matrixWorld),A.direction.transformDirection(p),g++}}}return{setup:c,setupView:o,state:i}}function rg(n){let e=new yM(n),t=[],i=[],s=[];function r(f){u.camera=f,t.length=0,i.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function c(f){i.push(f)}function o(){e.setup(t),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function l(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:c}}function bM(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),c;return a===void 0?(c=new rg(n),e.set(s,[c])):r>=a.length?(c=new rg(n),a.push(c)):c=a[r],c}function i(){e=new WeakMap}return{get:t,dispose:i}}var MM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,SM=`uniform sampler2D shadow_pass;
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
}`,TM=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],EM=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],ag=new ht,No=new F,qf=new F;function AM(n,e,t){let i=new Rs,s=new ze,r=new ze,a=new Et,c=new gl,o=new _l,l={},u=t.maxTextureSize,f={[Ns]:rn,[rn]:Ns,[Kn]:Kn},h=new Zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ze},radius:{value:4}},vertexShader:MM,fragmentShader:SM}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let m=new sn;m.setAttribute("position",new nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new nt(m,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=or;let p=this.type;this.render=function(S,_,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===e0&&(Ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=or);let I=n.getRenderTarget(),C=n.getActiveCubeFace(),z=n.getActiveMipmapLevel(),H=n.state;H.setBlending(cr),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let N=p!==this.type;N&&_.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(U=>U.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,U=S.length;W<U;W++){let k=S[W],L=k.shadow;if(L===void 0){Ze("WebGLShadowMap:",k,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);let Y=L.getFrameExtents();s.multiply(Y),r.copy(L.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Y.x),s.x=r.x*Y.x,L.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Y.y),s.y=r.y*Y.y,L.mapSize.y=r.y));let V=n.state.buffers.depth.getReversed();if(L.camera._reversedDepth=V,L.map===null||N===!0){if(L.map!==null&&(L.map.depthTexture!==null&&(L.map.depthTexture.dispose(),L.map.depthTexture=null),L.map.dispose()),this.type===ya){if(k.isPointLight){Ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}L.map=new Yn(s.x,s.y,{format:Os,type:Ri,minFilter:Nn,magFilter:Nn,generateMipmaps:!1}),L.map.texture.name=k.name+".shadowMap",L.map.depthTexture=new ls(s.x,s.y,On),L.map.depthTexture.name=k.name+".shadowMapDepth",L.map.depthTexture.format=Gi,L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=Rt,L.map.depthTexture.magFilter=Rt}else k.isPointLight?(L.map=new Oo(s.x),L.map.depthTexture=new fo(s.x,Ci)):(L.map=new Yn(s.x,s.y),L.map.depthTexture=new ls(s.x,s.y,Ci)),L.map.depthTexture.name=k.name+".shadowMap",L.map.depthTexture.format=Gi,this.type===or?(L.map.depthTexture.compareFunction=V?If:Pf,L.map.depthTexture.minFilter=Nn,L.map.depthTexture.magFilter=Nn):(L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=Rt,L.map.depthTexture.magFilter=Rt);L.camera.updateProjectionMatrix()}L.map.isWebGLCubeRenderTarget!==!0&&(L.map.width!==s.x||L.map.height!==s.y)&&L.map.setSize(s.x,s.y);let j=L.map.isWebGLCubeRenderTarget?6:L.getViewportCount();k.isPointLight!==!0&&L.updateMatrices(k,M);let re=(L.camera.layers.mask&4294967294)!==0?L.camera.layers:M.layers;for(let se=0;se<j;se++){let Ee=L.getCamera(se);if(k.isPointLight){let J=L.camera,le=L.matrix,q=k.distance||J.far;q!==J.far&&(J.far=q,J.updateProjectionMatrix()),No.setFromMatrixPosition(k.matrixWorld),J.position.copy(No),qf.copy(J.position),qf.add(TM[se]),J.up.copy(EM[se]),J.lookAt(qf),J.updateMatrixWorld(),le.makeTranslation(-No.x,-No.y,-No.z),ag.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),L._frustum.setFromProjectionMatrix(ag,J.coordinateSystem,J.reversedDepth)}if(L.map.isWebGLCubeRenderTarget)n.setRenderTarget(L.map,se),n.clear();else{se===0&&(n.setRenderTarget(L.map),n.clear());let J=L.getViewport(se);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),H.viewport(a)}i=L.getFrustum(se),T(_,M,Ee,k,re,this.type)}L.isPointLightShadow!==!0&&this.type===ya&&y(L,M),L.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(I,C,z)};function y(S,_){let M=e.update(x);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new Yn(s.x,s.y,{format:Os,type:Ri}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(_,null,M,h,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(_,null,M,d,x,null)}function E(S,_,M,I){let C=null,z=M.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(z!==void 0)C=z;else if(C=M.isPointLight===!0?o:c,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let H=C.uuid,N=_.uuid,W=l[H];W===void 0&&(W={},l[H]=W);let U=W[N];U===void 0&&(U=C.clone(),W[N]=U,_.addEventListener("dispose",A)),C=U}if(C.visible=_.visible,C.wireframe=_.wireframe,I===ya?C.side=_.shadowSide!==null?_.shadowSide:_.side:C.side=_.shadowSide!==null?_.shadowSide:f[_.side],C.alphaMap=_.alphaMap,C.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,C.map=_.map,C.clipShadows=_.clipShadows,C.clippingPlanes=_.clippingPlanes,C.clipIntersection=_.clipIntersection,C.displacementMap=_.displacementMap,C.displacementScale=_.displacementScale,C.displacementBias=_.displacementBias,C.wireframeLinewidth=_.wireframeLinewidth,C.linewidth=_.linewidth,M.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let H=n.properties.get(C);H.light=M}return C}function T(S,_,M,I,C,z){if(S.visible===!1)return;if(S.layers.test(C)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&z===ya)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,S.matrixWorld);let W=e.update(S),U=S.material;if(Array.isArray(U)){let k=W.groups;for(let L=0,Y=k.length;L<Y;L++){let V=k[L],j=U[V.materialIndex];if(j&&j.visible){let re=E(S,j,I,z);S.onBeforeShadow(n,S,_,M,W,re,V),n.renderBufferDirect(M,null,W,re,S,V),S.onAfterShadow(n,S,_,M,W,re,V)}}}else if(U.visible){let k=E(S,U,I,z);S.onBeforeShadow(n,S,_,M,W,k,null),n.renderBufferDirect(M,null,W,k,S,null),S.onAfterShadow(n,S,_,M,W,k,null)}}let N=S.children;for(let W=0,U=N.length;W<U;W++)T(N[W],_,M,I,C,z)}function A(S){S.target.removeEventListener("dispose",A);for(let M in l){let I=l[M],C=S.target.uuid;C in I&&(I[C].dispose(),delete I[C])}}}function wM(n,e){function t(){let P=!1,ee=new Et,oe=null,de=new Et(0,0,0,0);return{setMask:function(ye){oe!==ye&&!P&&(n.colorMask(ye,ye,ye,ye),oe=ye)},setLocked:function(ye){P=ye},setClear:function(ye,Me,Xe,ce,tt){tt===!0&&(ye*=ce,Me*=ce,Xe*=ce),ee.set(ye,Me,Xe,ce),de.equals(ee)===!1&&(n.clearColor(ye,Me,Xe,ce),de.copy(ee))},reset:function(){P=!1,oe=null,de.set(-1,0,0,0)}}}function i(){let P=!1,ee=!1,oe=null,de=null,ye=null;return{setReversed:function(Me){if(ee!==Me){let Xe=e.get("EXT_clip_control");Me?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT),ee=Me;let ce=ye;ye=null,this.setClear(ce)}},getReversed:function(){return ee},setTest:function(Me){Me?he(n.DEPTH_TEST):Oe(n.DEPTH_TEST)},setMask:function(Me){oe!==Me&&!P&&(n.depthMask(Me),oe=Me)},setFunc:function(Me){if(ee&&(Me=D0[Me]),de!==Me){switch(Me){case Qc:n.depthFunc(n.NEVER);break;case el:n.depthFunc(n.ALWAYS);break;case tl:n.depthFunc(n.LESS);break;case aa:n.depthFunc(n.LEQUAL);break;case nl:n.depthFunc(n.EQUAL);break;case il:n.depthFunc(n.GEQUAL);break;case sl:n.depthFunc(n.GREATER);break;case rl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}de=Me}},setLocked:function(Me){P=Me},setClear:function(Me){ye!==Me&&(ye=Me,ee&&(Me=1-Me),n.clearDepth(Me))},reset:function(){P=!1,oe=null,de=null,ye=null,ee=!1}}}function s(){let P=!1,ee=null,oe=null,de=null,ye=null,Me=null,Xe=null,ce=null,tt=null;return{setTest:function(De){P||(De?he(n.STENCIL_TEST):Oe(n.STENCIL_TEST))},setMask:function(De){ee!==De&&!P&&(n.stencilMask(De),ee=De)},setFunc:function(De,Se,st){(oe!==De||de!==Se||ye!==st)&&(n.stencilFunc(De,Se,st),oe=De,de=Se,ye=st)},setOp:function(De,Se,st){(Me!==De||Xe!==Se||ce!==st)&&(n.stencilOp(De,Se,st),Me=De,Xe=Se,ce=st)},setLocked:function(De){P=De},setClear:function(De){tt!==De&&(n.clearStencil(De),tt=De)},reset:function(){P=!1,ee=null,oe=null,de=null,ye=null,Me=null,Xe=null,ce=null,tt=null}}}let r=new t,a=new i,c=new s,o={},l=new WeakMap,u={},f={},h={},d=new WeakMap,m=[],x=null,g=!1,p=null,y=null,E=null,T=null,A=null,S=null,_=null,M=new $e(0,0,0),I=0,C=!1,z=null,H=null,N=null,W=null,U=null,k=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,Y=0,V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(V)[1]),L=Y>=1):V.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),L=Y>=2);let j=null,re={},se=n.getParameter(n.SCISSOR_BOX),Ee=n.getParameter(n.VIEWPORT),J=new Et().fromArray(se),le=new Et().fromArray(Ee);function q(P,ee,oe,de){let ye=new Uint8Array(4),Me=n.createTexture();n.bindTexture(P,Me),n.texParameteri(P,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(P,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Xe=0;Xe<oe;Xe++)P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY?n.texImage3D(ee,0,n.RGBA,1,1,de,0,n.RGBA,n.UNSIGNED_BYTE,ye):n.texImage2D(ee+Xe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ye);return Me}let fe={};fe[n.TEXTURE_2D]=q(n.TEXTURE_2D,n.TEXTURE_2D,1),fe[n.TEXTURE_CUBE_MAP]=q(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),fe[n.TEXTURE_2D_ARRAY]=q(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),fe[n.TEXTURE_3D]=q(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),c.setClear(0),he(n.DEPTH_TEST),a.setFunc(aa),Nt(!1),gi(lf),he(n.CULL_FACE),Vt(cr);function he(P){u[P]!==!0&&(n.enable(P),u[P]=!0)}function Oe(P){u[P]!==!1&&(n.disable(P),u[P]=!1)}function Gt(P,ee){return P===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===ee&&h[n.READ_FRAMEBUFFER]===ee?!1:(n.bindFramebuffer(n.FRAMEBUFFER,ee),h[n.DRAW_FRAMEBUFFER]=ee,h[n.READ_FRAMEBUFFER]=ee,!0):h[P]===ee?!1:(n.bindFramebuffer(P,ee),h[P]=ee,!0)}function Ve(P){return P===n.FRAMEBUFFER&&(P=n.DRAW_FRAMEBUFFER),h[P]||null}function xt(P,ee){let oe=m,de=!1;if(P){oe=d.get(ee),oe===void 0&&(oe=[],d.set(ee,oe));let ye=P.textures;if(oe.length!==ye.length||oe[0]!==n.COLOR_ATTACHMENT0){for(let Me=0,Xe=ye.length;Me<Xe;Me++)oe[Me]=n.COLOR_ATTACHMENT0+Me;oe.length=ye.length,de=!0}}else oe[0]!==n.BACK&&(oe[0]=n.BACK,de=!0);de&&n.drawBuffers(oe)}function Dt(P){return x!==P?(n.useProgram(P),x=P,!0):!1}let ot={[lr]:n.FUNC_ADD,[n0]:n.FUNC_SUBTRACT,[i0]:n.FUNC_REVERSE_SUBTRACT};ot[s0]=n.MIN,ot[r0]=n.MAX;let fn={[a0]:n.ZERO,[o0]:n.ONE,[c0]:n.SRC_COLOR,[df]:n.SRC_ALPHA,[p0]:n.SRC_ALPHA_SATURATE,[f0]:n.DST_COLOR,[u0]:n.DST_ALPHA,[l0]:n.ONE_MINUS_SRC_COLOR,[pf]:n.ONE_MINUS_SRC_ALPHA,[d0]:n.ONE_MINUS_DST_COLOR,[h0]:n.ONE_MINUS_DST_ALPHA,[m0]:n.CONSTANT_COLOR,[g0]:n.ONE_MINUS_CONSTANT_COLOR,[_0]:n.CONSTANT_ALPHA,[x0]:n.ONE_MINUS_CONSTANT_ALPHA};function Vt(P,ee,oe,de,ye,Me,Xe,ce,tt,De){if(P===cr){g===!0&&(Oe(n.BLEND),g=!1);return}if(g===!1&&(he(n.BLEND),g=!0),P!==t0){if(P!==p||De!==C){if((y!==lr||A!==lr)&&(n.blendEquation(n.FUNC_ADD),y=lr,A=lr),De)switch(P){case ba:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case uf:n.blendFunc(n.ONE,n.ONE);break;case hf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ff:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:We("WebGLState: Invalid blending: ",P);break}else switch(P){case ba:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case uf:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case hf:We("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ff:We("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:We("WebGLState: Invalid blending: ",P);break}E=null,T=null,S=null,_=null,M.set(0,0,0),I=0,p=P,C=De}return}ye=ye||ee,Me=Me||oe,Xe=Xe||de,(ee!==y||ye!==A)&&(n.blendEquationSeparate(ot[ee],ot[ye]),y=ee,A=ye),(oe!==E||de!==T||Me!==S||Xe!==_)&&(n.blendFuncSeparate(fn[oe],fn[de],fn[Me],fn[Xe]),E=oe,T=de,S=Me,_=Xe),(ce.equals(M)===!1||tt!==I)&&(n.blendColor(ce.r,ce.g,ce.b,tt),M.copy(ce),I=tt),p=P,C=!1}function ii(P,ee){P.side===Kn?Oe(n.CULL_FACE):he(n.CULL_FACE);let oe=P.side===rn;ee&&(oe=!oe),Nt(oe),P.blending===ba&&P.transparent===!1?Vt(cr):Vt(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let de=P.stencilWrite;c.setTest(de),de&&(c.setMask(P.stencilWriteMask),c.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),c.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),qn(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?he(n.SAMPLE_ALPHA_TO_COVERAGE):Oe(n.SAMPLE_ALPHA_TO_COVERAGE)}function Nt(P){z!==P&&(P?n.frontFace(n.CW):n.frontFace(n.CCW),z=P)}function gi(P){P!==Km?(he(n.CULL_FACE),P!==H&&(P===lf?n.cullFace(n.BACK):P===Qm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Oe(n.CULL_FACE),H=P}function dn(P){P!==N&&(L&&n.lineWidth(P),N=P)}function qn(P,ee,oe){P?(he(n.POLYGON_OFFSET_FILL),(W!==ee||U!==oe)&&(W=ee,U=oe,a.getReversed()&&(ee=-ee,oe=-oe),n.polygonOffset(ee,oe))):Oe(n.POLYGON_OFFSET_FILL)}function si(P){P?he(n.SCISSOR_TEST):Oe(n.SCISSOR_TEST)}function ri(P){P===void 0&&(P=n.TEXTURE0+k-1),j!==P&&(n.activeTexture(P),j=P)}function G(P,ee,oe){oe===void 0&&(j===null?oe=n.TEXTURE0+k-1:oe=j);let de=re[oe];de===void 0&&(de={type:void 0,texture:void 0},re[oe]=de),(de.type!==P||de.texture!==ee)&&(j!==oe&&(n.activeTexture(oe),j=oe),n.bindTexture(P,ee||fe[P]),de.type=P,de.texture=ee)}function ai(){let P=re[j];P!==void 0&&P.type!==void 0&&(n.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Ut(){try{n.compressedTexImage2D(...arguments)}catch(P){We("WebGLState:",P)}}function Ot(){try{n.compressedTexImage3D(...arguments)}catch(P){We("WebGLState:",P)}}function ge(){try{n.texSubImage2D(...arguments)}catch(P){We("WebGLState:",P)}}function en(){try{n.texSubImage3D(...arguments)}catch(P){We("WebGLState:",P)}}function qe(){try{n.compressedTexSubImage2D(...arguments)}catch(P){We("WebGLState:",P)}}function Qe(){try{n.compressedTexSubImage3D(...arguments)}catch(P){We("WebGLState:",P)}}function w(){try{n.texStorage2D(...arguments)}catch(P){We("WebGLState:",P)}}function v(){try{n.texStorage3D(...arguments)}catch(P){We("WebGLState:",P)}}function X(){try{n.texImage2D(...arguments)}catch(P){We("WebGLState:",P)}}function ae(){try{n.texImage3D(...arguments)}catch(P){We("WebGLState:",P)}}function ie(P){return f[P]!==void 0?f[P]:n.getParameter(P)}function pe(P,ee){f[P]!==ee&&(n.pixelStorei(P,ee),f[P]=ee)}function _e(P){J.equals(P)===!1&&(n.scissor(P.x,P.y,P.z,P.w),J.copy(P))}function te(P){le.equals(P)===!1&&(n.viewport(P.x,P.y,P.z,P.w),le.copy(P))}function ne(P,ee){let oe=l.get(ee);oe===void 0&&(oe=new WeakMap,l.set(ee,oe));let de=oe.get(P);de===void 0&&(de=n.getUniformBlockIndex(ee,P.name),n.uniformBlockBinding(ee,de,de),oe.set(P,de))}function me(P,ee,oe){let ye=l.get(ee).get(P);o[ye]!==oe&&(n.bindBufferBase(n.UNIFORM_BUFFER,ye,oe),o[ye]=oe)}function Ae(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},f={},j=null,re={},h={},o={},d=new WeakMap,m=[],x=null,g=!1,p=null,y=null,E=null,T=null,A=null,S=null,_=null,M=new $e(0,0,0),I=0,C=!1,z=null,H=null,N=null,W=null,U=null,J.set(0,0,n.canvas.width,n.canvas.height),le.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),c.reset()}return{buffers:{color:r,depth:a,stencil:c},enable:he,disable:Oe,bindFramebuffer:Gt,getBoundFramebuffer:Ve,drawBuffers:xt,useProgram:Dt,setBlending:Vt,setMaterial:ii,setFlipSided:Nt,setCullFace:gi,setLineWidth:dn,setPolygonOffset:qn,setScissorTest:si,activeTexture:ri,bindTexture:G,unbindTexture:ai,compressedTexImage2D:Ut,compressedTexImage3D:Ot,texImage2D:X,texImage3D:ae,pixelStorei:pe,getParameter:ie,updateUBOMapping:ne,uniformBlockBinding:me,texStorage2D:w,texStorage3D:v,texSubImage2D:ge,texSubImage3D:en,compressedTexSubImage2D:qe,compressedTexSubImage3D:Qe,scissor:_e,viewport:te,reset:Ae}}function CM(n,e,t,i,s,r,a){let c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ze,u=new WeakMap,f=new Set,h,d=new WeakMap,m=new Set,x=new FinalizationRegistry(w=>m.delete(w)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(w,v){return g?new OffscreenCanvas(w,v):io("canvas")}function y(w,v,X){let ae=1,ie=Qe(w);if((ie.width>X||ie.height>X)&&(ae=X/Math.max(ie.width,ie.height)),ae<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let pe=Math.floor(ae*ie.width),_e=Math.floor(ae*ie.height);h===void 0&&(h=p(pe,_e));let te=v?p(pe,_e):h;return te.width=pe,te.height=_e,te.getContext("2d").drawImage(w,0,0,pe,_e),Ze("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+pe+"x"+_e+")."),te}else return"data"in w&&Ze("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),w;return w}function E(w){return w.type===On&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:w.generateMipmaps}function T(w){n.generateMipmap(w)}function A(w){return w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?n.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(w,v,X,ae,ie,pe=!1){if(w!==null){if(n[w]!==void 0)return n[w];Ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let _e;ae&&(_e=e.get("EXT_texture_norm16"),_e||Ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let te=v;if(v===n.RED&&(X===n.FLOAT&&(te=n.R32F),X===n.HALF_FLOAT&&(te=n.R16F),X===n.UNSIGNED_BYTE&&(te=n.R8),X===n.UNSIGNED_SHORT&&_e&&(te=_e.R16_EXT),X===n.SHORT&&_e&&(te=_e.R16_SNORM_EXT)),v===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(te=n.R8UI),X===n.UNSIGNED_SHORT&&(te=n.R16UI),X===n.UNSIGNED_INT&&(te=n.R32UI),X===n.BYTE&&(te=n.R8I),X===n.SHORT&&(te=n.R16I),X===n.INT&&(te=n.R32I)),v===n.RG&&(X===n.FLOAT&&(te=n.RG32F),X===n.HALF_FLOAT&&(te=n.RG16F),X===n.UNSIGNED_BYTE&&(te=n.RG8),X===n.UNSIGNED_SHORT&&_e&&(te=_e.RG16_EXT),X===n.SHORT&&_e&&(te=_e.RG16_SNORM_EXT)),v===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(te=n.RG8UI),X===n.UNSIGNED_SHORT&&(te=n.RG16UI),X===n.UNSIGNED_INT&&(te=n.RG32UI),X===n.BYTE&&(te=n.RG8I),X===n.SHORT&&(te=n.RG16I),X===n.INT&&(te=n.RG32I)),v===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(te=n.RGB8UI),X===n.UNSIGNED_SHORT&&(te=n.RGB16UI),X===n.UNSIGNED_INT&&(te=n.RGB32UI),X===n.BYTE&&(te=n.RGB8I),X===n.SHORT&&(te=n.RGB16I),X===n.INT&&(te=n.RGB32I)),v===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(te=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(te=n.RGBA16UI),X===n.UNSIGNED_INT&&(te=n.RGBA32UI),X===n.BYTE&&(te=n.RGBA8I),X===n.SHORT&&(te=n.RGBA16I),X===n.INT&&(te=n.RGBA32I)),v===n.RGB&&(X===n.UNSIGNED_SHORT&&_e&&(te=_e.RGB16_EXT),X===n.SHORT&&_e&&(te=_e.RGB16_SNORM_EXT),X===n.UNSIGNED_INT_5_9_9_9_REV&&(te=n.RGB9_E5),X===n.UNSIGNED_INT_10F_11F_11F_REV&&(te=n.R11F_G11F_B10F)),v===n.RGBA){let ne=pe?no:lt.getTransfer(ie);X===n.FLOAT&&(te=n.RGBA32F),X===n.HALF_FLOAT&&(te=n.RGBA16F),X===n.UNSIGNED_BYTE&&(te=ne===_t?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT&&_e&&(te=_e.RGBA16_EXT),X===n.SHORT&&_e&&(te=_e.RGBA16_SNORM_EXT),X===n.UNSIGNED_SHORT_4_4_4_4&&(te=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(te=n.RGB5_A1)}return(te===n.R16F||te===n.R32F||te===n.RG16F||te===n.RG32F||te===n.RGBA16F||te===n.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function _(w,v){let X;return w?v===null||v===Ci||v===hr?X=n.DEPTH24_STENCIL8:v===On?X=n.DEPTH32F_STENCIL8:v===Ma&&(X=n.DEPTH24_STENCIL8,Ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Ci||v===hr?X=n.DEPTH_COMPONENT24:v===On?X=n.DEPTH_COMPONENT32F:v===Ma&&(X=n.DEPTH_COMPONENT16),X}function M(w,v){return E(w)===!0||w.isFramebufferTexture&&w.minFilter!==Rt&&w.minFilter!==Nn?Math.log2(Math.max(v.width,v.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?v.mipmaps.length:1}function I(w){let v=new WeakRef(w);i.get(w).__ref=v,m.add(v),x.register(w,v,v)}function C(w){let v=i.get(w).__ref;v!==void 0&&(m.delete(v),x.unregister(v))}function z(w){N(w.target)}function H(w){W(w.target)}function N(w){w.removeEventListener("dispose",z),C(w),k(w),w.isVideoTexture&&u.delete(w),w.isHTMLTexture&&f.delete(w)}function W(w){w.removeEventListener("dispose",H),C(w),Y(w)}function U(){for(let w of m){let v=w.deref();v!==void 0&&(v.isRenderTarget===!0?W(v):N(v))}m.clear(),f.clear()}function k(w){let v=i.get(w);if(v.__webglInit===void 0)return;let X=w.source,ae=d.get(X);if(ae){let ie=ae[v.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&L(w),Object.keys(ae).length===0&&d.delete(X)}i.remove(w)}function L(w){let v=i.get(w);n.deleteTexture(v.__webglTexture);let X=w.source,ae=d.get(X);delete ae[v.__cacheKey],a.memory.textures--}function Y(w){let v=i.get(w);v.__depthDisposeCallback&&v.__depthDisposeCallback();let X=w.depthTexture;if(X&&X.renderTarget===w&&N(X),w.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(v.__webglFramebuffer[ie]))for(let pe=0;pe<v.__webglFramebuffer[ie].length;pe++)n.deleteFramebuffer(v.__webglFramebuffer[ie][pe]);else n.deleteFramebuffer(v.__webglFramebuffer[ie]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[ie])}else{if(Array.isArray(v.__webglFramebuffer))for(let ie=0;ie<v.__webglFramebuffer.length;ie++)n.deleteFramebuffer(v.__webglFramebuffer[ie]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let ie=0;ie<v.__webglColorRenderbuffer.length;ie++)v.__webglColorRenderbuffer[ie]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[ie]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let ae=w.textures;for(let ie=0,pe=ae.length;ie<pe;ie++){let _e=i.get(ae[ie]);_e.__webglTexture&&(n.deleteTexture(_e.__webglTexture),a.memory.textures--),i.remove(ae[ie])}i.remove(w)}let V=0;function j(){V=0}function re(){return V}function se(w){V=w}function Ee(){let w=V;return w>=s.maxTextures&&Ze("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,w}function J(w){let v=[];return v.push(w.wrapS),v.push(w.wrapT),v.push(w.wrapR||0),v.push(w.magFilter),v.push(w.minFilter),v.push(w.anisotropy),v.push(w.internalFormat),v.push(w.format),v.push(w.type),v.push(w.generateMipmaps),v.push(w.mipmapsAutoUpdate),v.push(w.premultiplyAlpha),v.push(w.flipY),v.push(w.unpackAlignment),v.push(w.colorSpace),v.join()}function le(w,v){let X=i.get(w);if(w.isVideoTexture&&en(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&X.__version!==w.version){let ae=w.image;if(ae===null)Ze("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)Ze("WebGLRenderer: Texture marked for update but image is incomplete");else{Vt(X,w,v);return}}else w.isExternalTexture&&(X.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+v)}function q(w,v){let X=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&X.__version!==w.version){Vt(X,w,v);return}else w.isExternalTexture&&(X.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+v)}function fe(w,v){let X=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&X.__version!==w.version){Vt(X,w,v);return}t.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+v)}function he(w,v){let X=i.get(w);if(w.version>0&&X.__version!==w.version){ii(X,w,v);return}t.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+v)}let Oe={[al]:n.REPEAT,[zi]:n.CLAMP_TO_EDGE,[ol]:n.MIRRORED_REPEAT},Gt={[Rt]:n.NEAREST,[Ll]:n.NEAREST_MIPMAP_NEAREST,[Sf]:n.NEAREST_MIPMAP_LINEAR,[Nn]:n.LINEAR,[b0]:n.LINEAR_MIPMAP_NEAREST,[ur]:n.LINEAR_MIPMAP_LINEAR},Ve={[E0]:n.NEVER,[Lf]:n.ALWAYS,[A0]:n.LESS,[Pf]:n.LEQUAL,[w0]:n.EQUAL,[If]:n.GEQUAL,[C0]:n.GREATER,[R0]:n.NOTEQUAL};function xt(w,v){let X=v.magFilter,ae=v.minFilter;if(v.type===On&&v.format!==Gi&&v.format!==$i&&e.has("OES_texture_float_linear")===!1&&((X!==Rt||ae!==Rt&&ae!==Ll)&&ki("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),X=Rt,ae=ae!==Rt&&ae!==Nn&&v.mipmaps.length>0?Ll:Rt),n.texParameteri(w,n.TEXTURE_WRAP_S,Oe[v.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,Oe[v.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,Oe[v.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,Gt[X]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,Gt[ae]),v.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,Ve[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Rt||v.minFilter!==Sf&&v.minFilter!==ur||v.type===On&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let ie=e.get("EXT_texture_filter_anisotropic");n.texParameterf(w,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function Dt(w,v){let X=!1;w.__webglInit===void 0&&(w.__webglInit=!0,v.addEventListener("dispose",z),I(v));let ae=v.source,ie=d.get(ae);ie===void 0&&(ie={},d.set(ae,ie));let pe=J(v);if(pe!==w.__cacheKey){ie[pe]===void 0&&(ie[pe]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,X=!0),ie[pe].usedTimes++;let _e=ie[w.__cacheKey];_e!==void 0&&(ie[w.__cacheKey].usedTimes--,_e.usedTimes===0&&L(v)),w.__cacheKey=pe,w.__webglTexture=ie[pe].texture}return X}function ot(w,v,X){return Math.floor(Math.floor(w/X)/v)}function fn(w,v,X,ae){let pe=w.updateRanges;if(pe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,X,ae,v.data);else{pe.sort((Ae,P)=>Ae.start-P.start);let _e=0;for(let Ae=1;Ae<pe.length;Ae++){let P=pe[_e],ee=pe[Ae],oe=P.start+P.count,de=ot(ee.start,v.width,4),ye=ot(P.start,v.width,4);ee.start<=oe+1&&de===ye&&ot(ee.start+ee.count-1,v.width,4)===de?P.count=Math.max(P.count,ee.start+ee.count-P.start):(++_e,pe[_e]=ee)}pe.length=_e+1;let te=t.getParameter(n.UNPACK_ROW_LENGTH),ne=t.getParameter(n.UNPACK_SKIP_PIXELS),me=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let Ae=0,P=pe.length;Ae<P;Ae++){let ee=pe[Ae],oe=Math.floor(ee.start/4),de=Math.ceil(ee.count/4),ye=oe%v.width,Me=Math.floor(oe/v.width),Xe=de,ce=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ye),t.pixelStorei(n.UNPACK_SKIP_ROWS,Me),t.texSubImage2D(n.TEXTURE_2D,0,ye,Me,Xe,ce,X,ae,v.data)}w.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,te),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ne),t.pixelStorei(n.UNPACK_SKIP_ROWS,me)}}function Vt(w,v,X){let ae=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(ae=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(ae=n.TEXTURE_3D);let ie=Dt(w,v),pe=v.source;t.bindTexture(ae,w.__webglTexture,n.TEXTURE0+X);let _e=i.get(pe);if(pe.version!==_e.__version||ie===!0){if(t.activeTexture(n.TEXTURE0+X),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let ce=lt.getPrimaries(lt.workingColorSpace),tt=v.colorSpace===ds?null:lt.getPrimaries(v.colorSpace),De=v.colorSpace===ds||ce===tt?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,De)}t.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment);let ne=y(v.image,!1,s.maxTextureSize);ne=qe(v,ne);let me=r.convert(v.format,v.colorSpace),Ae=r.convert(v.type),P=S(v.internalFormat,me,Ae,v.normalized,v.colorSpace,v.isVideoTexture);xt(ae,v);let ee,oe=v.mipmaps,de=v.isVideoTexture!==!0,ye=_e.__version===void 0||ie===!0,Me=pe.dataReady,Xe=M(v,ne);if(v.isDepthTexture)P=_(v.format===$i,v.type),ye&&(de?t.texStorage2D(n.TEXTURE_2D,1,P,ne.width,ne.height):t.texImage2D(n.TEXTURE_2D,0,P,ne.width,ne.height,0,me,Ae,null));else if(v.isDataTexture)if(oe.length>0){de&&ye&&t.texStorage2D(n.TEXTURE_2D,Xe,P,oe[0].width,oe[0].height);for(let ce=0,tt=oe.length;ce<tt;ce++)ee=oe[ce],de?Me&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,ee.width,ee.height,me,Ae,ee.data):t.texImage2D(n.TEXTURE_2D,ce,P,ee.width,ee.height,0,me,Ae,ee.data);v.generateMipmaps=!1}else de?(ye&&t.texStorage2D(n.TEXTURE_2D,Xe,P,ne.width,ne.height),Me&&fn(v,ne,me,Ae)):t.texImage2D(n.TEXTURE_2D,0,P,ne.width,ne.height,0,me,Ae,ne.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){de&&ye&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Xe,P,oe[0].width,oe[0].height,ne.depth);for(let ce=0,tt=oe.length;ce<tt;ce++)if(ee=oe[ce],v.format!==Pi)if(me!==null)if(de){if(Me)if(v.layerUpdates.size>0){let De=Bf(ee.width,ee.height,v.format,v.type);for(let Se of v.layerUpdates){let st=ee.data.subarray(Se*De/ee.data.BYTES_PER_ELEMENT,(Se+1)*De/ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,Se,ee.width,ee.height,1,me,st)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,ee.width,ee.height,ne.depth,me,ee.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ce,P,ee.width,ee.height,ne.depth,0,ee.data,0,0);else Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else de?Me&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,ee.width,ee.height,ne.depth,me,Ae,ee.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ce,P,ee.width,ee.height,ne.depth,0,me,Ae,ee.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{de&&ye&&t.texStorage2D(n.TEXTURE_2D,Xe,P,oe[0].width,oe[0].height);for(let ce=0,tt=oe.length;ce<tt;ce++)ee=oe[ce],v.format!==Pi?me!==null?de?Me&&t.compressedTexSubImage2D(n.TEXTURE_2D,ce,0,0,ee.width,ee.height,me,ee.data):t.compressedTexImage2D(n.TEXTURE_2D,ce,P,ee.width,ee.height,0,ee.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):de?Me&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,ee.width,ee.height,me,Ae,ee.data):t.texImage2D(n.TEXTURE_2D,ce,P,ee.width,ee.height,0,me,Ae,ee.data)}else if(v.isDataArrayTexture)if(de){if(ye&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Xe,P,ne.width,ne.height,ne.depth),Me)if(v.layerUpdates.size>0){let ce=Bf(ne.width,ne.height,v.format,v.type);for(let tt of v.layerUpdates){let De=ne.data.subarray(tt*ce/ne.data.BYTES_PER_ELEMENT,(tt+1)*ce/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,tt,ne.width,ne.height,1,me,Ae,De)}v.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,me,Ae,ne.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,P,ne.width,ne.height,ne.depth,0,me,Ae,ne.data);else if(v.isData3DTexture)de?(ye&&t.texStorage3D(n.TEXTURE_3D,Xe,P,ne.width,ne.height,ne.depth),Me&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,me,Ae,ne.data)):t.texImage3D(n.TEXTURE_3D,0,P,ne.width,ne.height,ne.depth,0,me,Ae,ne.data);else if(v.isFramebufferTexture){if(ye)if(de)t.texStorage2D(n.TEXTURE_2D,Xe,P,ne.width,ne.height);else{let ce=ne.width,tt=ne.height;for(let De=0;De<Xe;De++)t.texImage2D(n.TEXTURE_2D,De,P,ce,tt,0,me,Ae,null),ce>>=1,tt>>=1}}else if(v.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ce=n.canvas;if(ce.getAttribute("content")!=="drawable"&&ce.setAttribute("content","drawable"),ne.hasAttribute("drawable")||ne.setAttribute("drawable",""),ne.parentNode!==ce){ce.appendChild(ne),f.add(v),ce.onpaint=st=>{let Yt=st.changedElements;for(let _i of f)Yt.includes(_i.image)&&(_i.needsUpdate=!0)},ce.requestPaint();return}let tt;try{tt=ce.getElementImageDefaultSize(ne)}catch(st){if(st.name!=="InvalidStateError")throw st;ce.requestPaint();return}let De=Math.ceil(tt.width),Se=Math.ceil(tt.height);if(De===0||Se===0)return;(ye||w.__width!==De||w.__height!==Se)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,De,Se,0,n.RGBA,n.UNSIGNED_BYTE,null),w.__width=De,w.__height=Se),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,ne,{width:De,height:Se}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(oe.length>0){if(de&&ye){let ce=Qe(oe[0]);t.texStorage2D(n.TEXTURE_2D,Xe,P,ce.width,ce.height)}for(let ce=0,tt=oe.length;ce<tt;ce++)ee=oe[ce],de?Me&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,me,Ae,ee):t.texImage2D(n.TEXTURE_2D,ce,P,me,Ae,ee);v.generateMipmaps=!1}else if(de){if(ye){let ce=Qe(ne);t.texStorage2D(n.TEXTURE_2D,Xe,P,ce.width,ce.height)}Me&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,me,Ae,ne)}else t.texImage2D(n.TEXTURE_2D,0,P,me,Ae,ne);E(v)&&v.mipmapsAutoUpdate===!0&&T(ae),_e.__version=pe.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function ii(w,v,X){if(v.image.length!==6)return;let ae=Dt(w,v),ie=v.source;t.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+X);let pe=i.get(ie);if(ie.version!==pe.__version||ae===!0){t.activeTexture(n.TEXTURE0+X);let _e=lt.getPrimaries(lt.workingColorSpace),te=v.colorSpace===ds?null:lt.getPrimaries(v.colorSpace),ne=v.colorSpace===ds||_e===te?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let me=v.isCompressedTexture||v.image[0].isCompressedTexture,Ae=v.image[0]&&v.image[0].isDataTexture,P=[];for(let Se=0;Se<6;Se++)!me&&!Ae?P[Se]=y(v.image[Se],!0,s.maxCubemapSize):P[Se]=Ae?v.image[Se].image:v.image[Se],P[Se]=qe(v,P[Se]);let ee=P[0],oe=r.convert(v.format,v.colorSpace),de=r.convert(v.type),ye=S(v.internalFormat,oe,de,v.normalized,v.colorSpace),Me=v.isVideoTexture!==!0,Xe=pe.__version===void 0||ae===!0,ce=ie.dataReady,tt=M(v,ee);xt(n.TEXTURE_CUBE_MAP,v);let De;if(v.isDepthTexture){if(ye=_(v.format===$i,v.type),Xe)if(Me)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ye,ee.width,ee.height);else for(let Se=0;Se<6;Se++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,ye,ee.width,ee.height,0,oe,de,null)}else if(me){Me&&Xe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,tt,ye,ee.width,ee.height);for(let Se=0;Se<6;Se++){De=P[Se].mipmaps;for(let st=0;st<De.length;st++){let Yt=De[st];v.format!==Pi?oe!==null?Me?ce&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,st,0,0,Yt.width,Yt.height,oe,Yt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,st,ye,Yt.width,Yt.height,0,Yt.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Me?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,st,0,0,Yt.width,Yt.height,oe,de,Yt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,st,ye,Yt.width,Yt.height,0,oe,de,Yt.data)}}}else{if(De=v.mipmaps,Me&&Xe){De.length>0&&tt++;let Se=Qe(P[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,tt,ye,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(Ae){Me?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,P[Se].width,P[Se].height,oe,de,P[Se].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,ye,P[Se].width,P[Se].height,0,oe,de,P[Se].data);for(let st=0;st<De.length;st++){let _i=De[st].image[Se].image;Me?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,st+1,0,0,_i.width,_i.height,oe,de,_i.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,st+1,ye,_i.width,_i.height,0,oe,de,_i.data)}}else{Me?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,oe,de,P[Se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,ye,oe,de,P[Se]);for(let st=0;st<De.length;st++){let Yt=De[st];Me?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,st+1,0,0,oe,de,Yt.image[Se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,st+1,ye,oe,de,Yt.image[Se])}}}E(v)&&v.mipmapsAutoUpdate===!0&&T(n.TEXTURE_CUBE_MAP),pe.__version=ie.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function Nt(w,v,X,ae,ie,pe){let _e=r.convert(X.format,X.colorSpace),te=r.convert(X.type),ne=S(X.internalFormat,_e,te,X.normalized,X.colorSpace),me=i.get(v),Ae=i.get(X);if(Ae.__renderTarget=v,!me.__hasExternalTextures){let P=Math.max(1,v.width>>pe),ee=Math.max(1,v.height>>pe);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,pe,ne,P,ee,v.depth,0,_e,te,null):t.texImage2D(ie,pe,ne,P,ee,0,_e,te,null)}t.bindFramebuffer(n.FRAMEBUFFER,w),ge(v)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ae,ie,Ae.__webglTexture,0,Ot(v)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ae,ie,Ae.__webglTexture,pe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function gi(w,v,X){if(n.bindRenderbuffer(n.RENDERBUFFER,w),v.depthBuffer){let ae=v.depthTexture,ie=ae&&ae.isDepthTexture?ae.type:null,pe=_(v.stencilBuffer,ie),_e=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ge(v)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ot(v),pe,v.width,v.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ot(v),pe,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,pe,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,_e,n.RENDERBUFFER,w)}else{let ae=v.textures;for(let ie=0;ie<ae.length;ie++){let pe=ae[ie],_e=r.convert(pe.format,pe.colorSpace),te=r.convert(pe.type),ne=S(pe.internalFormat,_e,te,pe.normalized,pe.colorSpace);ge(v)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ot(v),ne,v.width,v.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ot(v),ne,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,ne,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function dn(w,v,X){let ae=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,w),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=i.get(v.depthTexture);ie.__renderTarget=v;let pe=ae?v.depthTexture.image[0]:v.depthTexture.image;(!ie.__webglTexture||pe.width!==v.width||pe.height!==v.height)&&(pe.width=v.width,pe.height=v.height,v.depthTexture.needsUpdate=!0),ae?he(v.depthTexture,0):le(v.depthTexture,0);let _e=ie.__webglTexture,te=Ot(v),ne=ae?n.TEXTURE_CUBE_MAP_POSITIVE_X+X:n.TEXTURE_2D,me=v.depthTexture.format===$i?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(v.depthTexture.format===Gi)ge(v)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,ne,_e,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,me,ne,_e,0);else if(v.depthTexture.format===$i)ge(v)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,ne,_e,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,me,ne,_e,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function qn(w){let v=i.get(w),X=w.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==w.depthTexture){let ae=w.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),ae){let ie=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,ae.removeEventListener("dispose",ie)};ae.addEventListener("dispose",ie),v.__depthDisposeCallback=ie}v.__boundDepthTexture=ae}if(w.depthTexture&&!v.__autoAllocateDepthBuffer)if(X)for(let ae=0;ae<6;ae++)dn(v.__webglFramebuffer[ae],w,ae);else w.texture.mipmaps.length>0?dn(v.__webglFramebuffer[0],w,0):dn(v.__webglFramebuffer,w,0);else if(X){v.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[ae]),v.__webglDepthbuffer[ae]===void 0)v.__webglDepthbuffer[ae]=n.createRenderbuffer(),gi(v.__webglDepthbuffer[ae],w,!1);else{let ie=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=v.__webglDepthbuffer[ae];n.bindRenderbuffer(n.RENDERBUFFER,pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,pe)}}else if(w.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),gi(v.__webglDepthbuffer,w,!1);else{let ie=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,pe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function si(w,v,X){let ae=i.get(w);v!==void 0&&Nt(ae.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&qn(w)}function ri(w){let v=w.texture,X=i.get(w),ae=i.get(v);w.addEventListener("dispose",H),I(w);let ie=w.textures,pe=w.isWebGLCubeRenderTarget===!0,_e=ie.length>1;if(_e||(ae.__webglTexture===void 0&&(ae.__webglTexture=n.createTexture()),ae.__version=v.version,a.memory.textures++),pe){X.__webglFramebuffer=[];for(let te=0;te<6;te++)if(v.mipmaps.length>0){X.__webglFramebuffer[te]=[];for(let ne=0;ne<v.mipmaps.length;ne++)X.__webglFramebuffer[te][ne]=n.createFramebuffer()}else X.__webglFramebuffer[te]=n.createFramebuffer()}else{if(v.mipmaps.length>0){X.__webglFramebuffer=[];for(let te=0;te<v.mipmaps.length;te++)X.__webglFramebuffer[te]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(_e)for(let te=0,ne=ie.length;te<ne;te++){let me=i.get(ie[te]);me.__webglTexture===void 0&&(me.__webglTexture=n.createTexture(),a.memory.textures++)}if(w.samples>0&&ge(w)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let te=0;te<ie.length;te++){let ne=ie[te];X.__webglColorRenderbuffer[te]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[te]);let me=r.convert(ne.format,ne.colorSpace),Ae=r.convert(ne.type),P=S(ne.internalFormat,me,Ae,ne.normalized,ne.colorSpace,w.isXRRenderTarget===!0),ee=Ot(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,ee,P,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+te,n.RENDERBUFFER,X.__webglColorRenderbuffer[te])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),gi(X.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(pe){t.bindTexture(n.TEXTURE_CUBE_MAP,ae.__webglTexture),xt(n.TEXTURE_CUBE_MAP,v);for(let te=0;te<6;te++)if(v.mipmaps.length>0)for(let ne=0;ne<v.mipmaps.length;ne++)Nt(X.__webglFramebuffer[te][ne],w,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ne);else Nt(X.__webglFramebuffer[te],w,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);E(v)?T(n.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(_e){for(let te=0,ne=ie.length;te<ne;te++){let me=ie[te],Ae=i.get(me),P=n.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(P=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(P,Ae.__webglTexture),xt(P,me),Nt(X.__webglFramebuffer,w,me,n.COLOR_ATTACHMENT0+te,P,0),E(me)&&T(P)}t.unbindTexture()}else{let te=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(te=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(te,ae.__webglTexture),xt(te,v),v.mipmaps.length>0)for(let ne=0;ne<v.mipmaps.length;ne++)Nt(X.__webglFramebuffer[ne],w,v,n.COLOR_ATTACHMENT0,te,ne);else Nt(X.__webglFramebuffer,w,v,n.COLOR_ATTACHMENT0,te,0);E(v)?T(te):v.mipmaps.length>0&&n.texParameteri(te,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}w.depthBuffer&&qn(w)}function G(w){let v=w.textures;for(let X=0,ae=v.length;X<ae;X++){let ie=v[X];if(E(ie)&&ie.mipmapsAutoUpdate===!0){let pe=A(w),_e=i.get(ie).__webglTexture;t.bindTexture(pe,_e),T(pe),t.unbindTexture()}}}let ai=[];function Ut(w){if(w.samples>0){if(ge(w)===!1){let v=w.textures,X=w.width,ae=w.height,ie=n.COLOR_BUFFER_BIT,pe=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=i.get(w),te=v.length>1;if(te)for(let me=0;me<v.length;me++)t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let me=0;me<v.length;me++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),te){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,_e.__webglColorRenderbuffer[me]);let Ae=i.get(v[me]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ae,0)}n.blitFramebuffer(0,0,X,ae,0,0,X,ae,ie,n.NEAREST),o===!0&&(ai.length=0,ai.push(n.COLOR_ATTACHMENT0+me),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&ai.push(pe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ai))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),te)for(let me=0;me<v.length;me++){t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,_e.__webglColorRenderbuffer[me]);let Ae=i.get(v[me]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,Ae,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&o){let v=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function Ot(w){return Math.min(s.maxSamples,w.samples)}function ge(w){let v=i.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function en(w){let v=a.render.frame;u.get(w)!==v&&(u.set(w,v),w.update())}function qe(w,v){let X=w.colorSpace,ae=w.format,ie=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||X!==to&&X!==ds&&(lt.getTransfer(X)===_t?(ae!==Pi||ie!==kn)&&Ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):We("WebGLTextures: Unsupported texture color space:",X)),v}function Qe(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(l.width=w.naturalWidth||w.width,l.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(l.width=w.displayWidth,l.height=w.displayHeight):(l.width=w.width,l.height=w.height),l}this.allocateTextureUnit=Ee,this.resetTextureUnits=j,this.getTextureUnits=re,this.setTextureUnits=se,this.setTexture2D=le,this.setTexture2DArray=q,this.setTexture3D=fe,this.setTextureCube=he,this.rebindTextures=si,this.setupRenderTarget=ri,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=Ut,this.setupDepthRenderbuffer=qn,this.setupFrameBufferTexture=Nt,this.useMultisampledRTT=ge,this.dispose=U}function RM(n,e){function t(i,s=ds){let r,a=lt.getTransfer(s);if(i===kn)return n.UNSIGNED_BYTE;if(i===Nl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ul)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Af)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===wf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Tf)return n.BYTE;if(i===Ef)return n.SHORT;if(i===Ma)return n.UNSIGNED_SHORT;if(i===Dl)return n.INT;if(i===Ci)return n.UNSIGNED_INT;if(i===On)return n.FLOAT;if(i===Ri)return n.HALF_FLOAT;if(i===Cf)return n.ALPHA;if(i===Rf)return n.RGB;if(i===Pi)return n.RGBA;if(i===Gi)return n.DEPTH_COMPONENT;if(i===$i)return n.DEPTH_STENCIL;if(i===Sa)return n.RED;if(i===Ol)return n.RED_INTEGER;if(i===Os)return n.RG;if(i===Fl)return n.RG_INTEGER;if(i===Bl)return n.RGBA_INTEGER;if(i===wo||i===Co||i===Ro||i===Po)if(a===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===wo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===wo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Co)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ro)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Po)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===zl||i===kl||i===Gl||i===Vl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===zl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===kl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Gl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Vl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Hl||i===Wl||i===ql||i===Xl||i===$l||i===Io||i===Yl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Hl||i===Wl)return a===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ql)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Xl)return r.COMPRESSED_R11_EAC;if(i===$l)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Io)return r.COMPRESSED_RG11_EAC;if(i===Yl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===jl||i===Zl||i===Jl||i===Kl||i===Ql||i===eu||i===tu||i===nu||i===iu||i===su||i===ru||i===au||i===ou||i===cu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===jl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Zl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Jl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Kl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ql)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===eu)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===tu)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===nu)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===iu)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===su)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ru)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===au)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ou)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===cu)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===lu||i===uu||i===hu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===lu)return a===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===uu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===hu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===fu||i===du||i===Lo||i===pu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===fu)return r.COMPRESSED_RED_RGTC1_EXT;if(i===du)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Lo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===pu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===hr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var PM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,IM=`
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

}`,Qf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new po(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Zn({vertexShader:PM,fragmentShader:IM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new nt(new qi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ed=class extends Vi{constructor(e,t){super();let i=this,s=null,r=1,a=null,c="local-floor",o=1,l=null,u=null,f=null,h=null,d=null,m=null,x=typeof XRWebGLBinding<"u",g=new Qf,p={},y=t.getContextAttributes(),E=null,T=null,A=[],S=[],_=new ze,M=null,I=null,C=new Zt;C.viewport=new Et;let z=new Zt;z.viewport=new Et;let H=[C,z],N=new Rl,W=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let le=A[J];return le===void 0&&(le=new ua,A[J]=le),le.getTargetRaySpace()},this.getControllerGrip=function(J){let le=A[J];return le===void 0&&(le=new ua,A[J]=le),le.getGripSpace()},this.getHand=function(J){let le=A[J];return le===void 0&&(le=new ua,A[J]=le),le.getHandSpace()};function k(J){let le=S.indexOf(J.inputSource);if(le===-1)return;let q=A[le];q!==void 0&&(q.update(J.inputSource,J.frame,l||a),q.dispatchEvent({type:J.type,data:J.inputSource}))}function L(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",Y);for(let J=0;J<A.length;J++){let le=S[J];le!==null&&(S[J]=null,A[J].disconnect(le))}W=null,U=null,g.reset();for(let J in p)delete p[J];if(e.setRenderTarget(E),d=null,h=null,f=null,s=null,T=null,Ee.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(_.width,_.height,!1),I!==null){let J=I.camera;J.fov=I.fov,J.zoom=I.zoom,J.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&Ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){c=J,i.isPresenting===!0&&Ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",L),s.addEventListener("inputsourceschange",Y),y.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let q=null,fe=null,he=null;y.depth&&(he=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,q=y.stencil?$i:Gi,fe=y.stencil?hr:Ci);let Oe={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(Oe),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),T=new Yn(h.textureWidth,h.textureHeight,{format:Pi,type:kn,depthTexture:new ls(h.textureWidth,h.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let q={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,q),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),T=new Yn(d.framebufferWidth,d.framebufferHeight,{format:Pi,type:kn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(o),l=null,a=await s.requestReferenceSpace(c),Ee.setContext(s),Ee.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Y(J){for(let le=0;le<J.removed.length;le++){let q=J.removed[le],fe=S.indexOf(q);fe>=0&&(S[fe]=null,A[fe].disconnect(q))}for(let le=0;le<J.added.length;le++){let q=J.added[le],fe=S.indexOf(q);if(fe===-1){for(let Oe=0;Oe<A.length;Oe++)if(Oe>=S.length){S.push(q),fe=Oe;break}else if(S[Oe]===null){S[Oe]=q,fe=Oe;break}if(fe===-1)break}let he=A[fe];he&&he.connect(q)}}function V(J,le){le===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(le.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let le=J.near,q=J.far;g.texture!==null&&(g.depthNear>0&&(le=g.depthNear),g.depthFar>0&&(q=g.depthFar)),N.near=z.near=C.near=le,N.far=z.far=C.far=q,(W!==N.near||U!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),W=N.near,U=N.far),N.layers.mask=J.layers.mask|6,C.layers.mask=N.layers.mask&-5,z.layers.mask=N.layers.mask&-3;let fe=J.parent,he=N.cameras;V(N,fe);for(let Oe=0;Oe<he.length;Oe++)V(he[Oe],fe);N.projectionMatrix.copy(C.projectionMatrix),N.projectionMatrixInverse.copy(C.projectionMatrixInverse),I===null&&J.isPerspectiveCamera&&(I={camera:J,fov:J.fov,zoom:J.zoom}),j(J,N,fe)};function j(J,le,q){q===null?J.matrix.copy(le.matrixWorld):(J.matrix.copy(q.matrixWorld),J.matrix.invert(),J.matrix.multiply(le.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(le.projectionMatrix),J.projectionMatrixInverse.copy(le.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=ll*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(h===null&&d===null))return o},this.setFoveation=function(J){o=J,h!==null&&(h.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(J){return p[J]};let re=null;function se(J,le){if(u=le.getViewerPose(l||a),m=le,u!==null){let q=u.views;d!==null&&(e.setRenderTargetFramebuffer(T,d.framebuffer),e.setRenderTarget(T));let fe=!1;q.length!==N.cameras.length&&(N.cameras.length=0,fe=!0);for(let Ve=0;Ve<q.length;Ve++){let xt=q[Ve],Dt=null;if(d!==null)Dt=d.getViewport(xt);else{let fn=f.getViewSubImage(h,xt);Dt=fn.viewport,Ve===0&&(e.setRenderTargetTextures(T,fn.colorTexture,fn.depthStencilTexture),e.setRenderTarget(T))}let ot=H[Ve];ot===void 0&&(ot=new Zt,ot.layers.enable(Ve),ot.viewport=new Et,H[Ve]=ot),ot.matrix.fromArray(xt.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(xt.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(Dt.x,Dt.y,Dt.width,Dt.height),Ve===0&&(N.matrix.copy(ot.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),fe===!0&&N.cameras.push(ot)}let he=s.enabledFeatures;if(he&&he.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=i.getBinding();let Ve=f.getDepthInformation(q[0]);Ve&&Ve.isValid&&Ve.texture&&g.init(Ve,s.renderState)}if(he&&he.includes("camera-access")&&x){e.state.unbindTexture(),f=i.getBinding();for(let Ve=0;Ve<q.length;Ve++){let xt=q[Ve].camera;if(xt){let Dt=p[xt];Dt||(Dt=new po,p[xt]=Dt);let ot=f.getCameraImage(xt);Dt.sourceTexture=ot}}}}for(let q=0;q<A.length;q++){let fe=S[q],he=A[q];fe!==null&&he!==void 0&&he.update(fe,le,l||a)}re&&re(J,le),le.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:le}),m=null}let Ee=new og;Ee.setAnimationLoop(se),this.setAnimationLoop=function(J){re=J},this.dispose=function(){}}},LM=new ht,_g=new Je;_g.set(-1,0,0,0,1,0,0,0,1);function DM(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Uf(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,y,E,T){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),h(g,p),p.isMeshPhysicalMaterial&&d(g,p,T)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&c(g,p)):p.isPointsMaterial?o(g,p,y,E):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===rn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===rn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let y=e.get(p),E=y.envMap,T=y.envMapRotation;E&&(g.envMap.value=E,g.envMapRotation.value.setFromMatrix4(LM.makeRotationFromEuler(T)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(_g),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function c(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function o(g,p,y,E){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=E*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function h(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,y){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===rn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let y=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function NM(n,e,t,i){let s={},r={};function a(y,E){let T=E.program;i.uniformBlockBinding(y,T,s[y.id])}function c(y,E){let T=s[y.id];T===void 0&&(m(y),T=o(y),s[y.id]=T,y.addEventListener("dispose",g));let A=E.program;i.updateUBOMapping(y,A);let S=e.render.frame;r[y.id]!==S&&(l(y),r[y.id]=S)}function o(y){let E=n.createBuffer(),T=y.__size,A=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,T,A),n.bindBuffer(n.UNIFORM_BUFFER,null),E}function l(y){let E=s[y.id],T=y.uniforms,A=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let S=0,_=T.length;S<_;S++){let M=T[S];if(Array.isArray(M))for(let I=0,C=M.length;I<C;I++)u(M[I],S,I,A);else u(M,S,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(y,E,T,A){if(h(y,E,T,A)===!0){let S=y.__offset,_=y.value;if(Array.isArray(_)){let M=0;for(let I=0;I<_.length;I++){let C=_[I],z=x(C,!0);f(C,y.__data,M),M+=z.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,y.__data)}}function f(y,E,T){typeof y=="number"||typeof y=="boolean"?E[T]=y:y.isMatrix3?(E[T]=y.elements[0],E[T+1]=y.elements[1],E[T+2]=y.elements[2],E[T+3]=0,E[T+4]=y.elements[3],E[T+5]=y.elements[4],E[T+6]=y.elements[5],E[T+7]=0,E[T+8]=y.elements[6],E[T+9]=y.elements[7],E[T+10]=y.elements[8],E[T+11]=0):ArrayBuffer.isView(y)?E.set(y.subarray(0,E.length-T),T):y.toArray(E,T)}function h(y,E,T,A){let S=y.value,_=E+"_"+T;if(Array.isArray(S)){A[_]===void 0&&(A[_]=[]);let M=A[_],I=!1;for(let C=0;C<S.length;C++)d(S[C],M,C)===!0&&(I=!0);return I}return d(S,A,_)}function d(y,E,T){if(E[T]===void 0)return typeof y=="number"||typeof y=="boolean"?E[T]=y:ArrayBuffer.isView(y)?E[T]=y.slice():E[T]=y.clone(),!0;{let A=E[T];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return E[T]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(A.equals(y)===!1)return A.copy(y),!0}}return!1}function m(y){let E=y.uniforms,T=0,A=16;for(let _=0,M=E.length;_<M;_++){let I=Array.isArray(E[_])?E[_]:[E[_]];for(let C=0,z=I.length;C<z;C++){let H=I[C],N=Array.isArray(H.value)?H.value:[H.value],W=Array.isArray(E[_])||Array.isArray(H.value),U=T;for(let L=0,Y=N.length;L<Y;L++){let V=N[L],j=x(V,W),re=T%A,se=re%j.boundary,Ee=re+se;T+=se,Ee!==0&&A-Ee<j.storage&&(T+=A-Ee),L===0&&(U=T),T+=j.storage}let k=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new k((T-U)/Float32Array.BYTES_PER_ELEMENT),H.__offset=U}}let S=T%A;return S>0&&(T+=A-S),y.__size=T,y.__cache={},this}function x(y,E){let T={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(T.boundary=4,T.storage=4):y.isVector2?(T.boundary=8,T.storage=8):y.isVector3||y.isColor?(T.boundary=16,T.storage=12):y.isVector4?(T.boundary=16,T.storage=16):y.isMatrix3?(T.boundary=16,T.storage=48):y.isMatrix4?(T.boundary=16,T.storage=64):y.isTexture?Ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(T.boundary=16,T.storage=y.byteLength):Ze("WebGLRenderer: Unsupported uniform value type.",y),E===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function g(y){let E=y.target;E.removeEventListener("dispose",g),n.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function p(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:c,dispose:p}}var UM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Yi=null;function OM(){return Yi===null&&(Yi=new rr(UM,16,16,Os,Ri),Yi.name="DFG_LUT",Yi.minFilter=Nn,Yi.magFilter=Nn,Yi.wrapS=zi,Yi.wrapT=zi,Yi.generateMipmaps=!1,Yi.needsUpdate=!0),Yi}var ps=class{constructor(e={}){let{canvas:t=P0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:c=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=kn}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let x=d,g=new Set([Bl,Fl,Ol]),p=new Set([kn,Ci,Ma,hr,Nl,Ul]),y=new Uint32Array(4),E=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,S=null,_=[],M=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,z=!1,H=null,N=null,W=null,U=null;this._outputColorSpace=Dn;let k=0,L=0,Y=null,V=-1,j=null,re=new Et,se=new Et,Ee=null,J=new $e(0),le=0,q=t.width,fe=t.height,he=1,Oe=null,Gt=null,Ve=new Et(0,0,q,fe),xt=new Et(0,0,q,fe),Dt=!1,ot=new Rs,fn=new pl,Vt=!1,ii=!1,Nt=new ht,gi=new F,dn=new Et,qn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},si=!1;function ri(){return Y===null?he:1}let G=i;function ai(b,D){return t.getContext(b,D)}let Ut,Ot,ge,en,qe,Qe,w,v,X,ae,ie,pe,_e,te,ne,me,Ae,P,ee,oe,de,ye,Me;try{let b={alpha:!0,depth:s,stencil:r,antialias:c,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",tt,!1),t.addEventListener("webglcontextrestored",De,!1),t.addEventListener("webglcontextcreationerror",Se,!1),G===null){let D="webgl2";if(G=ai(D,b),G===null)throw ai(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xe()}catch(b){throw t.removeEventListener("webglcontextlost",tt,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),We("WebGLRenderer: "+b.message),b}function Xe(){Ut=new $1(G),Ut.init(),de=new RM(G,Ut),Ot=new O1(G,Ut,e,de),ge=new wM(G,Ut),Ot.reversedDepthBuffer&&h&&ge.buffers.depth.setReversed(!0),N=G.createFramebuffer(),W=G.createFramebuffer(),U=G.createFramebuffer(),en=new Z1(G),qe=new dM,Qe=new CM(G,Ut,ge,qe,Ot,de,en),w=new X1(C),v=new jx(G),ye=new N1(G,v),X=new Y1(G,v,en,ye),ae=new K1(G,X,v,ye,en),P=new J1(G,Ot,Qe),ne=new F1(qe),ie=new fM(C,w,Ut,Ot,ye,ne),pe=new DM(C,qe),_e=new mM,te=new bM(Ut),Ae=new D1(C,w,ge,ae,m,o),me=new AM(C,ae,Ot),Me=new NM(G,en,Ot,ge),ee=new U1(G,Ut,en),oe=new j1(G,Ut,en),en.programs=ie.programs,C.capabilities=Ot,C.extensions=Ut,C.properties=qe,C.renderLists=_e,C.shadowMap=me,C.state=ge,C.info=en}x!==kn&&(I=new eb(x,t.width,t.height,c,s,r));let ce=new ed(C,G);this.xr=ce,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let b=Ut.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Ut.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(b){b===void 0||b===he||(he=b,this.setSize(q,fe,!1))},this.getSize=function(b){return b.set(q,fe)},this.setSize=function(b,D,K=!0){if(ce.isPresenting){Ze("WebGLRenderer: Can't change size while VR device is presenting.");return}q=b,fe=D,t.width=Math.floor(b*he),t.height=Math.floor(D*he),K===!0&&(t.style.width=b+"px",t.style.height=D+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,b,D)},this.getDrawingBufferSize=function(b){return b.set(q*he,fe*he).floor()},this.setDrawingBufferSize=function(b,D,K){q=b,fe=D,he=K,t.width=Math.floor(b*K),t.height=Math.floor(D*K),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,b,D)},this.setEffects=function(b){if(x===kn){We("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let D=0;D<b.length;D++)if(b[D].isOutputPass===!0){Ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(re)},this.getViewport=function(b){return b.copy(Ve)},this.setViewport=function(b,D,K,$){b.isVector4?Ve.set(b.x,b.y,b.z,b.w):Ve.set(b,D,K,$),ge.viewport(re.copy(Ve).multiplyScalar(ri()).round())},this.getScissor=function(b){return b.copy(xt)},this.setScissor=function(b,D,K,$){b.isVector4?xt.set(b.x,b.y,b.z,b.w):xt.set(b,D,K,$),ge.scissor(se.copy(xt).multiplyScalar(ri()).round())},this.getScissorTest=function(){return Dt},this.setScissorTest=function(b){ge.setScissorTest(Dt=b)},this.setOpaqueSort=function(b){Oe=b},this.setTransparentSort=function(b){Gt=b},this.getClearColor=function(b){return b.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor(...arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha(...arguments)},this.clear=function(b=!0,D=!0,K=!0){let $=0;if(b){let Z=!1;if(Y!==null){let xe=Y.texture.format;Z=g.has(xe)}if(Z){let xe=Y.texture.type,Ce=p.has(xe),ve=Ae.getClearColor(),Te=Ae.getClearAlpha(),Fe=ve.r,je=ve.g,ct=ve.b;Ce?(y[0]=Fe,y[1]=je,y[2]=ct,y[3]=Te,G.clearBufferuiv(G.COLOR,0,y)):(E[0]=Fe,E[1]=je,E[2]=ct,E[3]=Te,G.clearBufferiv(G.COLOR,0,E))}else $|=G.COLOR_BUFFER_BIT}D&&($|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&($|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&G.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),H=b},this.dispose=function(){t.removeEventListener("webglcontextlost",tt,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),I!==null&&I.dispose(),Ae.dispose(),_e.dispose(),te.dispose(),Qe.dispose(),qe.dispose(),w.dispose(),ae.dispose(),X.dispose(),ye.dispose(),Me.dispose(),ie.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",um),ce.removeEventListener("sessionend",hm),Js.stop()};function tt(b){b.preventDefault(),so("WebGLRenderer: Context Lost."),z=!0}function De(){so("WebGLRenderer: Context Restored."),z=!1;let b=en.autoReset,D=me.enabled,K=me.autoUpdate,$=me.needsUpdate,Z=me.type;Xe(),en.autoReset=b,me.enabled=D,me.autoUpdate=K,me.needsUpdate=$,me.type=Z}function Se(b){We("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function st(b){let D=b.target;D.removeEventListener("dispose",st),Yt(D)}function Yt(b){_i(b),qe.remove(b)}function _i(b){let D=qe.get(b).programs;D!==void 0&&(D.forEach(function(K){ie.releaseProgram(K)}),(b.isShaderMaterial||b.isNodeMaterial)&&ie.releaseShaderCache(b))}this.renderBufferDirect=function(b,D,K,$,Z,xe){D===null&&(D=qn);let Ce=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,ve=Z_(b,D,K,$,Z);ge.setMaterial($,Ce);let Te=K.index,Fe=1;if($.wireframe===!0){if(Te=X.getWireframeAttribute(K),Te===void 0)return;Fe=2}let je=K.drawRange,ct=K.attributes.position,Le=je.start*Fe,rt=(je.start+je.count)*Fe;xe!==null&&(Le=Math.max(Le,xe.start*Fe),rt=Math.min(rt,(xe.start+xe.count)*Fe)),Te!==null?(Le=Math.max(Le,0),rt=Math.min(rt,Te.count)):ct!=null&&(Le=Math.max(Le,0),rt=Math.min(rt,ct.count));let Ht=rt-Le;if(Ht<0||Ht===1/0)return;ye.setup(Z,$,ve,K,Te);let At,Tt=ee;if(Te!==null&&(At=v.get(Te),Tt=oe,Tt.setIndex(At)),Z.isMesh)$.wireframe===!0?(ge.setLineWidth($.wireframeLinewidth*ri()),Tt.setMode(G.LINES)):Tt.setMode(G.TRIANGLES);else if(Z.isLine){let vn=$.linewidth;vn===void 0&&(vn=1),ge.setLineWidth(vn*ri()),Z.isLineSegments?Tt.setMode(G.LINES):Z.isLineLoop?Tt.setMode(G.LINE_LOOP):Tt.setMode(G.LINE_STRIP)}else Z.isPoints?Tt.setMode(G.POINTS):Z.isSprite&&Tt.setMode(G.TRIANGLES);if(Z.isBatchedMesh)if(Ut.get("WEBGL_multi_draw"))Tt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let vn=Z._multiDrawStarts,Re=Z._multiDrawCounts,In=Z._multiDrawCount,gt=Te?v.get(Te).bytesPerElement:1,Ks=qe.get($).currentProgram.getUniforms();for(let yn=0;yn<In;yn++)Ks.setValue(G,"_gl_DrawID",yn),Tt.render(vn[yn]/gt,Re[yn])}else if(Z.isInstancedMesh)Tt.renderInstances(Le,Ht,Z.count);else if(K.isInstancedBufferGeometry){let vn=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Re=Math.min(K.instanceCount,vn);Tt.renderInstances(Le,Ht,Re)}else Tt.render(Le,Ht)};function lm(b,D,K,$){H!==null&&b.isNodeMaterial&&H.setObject($,b),Vt===!0&&ne.setState(b,K,!1),b.transparent===!0&&b.side===Kn&&b.forceSinglePass===!1?(b.side=rn,b.needsUpdate=!0,Wa(b,D,$),b.side=Ns,b.needsUpdate=!0,Wa(b,D,$),b.side=Kn):Wa(b,D,$)}this.compile=function(b,D,K=null){K===null&&(K=b),H!==null&&H.renderStart(b,D,K),S=te.get(K),S.init(D),M.push(S),K.traverseVisible(function(Z){Z.isLight&&Z.layers.test(D.layers)&&(S.pushLight(Z),Z.castShadow&&S.pushShadow(Z))}),b!==K&&b.traverseVisible(function(Z){Z.isLight&&Z.layers.test(D.layers)&&(S.pushLight(Z),Z.castShadow&&S.pushShadow(Z))}),S.setupLights(),H!==null&&H.updateLights(S.state.lightsArray),ii=this.localClippingEnabled,Vt=ne.init(this.clippingPlanes,ii),Vt===!0&&ne.setGlobalState(this.clippingPlanes,D),H!==null&&me.render(S.state.shadowsArray,K,D);let $=new Set;return b.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let xe=Z.material;if(xe)if(Array.isArray(xe))for(let Ce=0;Ce<xe.length;Ce++){let ve=xe[Ce];lm(ve,K,D,Z),$.add(ve)}else lm(xe,K,D,Z),$.add(xe)}),S=M.pop(),H!==null&&H.renderEnd(),$},this.compileAsync=function(b,D,K=null){let $=this.compile(b,D,K);return new Promise(Z=>{function xe(){if($.forEach(function(Ce){let Te=qe.get(Ce).currentProgram;(Te===void 0||Te.isReady())&&$.delete(Ce)}),$.size===0){Z(b);return}setTimeout(xe,10)}Ut.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let wh=null;function Y_(b){wh&&wh(b)}function um(){Js.stop()}function hm(){Js.start()}let Js=new og;Js.setAnimationLoop(Y_),typeof self<"u"&&Js.setContext(self),this.setAnimationLoop=function(b){wh=b,ce.setAnimationLoop(b),b===null?Js.stop():Js.start()},ce.addEventListener("sessionstart",um),ce.addEventListener("sessionend",hm),this.render=function(b,D){if(D!==void 0&&D.isCamera!==!0){We("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;H!==null&&H.renderStart(b,D);let K=ce.enabled===!0&&ce.isPresenting===!0,$=I!==null&&(Y===null||K)&&I.begin(C,Y);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(D),D=ce.getCamera()),b.isScene===!0&&b.onBeforeRender(C,b,D,Y),S=te.get(b,M.length),S.init(D),S.state.textureUnits=Qe.getTextureUnits(),M.push(S),Nt.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?fn.setFromArrayCamera(D):ot.setFromProjectionMatrix(Nt,ci,D.reversedDepth),ii=this.localClippingEnabled,Vt=ne.init(this.clippingPlanes,ii),A=_e.get(b,_.length),A.init(),_.push(A),this.info.render.frame++,ce.enabled===!0&&ce.isPresenting===!0){let Ce=C.xr.getDepthSensingMesh();Ce!==null&&Ch(Ce,D,-1/0,C.sortObjects)}Ch(b,D,0,C.sortObjects),A.finish(),H!==null&&H.updateLights(S.state.lightsArray),C.sortObjects===!0&&A.sort(Oe,Gt),si=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,si&&Ae.addToRenderList(A,b),this.info.autoReset===!0&&this.info.reset(),Vt===!0&&ne.beginShadows();let Z=S.state.shadowsArray;if(me.render(Z,b,D),Vt===!0&&ne.endShadows(),($&&I.hasRenderPass())===!1){let Ce=A.opaque,ve=A.transmissive;if(S.setupLights(),D.isArrayCamera){let Te=D.cameras;if(ve.length>0)for(let Fe=0,je=Te.length;Fe<je;Fe++){let ct=Te[Fe];dm(Ce,ve,b,ct)}si&&Ae.render(b);for(let Fe=0,je=Te.length;Fe<je;Fe++){let ct=Te[Fe];fm(A,b,ct,ct.viewport)}}else ve.length>0&&dm(Ce,ve,b,D),si&&Ae.render(b),fm(A,b,D)}Y!==null&&L===0&&(Qe.updateMultisampleRenderTarget(Y),Qe.updateRenderTargetMipmap(Y)),$&&I.end(C),b.isScene===!0&&b.onAfterRender(C,b,D),ye.resetDefaultState(),V=-1,j=null,M.pop(),M.length>0?(S=M[M.length-1],Qe.setTextureUnits(S.state.textureUnits),Vt===!0&&ne.setGlobalState(C.clippingPlanes,S.state.camera)):S=null,_.pop(),_.length>0?A=_[_.length-1]:A=null,H!==null&&H.renderEnd()};function Ch(b,D,K,$){if(b.visible===!1)return;if(b.layers.test(D.layers)){if(b.isGroup)K=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(D);else if(b.isLight)S.pushLight(b),b.castShadow&&S.pushShadow(b);else if(b.isSprite){let Ce=D.isArrayCamera?fn:ot;if(!b.frustumCulled||b.intersectsFrustum(Ce)){$&&dn.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Nt);let ve=ae.update(b),Te=b.material;Te.visible&&A.push(b,ve,Te,K,dn.z,null,D)}}else if(b.isMesh||b.isLine||b.isPoints){let Ce=D.isArrayCamera?fn:ot;if(!b.frustumCulled||b.intersectsFrustum(Ce)){let ve=ae.update(b),Te=b.material;if($&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),dn.copy(b.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),dn.copy(ve.boundingSphere.center)),dn.applyMatrix4(b.matrixWorld).applyMatrix4(Nt)),Array.isArray(Te)){let Fe=ve.groups;for(let je=0,ct=Fe.length;je<ct;je++){let Le=Fe[je],rt=Te[Le.materialIndex];rt&&rt.visible&&A.push(b,ve,rt,K,dn.z,Le,D)}}else Te.visible&&A.push(b,ve,Te,K,dn.z,null,D)}}}let xe=b.children;for(let Ce=0,ve=xe.length;Ce<ve;Ce++)Ch(xe[Ce],D,K,$)}function fm(b,D,K,$){let{opaque:Z,transmissive:xe,transparent:Ce}=b;S.setupLightsView(K),Vt===!0&&ne.setGlobalState(C.clippingPlanes,K),$&&ge.viewport(re.copy($)),Z.length>0&&yc(Z,D,K),xe.length>0&&yc(xe,D,K),Ce.length>0&&yc(Ce,D,K),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function dm(b,D,K,$){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[$.id]===void 0){let Le=Ut.has("EXT_color_buffer_half_float")||Ut.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[$.id]=new Yn(1,1,{generateMipmaps:!0,type:Le?Ri:kn,minFilter:ur,samples:Math.max(4,Ot.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:lt.workingColorSpace})}let xe=S.state.transmissionRenderTarget[$.id],Ce=$.viewport||re;xe.setSize(Ce.z*C.transmissionResolutionScale,Ce.w*C.transmissionResolutionScale);let ve=C.getRenderTarget(),Te=C.getActiveCubeFace(),Fe=C.getActiveMipmapLevel();C.setRenderTarget(xe),C.getClearColor(J),le=C.getClearAlpha(),le<1&&C.setClearColor(16777215,.5),C.clear(),si&&Ae.render(K);let je=C.toneMapping;C.toneMapping=Xi;let ct=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),S.setupLightsView($),Vt===!0&&ne.setGlobalState(C.clippingPlanes,$),yc(b,K,$),Qe.updateMultisampleRenderTarget(xe),Qe.updateRenderTargetMipmap(xe),Ut.has("WEBGL_multisampled_render_to_texture")===!1){let Le=!1;for(let rt=0,Ht=D.length;rt<Ht;rt++){let At=D[rt],{object:Tt,geometry:vn,material:Re,group:In}=At;if(Re.side===Kn&&Tt.layers.test($.layers)){let gt=Re.side;Re.side=rn,Re.needsUpdate=!0,pm(Tt,K,$,vn,Re,In),Re.side=gt,Re.needsUpdate=!0,Le=!0}}Le===!0&&(Qe.updateMultisampleRenderTarget(xe),Qe.updateRenderTargetMipmap(xe))}C.setRenderTarget(ve,Te,Fe),C.setClearColor(J,le),ct!==void 0&&($.viewport=ct),C.toneMapping=je}function yc(b,D,K){let $=D.isScene===!0?D.overrideMaterial:null;for(let Z=0,xe=b.length;Z<xe;Z++){let Ce=b[Z],{object:ve,geometry:Te,group:Fe}=Ce,je=Ce.material;je.allowOverride===!0&&$!==null&&(je=$),ve.layers.test(K.layers)&&pm(ve,D,K,Te,je,Fe)}}function pm(b,D,K,$,Z,xe){H!==null&&Z.isNodeMaterial&&H.setObject(b,Z),b.onBeforeRender(C,D,K,$,Z,xe),b.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),Z.onBeforeRender(C,D,K,$,b,xe),Z.transparent===!0&&Z.side===Kn&&Z.forceSinglePass===!1?(Z.side=rn,Z.needsUpdate=!0,C.renderBufferDirect(K,D,$,Z,b,xe),Z.side=Ns,Z.needsUpdate=!0,C.renderBufferDirect(K,D,$,Z,b,xe),Z.side=Kn):C.renderBufferDirect(K,D,$,Z,b,xe),b.onAfterRender(C,D,K,$,Z,xe)}function mm(b){let D=0;for(let K of b)K.texture!==null&&D++;return D}function Wa(b,D,K){D.isScene!==!0&&(D=qn);let $=qe.get(b),Z=S.state.lights,xe=S.state.shadowsArray,Ce=Z.state.version,ve=ie.getParameters(b,Z.state,xe,D,K,S.state.lightProbeGridArray),Te=ie.getProgramCacheKey(ve),Fe=$.programs;$.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?D.environment:null,$.fog=D.fog;let je=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;$.envMap=w.get(b.envMap||$.environment,je),$.envMapRotation=$.environment!==null&&b.envMap===null?D.environmentRotation:b.envMapRotation,Fe===void 0&&(b.addEventListener("dispose",st),Fe=new Map,$.programs=Fe,$.programVariants=new Map);let ct=Fe.get(Te);if(ct!==void 0){if($.currentProgram===ct&&$.lightsStateVersion===Ce)return _m(b,ve),ct}else ve.uniforms=ie.getUniforms(b),H!==null&&b.isNodeMaterial&&H.build(b,K,ve),b.onBeforeCompile(ve,C),ct=ie.acquireProgram(ve,Te),Fe.set(Te,ct),$.uniforms=ve.uniforms;let Le=$.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Le.clippingPlanes=ne.uniform),_m(b,ve),$.needsLights=K_(b),$.lightsStateVersion=Ce,$.needsLights&&(Le.ambientLightColor.value=Z.state.ambient,Le.sunLights.value=Z.state.sun,Le.sunLightShadows.value=Z.state.sunShadow,Le.directionalLights.value=Z.state.directional,Le.directionalLightShadows.value=Z.state.directionalShadow,Le.spotLights.value=Z.state.spot,Le.spotLightShadows.value=Z.state.spotShadow,Le.rectAreaLights.value=Z.state.rectArea,Le.ltc_1.value=Z.state.rectAreaLTC1,Le.ltc_2.value=Z.state.rectAreaLTC2,Le.pointLights.value=Z.state.point,Le.pointLightShadows.value=Z.state.pointShadow,Le.hemisphereLights.value=Z.state.hemi,Le.sunShadowMatrix.value=Z.state.sunShadowMatrix,Le.sunShadowCascade.value=Z.state.sunShadowCascade,Le.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Le.spotLightMatrix.value=Z.state.spotLightMatrix,Le.spotLightMap.value=Z.state.spotLightMap,Le.pointShadowMatrix.value=Z.state.pointShadowMatrix),$.numLightProbeGrids=mm(S.state.lightProbeGridArray),$.currentProgram=ct,$.uniformsList=null,ct}function j_(b,D,K,$,Z){let xe=qe.get(b),Ce=xe.currentProgram.id+","+$+","+Z,ve=xe.programVariants.get(Ce);return ve===void 0?(ve=Wa(b,D,K),xe.programVariants.set(Ce,ve)):(xe.currentProgram=ve,xe.uniformsList=null,xe.outputColorSpace=$,xe.toneMapping=Z),ve}function gm(b){if(b.uniformsList===null){let D=b.currentProgram.getUniforms();b.uniformsList=Ta.seqWithValue(D.seq,b.uniforms)}return b.uniformsList}function _m(b,D){let K=qe.get(b);K.outputColorSpace=D.outputColorSpace,K.batching=D.batching,K.batchingColor=D.batchingColor,K.instancing=D.instancing,K.instancingColor=D.instancingColor,K.instancingMorph=D.instancingMorph,K.skinning=D.skinning,K.morphTargets=D.morphTargets,K.morphNormals=D.morphNormals,K.morphColors=D.morphColors,K.morphTargetsCount=D.morphTargetsCount,K.numClippingPlanes=D.numClippingPlanes,K.numIntersection=D.numClipIntersection,K.vertexAlphas=D.vertexAlphas,K.vertexTangents=D.vertexTangents,K.toneMapping=D.toneMapping}function Z_(b,D,K,$,Z){D.isScene!==!0&&(D=qn),Qe.resetTextureUnits();let xe=D.fog,Ce=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?D.environment:null,ve=Y===null?C.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:lt.workingColorSpace,Te=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,Fe=w.get($.envMap||Ce,Te),je=$.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,ct=!!K.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Le=!!K.morphAttributes.position,rt=!!K.morphAttributes.normal,Ht=!!K.morphAttributes.color,At=Xi;$.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(At=C.toneMapping);let Tt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,vn=Tt!==void 0?Tt.length:0,Re=qe.get($),In=S.state.lights;if(Vt===!0&&(ii===!0||b!==j)){let wt=b===j&&$.id===V;ne.setState($,b,wt)}let gt=!1,Ks=!1;$.version===Re.__version?Re.needsLights&&Re.lightsStateVersion!==In.state.version||Z.isBatchedMesh&&Re.batching===!1||!Z.isBatchedMesh&&Re.batching===!0||Z.isBatchedMesh&&Re.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Re.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Re.instancing===!1||!Z.isInstancedMesh&&Re.instancing===!0||Z.isSkinnedMesh&&Re.skinning===!1||!Z.isSkinnedMesh&&Re.skinning===!0||Z.isInstancedMesh&&Re.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Re.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Re.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Re.instancingMorph===!1&&Z.morphTexture!==null||Re.envMap!==Fe||$.fog===!0&&Re.fog!==xe||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==ne.numPlanes||Re.numIntersection!==ne.numIntersection)||Re.vertexAlphas!==je||Re.vertexTangents!==ct||Re.morphTargets!==Le||Re.morphNormals!==rt||Re.morphColors!==Ht||Re.morphTargetsCount!==vn||Re.numLightProbeGrids!==mm(S.state.lightProbeGridArray)?gt=!0:(Re.outputColorSpace!==ve||Re.toneMapping!==At)&&(Ks=!0):(gt=!0,Re.__version=$.version);let yn=Re.currentProgram;(gt===!0||Ks===!0)&&(yn=Ks===!0?j_($,D,Z,ve,At):Wa($,D,Z),H&&$.isNodeMaterial&&H.onUpdateProgram($,yn,Re));let bc=!1,Ss=!1,Qs=!1,pt=yn.getUniforms(),un=Re.uniforms;if(ge.useProgram(yn.program)&&(bc=!0,Ss=!0,Qs=!0),$.id!==V&&(V=$.id,Ss=!0),bc||j!==b){ge.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),pt.setValue(G,"projectionMatrix",b.projectionMatrix),pt.setValue(G,"viewMatrix",b.matrixWorldInverse);let tn=pt.map.cameraPosition;tn!==void 0&&tn.setValue(G,gi.setFromMatrixPosition(b.matrixWorld)),Ot.logarithmicDepthBuffer&&pt.setValue(G,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&pt.setValue(G,"isOrthographic",b.isOrthographicCamera===!0),j!==b&&(j=b,Ss=!0,Qs=!0)}if(Re.needsLights&&(In.state.sunShadowMap.length>0&&pt.setValue(G,"sunShadowMap",In.state.sunShadowMap,Qe),In.state.directionalShadowMap.length>0&&pt.setValue(G,"directionalShadowMap",In.state.directionalShadowMap,Qe),In.state.spotShadowMap.length>0&&pt.setValue(G,"spotShadowMap",In.state.spotShadowMap,Qe),In.state.pointShadowMap.length>0&&pt.setValue(G,"pointShadowMap",In.state.pointShadowMap,Qe)),Z.isSkinnedMesh){pt.setOptional(G,Z,"bindMatrix"),pt.setOptional(G,Z,"bindMatrixInverse");let wt=Z.skeleton;wt&&(wt.boneTexture===null&&wt.computeBoneTexture(),pt.setValue(G,"boneTexture",wt.boneTexture,Qe))}Z.isBatchedMesh&&(pt.setOptional(G,Z,"batchingTexture"),pt.setValue(G,"batchingTexture",Z._matricesTexture,Qe),pt.setOptional(G,Z,"batchingIdTexture"),pt.setValue(G,"batchingIdTexture",Z._indirectTexture,Qe),pt.setOptional(G,Z,"batchingColorTexture"),Z._colorsTexture!==null&&pt.setValue(G,"batchingColorTexture",Z._colorsTexture,Qe));let xi=K.morphAttributes;if((xi.position!==void 0||xi.normal!==void 0||xi.color!==void 0)&&P.update(Z,K,yn),(Ss||Re.receiveShadow!==Z.receiveShadow)&&(Re.receiveShadow=Z.receiveShadow,pt.setValue(G,"receiveShadow",Z.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&D.environment!==null&&(un.envMapIntensity.value=D.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=OM()),Ss){if(pt.setValue(G,"toneMappingExposure",C.toneMappingExposure),Re.needsLights&&J_(un,Qs),xe&&$.fog===!0&&pe.refreshFogUniforms(un,xe),pe.refreshMaterialUniforms(un,$,he,fe,S.state.transmissionRenderTarget[b.id]),Re.needsLights&&Re.numLightProbeGrids>0){let wt=T,tn=0;for(let Oi of S.state.lightProbeGridArray)Oi.texture!==null&&(wt.textures[tn]=Oi.texture,wt.min[tn]=Oi.boundingBox.min,wt.max[tn]=Oi.boundingBox.max,wt.resolution[tn]=Oi.resolution,wt.intensity[tn]=Oi.intensity,tn++);for(let Oi in wt)wt[Oi].length=tn;un.probesSH.value=wt.textures,un.probesMin.value=wt.min,un.probesMax.value=wt.max,un.probesResolution.value=wt.resolution,un.probesIntensity.value=wt.intensity}Ta.upload(G,gm(Re),un,Qe)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Ta.upload(G,gm(Re),un,Qe),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&pt.setValue(G,"center",Z.center),pt.setValue(G,"modelViewMatrix",Z.modelViewMatrix),pt.setValue(G,"normalMatrix",Z.normalMatrix),pt.setValue(G,"modelMatrix",Z.matrixWorld),$.uniformsGroups!==void 0){let wt=$.uniformsGroups;for(let tn=0,Oi=wt.length;tn<Oi;tn++){let vm=wt[tn];Me.update(vm,yn),Me.bind(vm,yn)}}return yn}function J_(b,D){b.ambientLightColor.needsUpdate=D,b.sunLights.needsUpdate=D,b.sunLightShadows.needsUpdate=D,b.directionalLights.needsUpdate=D,b.directionalLightShadows.needsUpdate=D,b.pointLights.needsUpdate=D,b.pointLightShadows.needsUpdate=D,b.spotLights.needsUpdate=D,b.spotLightShadows.needsUpdate=D,b.rectAreaLights.needsUpdate=D,b.hemisphereLights.needsUpdate=D}function K_(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(b,D,K){let $=qe.get(b);$.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),qe.get(b.texture).__webglTexture=D,qe.get(b.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:K,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,D){let K=qe.get(b);K.__webglFramebuffer=D,K.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(b,D=0,K=0){Y=b,k=D,L=K;let $=null,Z=!1,xe=!1;if(b){let ve=qe.get(b);if(ve.__useDefaultFramebuffer!==void 0){ge.bindFramebuffer(G.FRAMEBUFFER,ve.__webglFramebuffer),re.copy(b.viewport),se.copy(b.scissor),Ee=b.scissorTest,ge.viewport(re),ge.scissor(se),ge.setScissorTest(Ee),V=-1;return}else if(ve.__webglFramebuffer===void 0)Qe.setupRenderTarget(b);else if(ve.__hasExternalTextures)Qe.rebindTextures(b,qe.get(b.texture).__webglTexture,qe.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let je=b.depthTexture;if(ve.__boundDepthTexture!==je){if(je!==null&&qe.has(je)&&(b.width!==je.image.width||b.height!==je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qe.setupDepthRenderbuffer(b)}}let Te=b.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(xe=!0);let Fe=qe.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Fe[D])?$=Fe[D][K]:$=Fe[D],Z=!0):b.samples>0&&Qe.useMultisampledRTT(b)===!1?$=qe.get(b).__webglMultisampledFramebuffer:Array.isArray(Fe)?$=Fe[K]:$=Fe,re.copy(b.viewport),se.copy(b.scissor),Ee=b.scissorTest}else re.copy(Ve).multiplyScalar(he).round(),se.copy(xt).multiplyScalar(he).round(),Ee=Dt;if(K!==0&&($=N),ge.bindFramebuffer(G.FRAMEBUFFER,$)&&ge.drawBuffers(b,$),ge.viewport(re),ge.scissor(se),ge.setScissorTest(Ee),Z){let ve=qe.get(b.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+D,ve.__webglTexture,K)}else if(xe){let ve=D;for(let Te=0;Te<b.textures.length;Te++){let Fe=qe.get(b.textures[Te]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Te,Fe.__webglTexture,K,ve)}}else if(b!==null&&K!==0){let ve=qe.get(b.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,ve.__webglTexture,K)}V=-1};function xm(b){let D=qe.get(b);return(D.__readFormat!==b.format||D.__readType!==b.type)&&(D.__readFormat=b.format,D.__readType=b.type,D.__formatReadable=Ot.textureFormatReadable(b.format),D.__typeReadable=Ot.textureTypeReadable(b.type)),D}this.readRenderTargetPixels=function(b,D,K,$,Z,xe,Ce,ve=0){if(!(b&&b.isWebGLRenderTarget)){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=qe.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ce!==void 0&&(Te=Te[Ce]),Array.isArray(Te)&&(Te=Te[0]),Te){let Fe=ge.getBoundFramebuffer(G.READ_FRAMEBUFFER);ge.bindFramebuffer(G.READ_FRAMEBUFFER,Te);try{let je=b.textures[ve],ct=je.format,Le=je.type;b.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+ve);let rt=xm(je);if(rt.__formatReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(rt.__typeReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=b.width-$&&K>=0&&K<=b.height-Z&&G.readPixels(D,K,$,Z,de.convert(ct),de.convert(Le),xe)}finally{ge.bindFramebuffer(G.READ_FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(b,D,K,$,Z,xe,Ce,ve=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=qe.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ce!==void 0&&(Te=Te[Ce]),Array.isArray(Te)&&(Te=Te[0]),Te)if(D>=0&&D<=b.width-$&&K>=0&&K<=b.height-Z){let Fe=ge.getBoundFramebuffer(G.READ_FRAMEBUFFER);ge.bindFramebuffer(G.READ_FRAMEBUFFER,Te);let je=b.textures[ve],ct=je.format,Le=je.type;b.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+ve);let rt=xm(je);if(rt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(rt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ht=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Ht),G.bufferData(G.PIXEL_PACK_BUFFER,xe.byteLength,G.STREAM_READ),G.readPixels(D,K,$,Z,de.convert(ct),de.convert(Le),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),ge.bindFramebuffer(G.READ_FRAMEBUFFER,Fe);let At=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await L0(G,At,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Ht),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,xe),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(Ht),G.deleteSync(At),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,D=null,K=0){let $=Math.pow(2,-K),Z=Math.floor(b.image.width*$),xe=Math.floor(b.image.height*$),Ce=D!==null?D.x:0,ve=D!==null?D.y:0;Qe.setTexture2D(b,0),ge.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,K,0,0,Ce,ve,Z,xe),ge.unbindTexture()},this.copyTextureToTexture=function(b,D,K=null,$=null,Z=0,xe=0){let Ce,ve,Te,Fe,je,ct,Le,rt,Ht,At=b.isCompressedTexture?b.mipmaps[xe]:b.image;if(K!==null)Ce=K.max.x-K.min.x,ve=K.max.y-K.min.y,Te=K.isBox3?K.max.z-K.min.z:1,Fe=K.min.x,je=K.min.y,ct=K.isBox3?K.min.z:0;else{let pt=Math.pow(2,-Z);Ce=Math.floor(b.width*pt),ve=Math.floor(b.height*pt),b.isDataArrayTexture?Te=At.depth:b.isData3DTexture?Te=Math.floor(At.depth*pt):Te=1,Fe=0,je=0,ct=0}$!==null?(Le=$.x,rt=$.y,Ht=$.z):(Le=0,rt=0,Ht=0);let Tt=de.convert(D.format),vn=de.convert(D.type),Re;D.isData3DTexture?(Qe.setTexture3D(D,0),Re=G.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Qe.setTexture2DArray(D,0),Re=G.TEXTURE_2D_ARRAY):(Qe.setTexture2D(D,0),Re=G.TEXTURE_2D),ge.activeTexture(G.TEXTURE0),ge.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,D.flipY),ge.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),ge.pixelStorei(G.UNPACK_ALIGNMENT,D.unpackAlignment);let In=ge.getParameter(G.UNPACK_ROW_LENGTH),gt=ge.getParameter(G.UNPACK_IMAGE_HEIGHT),Ks=ge.getParameter(G.UNPACK_SKIP_PIXELS),yn=ge.getParameter(G.UNPACK_SKIP_ROWS),bc=ge.getParameter(G.UNPACK_SKIP_IMAGES);ge.pixelStorei(G.UNPACK_ROW_LENGTH,At.width),ge.pixelStorei(G.UNPACK_IMAGE_HEIGHT,At.height),ge.pixelStorei(G.UNPACK_SKIP_PIXELS,Fe),ge.pixelStorei(G.UNPACK_SKIP_ROWS,je),ge.pixelStorei(G.UNPACK_SKIP_IMAGES,ct);let Ss=b.isDataArrayTexture||b.isData3DTexture,Qs=D.isDataArrayTexture||D.isData3DTexture;if(b.isDepthTexture){let pt=qe.get(b),un=qe.get(D),xi=qe.get(pt.__renderTarget),wt=qe.get(un.__renderTarget);ge.bindFramebuffer(G.READ_FRAMEBUFFER,xi.__webglFramebuffer),ge.bindFramebuffer(G.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let tn=0;tn<Te;tn++)Ss&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,qe.get(b).__webglTexture,Z,ct+tn),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,qe.get(D).__webglTexture,xe,Ht+tn)),G.blitFramebuffer(Fe,je,Fe+Ce,je+ve,Le,rt,Le+Ce,rt+ve,G.DEPTH_BUFFER_BIT,G.NEAREST);ge.bindFramebuffer(G.READ_FRAMEBUFFER,null),ge.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(Z!==0||b.isRenderTargetTexture||qe.has(b)){let pt=qe.get(b),un=qe.get(D);ge.bindFramebuffer(G.READ_FRAMEBUFFER,W),ge.bindFramebuffer(G.DRAW_FRAMEBUFFER,U);for(let xi=0;xi<Te;xi++)Ss?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,pt.__webglTexture,Z,ct+xi):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,pt.__webglTexture,Z),Qs?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,un.__webglTexture,xe,Ht+xi):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,un.__webglTexture,xe),Z!==0?G.blitFramebuffer(Fe,je,Fe+Ce,je+ve,Le,rt,Le+Ce,rt+ve,G.COLOR_BUFFER_BIT,G.NEAREST):Qs?G.copyTexSubImage3D(Re,xe,Le,rt,Ht+xi,Fe,je,Ce,ve):G.copyTexSubImage2D(Re,xe,Le,rt,Fe,je,Ce,ve);ge.bindFramebuffer(G.READ_FRAMEBUFFER,null),ge.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Qs?b.isDataTexture||b.isData3DTexture?G.texSubImage3D(Re,xe,Le,rt,Ht,Ce,ve,Te,Tt,vn,At.data):D.isCompressedArrayTexture?G.compressedTexSubImage3D(Re,xe,Le,rt,Ht,At.width,At.height,Te,Tt,At.data):G.texSubImage3D(Re,xe,Le,rt,Ht,Ce,ve,Te,Tt,vn,At):b.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,xe,Le,rt,Ce,ve,Tt,vn,At.data):b.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,xe,Le,rt,At.width,At.height,Tt,At.data):G.texSubImage2D(G.TEXTURE_2D,xe,Le,rt,Ce,ve,Tt,vn,At);ge.pixelStorei(G.UNPACK_ROW_LENGTH,In),ge.pixelStorei(G.UNPACK_IMAGE_HEIGHT,gt),ge.pixelStorei(G.UNPACK_SKIP_PIXELS,Ks),ge.pixelStorei(G.UNPACK_SKIP_ROWS,yn),ge.pixelStorei(G.UNPACK_SKIP_IMAGES,bc),xe===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&G.generateMipmap(Re),ge.unbindTexture()},this.initRenderTarget=function(b){qe.get(b).__webglFramebuffer===void 0&&Qe.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Qe.setTextureCube(b,0):b.isData3DTexture?Qe.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Qe.setTexture2DArray(b,0):Qe.setTexture2D(b,0),ge.unbindTexture()},this.resetState=function(){k=0,L=0,Y=null,ge.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}};function vg(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},c=n[0].morphTargetsRelative,o=new sn;o.morphTargetsRelative=c;let l=0;for(let u=0;u<n.length;++u){let f=n[u],h=0,d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in f.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(f.attributes[m]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(c!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in f.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[m].length!==n[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(f.morphAttributes[m]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;o.addGroup(l,m,u),l+=m}}if(t){let u=0,f=[];for(let h=0;h<n.length;++h){let d=n[h].index;for(let m=0;m<d.count;++m)f.push(d.getX(m)+u);u+=n[h].attributes.position.count}o.setIndex(f)}for(let u in r){let f=xg(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;o.setAttribute(u,f)}for(let u in a){let f=a[u][0].length;if(f!==0){o.morphAttributes=o.morphAttributes||{},o.morphAttributes[u]=[];for(let h=0;h<f;++h){let d=[];for(let x=0;x<a[u].length;++x)d.push(a[u][x][h]);let m=xg(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;o.morphAttributes[u].push(m)}}}return o}function xg(n){let e,t,i,s=-1,r=0;for(let l=0;l<n.length;++l){let u=n[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=u.isInterleavedBufferAttribute?On:u.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let a=new e(r),c=new nn(a,t,i),o=0;for(let l=0;l<n.length;++l){let u=n[l];if(u.isInterleavedBufferAttribute){let f=o/t;for(let h=0,d=u.count;h<d;h++)for(let m=0;m<t;m++){let x=u.getComponent(h,m);c.setComponent(h+f,m,x)}}else a.set(u.array,o);o+=u.count*t}return s!==void 0&&(c.gpuType=s),c}var FM=new Float64Array(1),jA=new Int32Array(FM.buffer);var Fo=new F;function hi(n,e,t,i,s,r){let a=2*Math.PI*s/4,c=Math.max(r-2*s,0),o=Math.PI/4;Fo.copy(e),Fo[i]=0,Fo.normalize();let l=.5*a/(a+c),u=1-Fo.angleTo(n)/o;return Math.sign(Fo[t])===1?u*l:c/(a+c)+l+l*(1-u)}var Eu=class n extends Ps{constructor(e=1,t=1,i=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},a===1)return;let c=this.toNonIndexed();this.index=null,this.attributes.position=c.attributes.position,this.attributes.normal=c.attributes.normal,this.attributes.uv=c.attributes.uv;let o=new F,l=new F,u=new F(e,t,i).divideScalar(2).subScalar(r),f=this.attributes.position.array,h=this.attributes.normal.array,d=this.attributes.uv.array,m=f.length/6,x=new F,g=.5/a;for(let p=0,y=0;p<f.length;p+=3,y+=2)switch(o.fromArray(f,p),l.copy(o),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),f[p+0]=u.x*Math.sign(o.x)+l.x*r,f[p+1]=u.y*Math.sign(o.y)+l.y*r,f[p+2]=u.z*Math.sign(o.z)+l.z*r,h[p+0]=l.x,h[p+1]=l.y,h[p+2]=l.z,Math.floor(p/m)){case 0:x.set(1,0,0),d[y+0]=hi(x,l,"z","y",r,i),d[y+1]=1-hi(x,l,"y","z",r,t);break;case 1:x.set(-1,0,0),d[y+0]=1-hi(x,l,"z","y",r,i),d[y+1]=1-hi(x,l,"y","z",r,t);break;case 2:x.set(0,1,0),d[y+0]=1-hi(x,l,"x","z",r,e),d[y+1]=hi(x,l,"z","x",r,i);break;case 3:x.set(0,-1,0),d[y+0]=1-hi(x,l,"x","z",r,e),d[y+1]=1-hi(x,l,"z","x",r,i);break;case 4:x.set(0,0,1),d[y+0]=1-hi(x,l,"x","y",r,e),d[y+1]=1-hi(x,l,"y","x",r,t);break;case 5:x.set(0,0,-1),d[y+0]=hi(x,l,"x","y",r,e),d[y+1]=1-hi(x,l,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var Au=new rr(new Uint8Array([120,190,255,255]),4,1,Sa);Au.minFilter=Au.magFilter=Rt;Au.needsUpdate=!0;var Qn=new yo({vertexColors:!0,gradientMap:Au}),Ii=new Sn({vertexColors:!0}),td=new Sn({color:"#2a2140",side:rn});td.onBeforeCompile=n=>{n.vertexShader=n.vertexShader.replace("#include <begin_vertex>","vec3 transformed = position + normalize(normal) * .022;")};var nd=td.clone();nd.onBeforeCompile=n=>{n.vertexShader=n.vertexShader.replace("#include <begin_vertex>","vec3 transformed = position + normalize(normal) * .014;")};nd.customProgramCacheKey=()=>"fino";var BM=new us(1,20,14),zM=new us(1,12,8),kM=new ar(1,1,14,3),GM=new Wi(1,1,1,14),VM=new mo(1,0),HM=new _o(1,0),WM=new vo(1,.3,8,18),qM={b:new Eu(1,1,1,2,.06),p:new Wi(.001,.72,1,4,1).rotateY(Math.PI/4),k:new Wi(.68,1,1,16),e:BM,s:zM,c:kM,l:GM,r:VM,o:HM,t:WM},XM=new ht,$M=new li,YM=new Ti;function Pt(n){return vg(n.map(([e,t,i=0,s=0,r=0,a=1,c=a,o=a,l=0,u=0,f=0])=>{let h=qM[e].clone();h.index&&(h=h.toNonIndexed()),h.deleteAttribute("uv"),(e==="r"||e==="o")&&h.computeVertexNormals(),h.applyMatrix4(XM.compose(new F(i,s,r),$M.setFromEuler(YM.set(l,u,f)),new F(a,c,o)));let d=new $e(t),m=h.attributes.position.count,x=new Float32Array(m*3);for(let g=0;g<m;g++)x[g*3]=d.r,x[g*3+1]=d.g,x[g*3+2]=d.b;return h.setAttribute("color",new nn(x,3)),h}))}var Ue=n=>[n(1),n(-1)].flat(),Ft=(n,e,t,i=.07,s="#2a2140")=>Ue(r=>[["s","#ffffff",n*r,e,t,i*1.25,i*1.5,i*.8],["s",s,n*r*.97,e-.005,t+i*.5,i*.85,i*1.12,i*.6],["s","#ffffff",n*r*.97+i*.3,e+i*.5,t+i*1,i*.32]]),Zi=(n,e,t,i,s=.06)=>Ue(r=>[["s",i,n*r,e,t,s,s*.7,s*.5]]),jM={chivasca(n){return{alt:1,cuerpo:{p:[0,.42,0],g:[["e",n.a,0,0,0,.27,.25,.36],["e",n.b,0,-.07,.05,.2,.19,.3],["c",n.b,0,-.02,.32,.12,.26,.1,Math.PI,0,0]]},cabeza:{p:[0,.72,.3],g:[["e",n.a,0,.04,0,.25,.24,.24],["e",n.b,0,-.05,.17,.14,.11,.12],["s","#2a2140",0,-.015,.285,.035,.025,.02],...Ft(.125,.07,.2,.06),...Zi(.18,-.03,.17,"#ff9d7a"),...Ue(e=>[["e",n.a,.27*e,.06,-.04,.14,.055,.08,0,0,-.35*e],["c","#7a4632",.11*e,.3,-.02,.06,.2,.06,-.3,0,-.25*e]]),["c",n.b,0,-.2,.15,.05,.16,.05,Math.PI+.2]],b:Ue(e=>[["c","#ff8a1f",.15*e,.47,-.08,.075,.24,.075,-.2,0,-.2*e],["c","#ffe27a",.148*e,.43,-.06,.045,.15,.05,-.2,0,-.2*e]])},cola:{p:[0,.56,-.34],g:[["e",n.b,0,.04,-.03,.07,.1,.07]],b:[["c","#ff8a1f",0,.17,-.05,.06,.16,.06]]},...Bo(.14,.2,.3,.068,n.a,"#5b3324")}},cabrascua(n){return{alt:1.5,cuerpo:{p:[0,.78,0],g:[["e",n.a,0,0,0,.34,.34,.52],["e",n.b,0,.02,.34,.3,.36,.26],...[0,1,2,3,4].map(e=>["c",n.b,Math.sin(e*1.26)*.16,-.18+Math.cos(e*1.26)*.06,.42,.09,.3,.09,Math.PI+.15])]},cabeza:{p:[0,1.22,.5],g:[["l",n.a,0,-.14,-.1,.15,.36,.15,.5],["e",n.a,0,.06,0,.23,.22,.25],["e",n.b,0,-.04,.22,.13,.11,.16],["s","#2a2140",0,0,.37,.04,.03,.02],...Ft(.125,.1,.19,.05,"#a3260f"),...Ue(e=>[["e",n.a,.27*e,.06,-.06,.15,.05,.08,0,0,-.4*e],["c","#5b3324",.13*e,.3,-.08,.08,.26,.08,-.5,0,-.35*e],["c","#5b3324",.26*e,.46,-.24,.065,.28,.065,-1.2,0,-.5*e],["s",n.b,.12*e,.19,.13,.07,.03,.05,0,0,-.4*e]])],b:Ue(e=>[["c","#ff7a1a",.34*e,.62,-.38,.1,.34,.1,-.5,0,-.2*e],["c","#ffe27a",.335*e,.57,-.36,.06,.22,.07,-.5,0,-.2*e]])},lomo:{p:[0,1.06,0],g:[["s",n.b,0,0,0,.12,.07,.4]],b:[-.28,-.08,.12].map((e,t)=>["c",t%2?"#ffb02e":"#ff7a1a",0,.12,e,.08,.3-t*.03,.1,-.4])},cola:{p:[0,.95,-.5],g:[],b:[["c","#ff7a1a",0,.12,-.1,.1,.42,.1,-.9],["c","#ffe27a",0,.08,-.06,.06,.26,.07,-.9]]},...Bo(.2,.34,.6,.085,n.a,"#3d2219")}},narvito(n){return{alt:.9,cuerpo:{p:[0,.3,0],g:[["e",n.a,0,0,0,.32,.28,.42],["e",n.b,0,-.07,.08,.27,.22,.37],...[[.12,.22,-.1],[-.1,.2,-.22],[.02,.26,.05]].map(e=>["s",n.c,...e,.05,.025,.05])]},cabeza:{p:[0,.5,.3],g:[["e",n.a,0,.05,.02,.29,.27,.27],["e",n.b,0,-.05,.17,.17,.12,.14],["s","#2a2140",0,0,.3,.04,.028,.025],...Ft(.145,.09,.22,.065),...Zi(.2,-.02,.2,"#ff9fb0"),["c","#fff3cf",0,.42,.12,.05,.34,.05,.35],["t","#f2c14e",0,.33,.085,.05,.05,.05,Math.PI/2+.35],["t","#f2c14e",0,.42,.118,.038,.038,.04,Math.PI/2+.35]]},aletaI:{p:[.27,.26,.12],g:[["e",n.c,.14,-.05,.02,.19,.045,.11,0,-.3,-.35]]},aletaD:{p:[-.27,.26,.12],g:[["e",n.c,-.14,-.05,.02,.19,.045,.11,0,.3,.35]]},cola:{p:[0,.26,-.38],g:[["e",n.a,0,0,-.06,.13,.1,.17],...Ue(e=>[["e",n.c,.13*e,.03,-.24,.17,.035,.09,0,.6*e,0]])]}}},narvalor(n){return{alt:1.4,cuerpo:{p:[0,.58,0],g:[["e",n.a,0,0,0,.52,.48,.72],["e",n.b,0,-.12,.1,.45,.38,.64],...[[.2,.38,-.2],[-.2,.36,-.3],[.02,.46,0],[-.24,.34,.1],[.26,.34,.12]].map(e=>["s",n.c,...e,.08,.035,.08]),["c",n.c,0,.56,-.22,.07,.36,.2,-.5]]},cabeza:{p:[0,.95,.55],g:[["e",n.a,0,.04,.02,.38,.34,.36],["e",n.b,0,-.08,.22,.25,.16,.2],["s","#2a2140",0,0,.42,.05,.03,.03],...Ft(.2,.1,.28,.06,"#123a7a"),...Ue(e=>[["c","#fffdf4",.1*e,-.2,.32,.035,.16,.035,Math.PI],["s",n.c,.2*e,.24,.24,.1,.035,.05,0,0,-.35*e]]),["c","#fff3cf",0,.68,.28,.075,.72,.075,.45],...[.4,.54,.68,.82].map((e,t)=>["t","#f2c14e",0,e,.155+(e-.4)*.48,.07-t*.012,.07-t*.012,.06,Math.PI/2+.45])]},aletaI:{p:[.46,.5,.25],g:[["e",n.c,.26,-.1,.02,.34,.07,.18,0,-.3,-.35]]},aletaD:{p:[-.46,.5,.25],g:[["e",n.c,-.26,-.1,.02,.34,.07,.18,0,.3,.35]]},cola:{p:[0,.5,-.64],g:[["e",n.a,0,0,-.12,.22,.18,.3],...Ue(e=>[["e",n.c,.23*e,.06,-.46,.3,.055,.15,0,.6*e,0]])]}}},musgopo(n){return{alt:.95,cuerpo:{p:[0,.34,0],g:[["e",n.a,0,0,0,.3,.3,.3],["e",n.b,0,-.04,.08,.22,.23,.24]]},cabeza:{p:[0,.62,.06],g:[["e",n.a,0,.02,0,.27,.23,.25],["c","#f0a4a0",0,-.02,.29,.07,.16,.06,Math.PI/2],["s","#e0707a",0,-.02,.37,.045],...Ft(.12,.05,.2,.05),...Zi(.18,-.05,.17,"#e98f7e"),["e",n.c,0,.16,-.02,.29,.13,.28],...[0,1,2,3,4,5,6].map(e=>["s",e%2?n.c:n.d,Math.sin(e*.9)*.22,.1,Math.cos(e*.9)*.21-.02,.09,.07,.09]),["l",n.d,0,.32,-.02,.015,.12,.015],...[0,1,2,3,4].map(e=>["s","#ffd1e3",Math.sin(e*1.257)*.07,.4,Math.cos(e*1.257)*.07-.02,.05,.025,.05]),["s","#ffc83d",0,.415,-.02,.04]]},manoI:{p:[.26,.4,.1],g:[["e",n.a,.07,-.08,.05,.07,.12,.07,-.4,0,.5],...[-1,0,1].map(e=>["c","#fff3cf",.11+e*.03,-.19,.11,.018,.09,.018,2.6])]},manoD:{p:[-.26,.4,.1],g:[["e",n.a,-.07,-.08,.05,.07,.12,.07,-.4,0,-.5],...[-1,0,1].map(e=>["c","#fff3cf",-.11+e*.03,-.19,.11,.018,.09,.018,2.6])]},pataI:{p:[.14,.12,.02],g:[["e",n.a,0,-.06,.06,.09,.06,.14]]},pataD:{p:[-.14,.12,.02],g:[["e",n.a,0,-.06,.06,.09,.06,.14]]},cola:{p:[0,.2,-.28],g:[["e",n.b,0,0,-.05,.05,.05,.1]]}}},musgoran(n){return{alt:1.5,cuerpo:{p:[0,.62,0],g:[["e",n.a,0,0,0,.55,.46,.62],["e",n.b,0,-.12,.12,.44,.34,.55],["e",n.c,0,.22,-.08,.56,.34,.56],...Array.from({length:12},(e,t)=>["s",t%3?n.c:n.d,Math.sin(t*.524)*.5,.14,Math.cos(t*.524)*.5-.08,.14,.1,.14]),["l","#7a5236",.05,.68,-.14,.05,.36,.05,0,0,-.1],["e",n.d,.08,.96,-.14,.26,.2,.26],["e",n.c,-.1,.88,-.06,.17,.13,.17],...[[.3,.5,.1],[-.28,.5,-.2],[-.2,.52,.2]].flatMap(([e,t,i])=>[["s","#ffd1e3",e,t,i,.08,.05,.08],["s","#ffc83d",e,t+.045,i,.035]])]},cabeza:{p:[0,.62,.56],g:[["e",n.a,0,.02,.04,.32,.28,.3],["c","#f0a4a0",0,-.04,.4,.1,.24,.09,Math.PI/2],["s","#e0707a",0,-.04,.52,.065],...Ft(.15,.09,.27,.05,"#1f5a2a"),["e",n.c,0,.22,0,.28,.1,.24],...Ue(e=>[["s",n.d,.14*e,.19,.25,.1,.04,.05,0,0,-.35*e]])]},...Bo(.36,.34,.32,.13,n.a,"#fff3cf")}},zumbix(n){return{alt:1.05,vuela:.35,cuerpo:{p:[0,.4,0],g:[["e",n.a,0,0,0,.2,.2,.22],["e",n.b,0,-.03,.08,.15,.15,.16],...Ue(e=>[-.05,.06].map(t=>["s","#4a3a20",.16*e,-.14,t,.025,.07,.025,0,0,.4*e]))]},cabeza:{p:[0,.58,.16],g:[["e",n.a,0,0,0,.2,.18,.18],...Ft(.11,.02,.13,.075),...Zi(.13,-.07,.13,"#ff9d5c",.04),...Ue(e=>[["l","#4a3a20",.08*e,.22,.02,.012,.16,.012,.2,0,-.3*e]])],b:Ue(e=>[["s","#fff07a",.11*e,.31,.04,.04]])},cola:{p:[0,.38,-.2],g:[["l","#8f96a3",0,0,-.03,.1,.07,.1,Math.PI/2],["l","#6d7482",0,0,-.08,.11,.03,.11,Math.PI/2]],b:[["e","#fff07a",0,0,-.22,.14,.14,.17],["s","#ffffff",.04,.05,-.24,.06]]},...mr(.1,.55,0,.3,.13,"#d9f6ff")}},zumbarion(n){return{alt:1.6,vuela:.5,cuerpo:{p:[0,.7,0],g:[["e",n.a,0,0,0,.3,.32,.32],["e",n.b,0,-.05,.12,.22,.24,.22],["t","#4a3a20",0,-.02,0,.27,.29,.12],...Ue(e=>[["c",n.b,.3*e,.18,0,.1,.26,.1,0,0,-.9*e],["l","#4a3a20",.3*e,-.2,.14,.04,.3,.04,-.4,0,.4*e],["c","#4a3a20",.37*e,-.4,.24,.05,.2,.05,2.5]])]},cabeza:{p:[0,1.06,.16],g:[["e",n.a,0,0,0,.24,.22,.22],...Ft(.14,.02,.16,.07,"#8a3b00"),["c",n.b,0,.28,.06,.06,.34,.08,.5],...Ue(e=>[["l","#4a3a20",.12*e,.26,0,.016,.24,.016,0,0,-.5*e],["s","#4a3a20",.13*e,.13,.19,.09,.03,.04,0,0,-.4*e]])],b:Ue(e=>[["s","#fff07a",.19*e,.4,0,.055]])},cola:{p:[0,.56,-.26],g:[["e",n.a,0,-.04,-.08,.16,.16,.2],["l","#6d7482",0,-.1,-.22,.16,.08,.16,1.2]],b:[["e","#fff07a",0,-.18,-.42,.21,.2,.25],["s","#ffffff",.07,-.1,-.46,.08],["o","#ffb400",0,-.28,-.68,.06,.2,.06,1.2]]},...mr(.16,.92,-.05,.56,.2,"#c5eeff"),...ZM(.16,.74,-.08,.42,.15,"#c5eeff")}},plumeta(n){return{alt:.85,salta:1,cuerpo:{p:[0,.36,0],g:[["e",n.a,0,0,0,.31,.3,.3],["e",n.b,0,-.06,.1,.23,.22,.23],...Ft(.12,.08,.25,.055),...Zi(.2,0,.22,"#ff9fb0"),["c","#ffb02e",0,.02,.33,.055,.12,.045,Math.PI/2],...[-1,0,1].map(e=>["c",n.c,e*.05,.34,-.02-Math.abs(e)*.03,.035,.2,.035,-.5,0,-e*.5])]},alaI:{p:[.28,.42,0],g:[["e",n.c,.06,-.08,-.03,.06,.16,.13,0,0,.3]]},alaD:{p:[-.28,.42,0],g:[["e",n.c,-.06,-.08,-.03,.06,.16,.13,0,0,-.3]]},cola:{p:[0,.34,-.28],g:[-1,0,1].map(e=>["e",n.c,e*.06,.05,-.08,.04,.03,.13,.5,e*-.4])},pataI:{p:[.1,.1,0],g:[["l","#ffb02e",0,-.03,0,.018,.1,.018],["e","#ffb02e",0,-.08,.04,.05,.02,.07]]},pataD:{p:[-.1,.1,0],g:[["l","#ffb02e",0,-.03,0,.018,.1,.018],["e","#ffb02e",0,-.08,.04,.05,.02,.07]]}}},vendavala(n){return{alt:1.5,vuela:.45,cuerpo:{p:[0,.72,0],g:[["e",n.a,0,0,0,.3,.3,.46,-.25],["e",n.b,0,-.06,.12,.24,.24,.36,-.25],...Ue(e=>[["l","#ffb02e",.11*e,-.32,-.06,.025,.18,.025],["c","#ffb02e",.11*e,-.42,0,.06,.16,.04,1.9]])]},cabeza:{p:[0,1.08,.32],g:[["e",n.a,0,0,0,.23,.22,.23],["e",n.b,0,-.05,.06,.19,.16,.19],...Ft(.12,.04,.17,.05,"#0f5a55"),["c","#ffb02e",0,-.02,.3,.075,.24,.065,Math.PI/2+.15],...Ue(e=>[["s",n.c,.12*e,.13,.16,.08,.03,.05,0,0,-.4*e]]),...[-1,0,1].map(e=>["c",n.c,e*.07,.26,-.14,.05,.42,.05,-1,0,-e*.3])]},...mr(.24,.82,0,.74,.28,n.c,n.a),cola:{p:[0,.62,-.42],g:[-1,0,1].map(e=>["e",e?n.c:n.a,e*.13,0,-.3,.08,.03,.36,-.1,e*-.35])}}},guijo(n){return{alt:.85,cuerpo:{p:[0,.4,0],g:[["r",n.a,0,0,0,.34,.32,.32,.3,.4],["r",n.b,.2,.2,-.1,.15,.13,.15,1],["r",n.b,-.22,.12,-.12,.13,.13,.13,.4],...Ft(.12,.05,.28,.06),["s",n.d,-.08,.3,.02,.16,.05,.14],["s",n.d,.1,.29,-.06,.1,.04,.1],...Zi(.2,-.06,.26,"#e6a07c",.045)]},manoI:{p:[.34,.36,.04],g:[["r",n.b,.06,-.06,.02,.11]]},manoD:{p:[-.34,.36,.04],g:[["r",n.b,-.06,-.06,.02,.11]]},pataI:{p:[.15,.14,0],g:[["r",n.b,0,-.04,.03,.11,.1,.13]]},pataD:{p:[-.15,.14,0],g:[["r",n.b,0,-.04,.03,.11,.1,.13]]}}},penazor(n){return{alt:1.55,cuerpo:{p:[0,.86,0],g:[["r",n.a,0,0,0,.56,.5,.46,.3,.4],["r",n.b,.44,.26,-.04,.26,.24,.26,1],["r",n.b,-.44,.26,-.04,.26,.24,.26,.4],["r",n.b,0,-.3,.06,.36,.24,.32],["s",n.d,.1,.43,.1,.28,.07,.2],["s",n.d,-.42,.47,0,.18,.05,.16]],b:[[0,.55,-.3,.16,.46],[.26,.45,-.36,.11,.32],[-.26,.42,-.36,.12,.36],[.08,.22,-.5,.1,.28]].map(([e,t,i,s,r],a)=>["o",a%2?"#9df0ff":"#5fd6f2",e,t,i,s,r,s,-.5,a,e*-.9])},cabeza:{p:[0,1.12,.4],g:[["r",n.a,0,0,0,.26,.22,.24,.2,.5],["r",n.b,0,-.13,.08,.22,.1,.18],...Ft(.11,.02,.2,.045,"#0c6e8a"),...Ue(e=>[["r",n.b,.11*e,.11,.19,.1,.04,.07,0,0,-.3*e]])]},manoI:{p:[.62,.98,.06],g:[["r",n.a,.06,-.24,.04,.15,.24,.15],["r",n.b,.08,-.56,.1,.23,.22,.23]]},manoD:{p:[-.62,.98,.06],g:[["r",n.a,-.06,-.24,.04,.15,.24,.15],["r",n.b,-.08,-.56,.1,.23,.22,.23]]},pataI:{p:[.25,.42,0],g:[["r",n.b,0,-.22,.04,.2,.24,.22]]},pataD:{p:[-.25,.42,0],g:[["r",n.b,0,-.22,.04,.2,.24,.22]]}}},medulina(n){return{alt:1.15,vuela:.45,flota:1,cuerpo:{p:[0,.56,0],g:[["e",n.a,0,.06,0,.34,.26,.34],["e",n.b,0,-.06,0,.3,.12,.3],...Array.from({length:8},(e,t)=>["s",n.c,Math.sin(t*.785)*.29,-.06,Math.cos(t*.785)*.29,.09,.07,.09]),...Ft(.12,.02,.3,.055),...Zi(.2,-.06,.28,"#ff9fd0",.045)],b:[[0,.32,.04,.06],[.16,.26,-.06,.04],[-.16,.26,-.04,.045]].map(([e,t,i,s])=>["s","#ffe9a8",e,t,i,s,s*.6,s])},...Object.fromEntries([0,1,2,3,4].map(e=>["tent"+e,{p:[Math.sin(e*1.257)*.17,.44,Math.cos(e*1.257)*.17],g:[["c",e%2?n.c:n.b,0,-.17,0,.05,.36,.05,Math.PI]]}]))}},tiznito(n){return{alt:.95,vuela:.25,cuerpo:{p:[0,.42,0],g:[["e",n.a,0,0,0,.28,.27,.27],...Array.from({length:16},(e,t)=>{let i=1-(t+.5)/8,s=Math.sqrt(1-i*i),r=t*2.4;return Math.cos(r)*s>.55&&Math.abs(i)<.6?["s",n.a,0,0,0,.1]:["c",n.b,Math.sin(r)*s*.28,i*.28,Math.cos(r)*s*.28,.08,.2,.08,Math.acos(i)*Math.cos(r),0,-Math.acos(i)*Math.sin(r)]}),...Ft(.11,.04,.24,.07,"#d8300c"),...Ue(e=>[["s","#120c1c",.12*e,.16,.25,.09,.03,.04,0,0,.45*e]]),["s","#ff8a1f",0,-.1,.25,.08,.035,.04],...Ue(e=>[["c","#fff",.035*e,-.09,.285,.014,.04,.014,Math.PI]])],b:[["c","#ff7a1a",0,.4,-.02,.13,.36,.13,-.2],["c","#ffe27a",0,.35,.02,.08,.24,.08,-.2]]},manoI:{p:[.32,.3,.1],g:[["s",n.b,.03,0,0,.07]]},manoD:{p:[-.32,.3,.1],g:[["s",n.b,-.03,0,0,.07]]}}},rescoldron(n){return{alt:2.1,vuela:.12,cuerpo:{p:[0,1.05,0],g:[["e",n.a,0,0,0,.42,.52,.4],["e",n.b,0,-.04,.13,.3,.42,.32],["e",n.b,0,.4,.02,.4,.22,.34],...Ue(e=>[["e","#5b3324",.4*e,.34,0,.2,.14,.2],["c","#ffd36b",.5*e,.5,0,.06,.22,.06,0,0,-.6*e]])],b:[["o","#ffe27a",0,.16,.42,.08,.12,.05]]},cabeza:{p:[0,1.66,.2],g:[["e",n.a,0,0,0,.27,.25,.28],["e",n.a,0,-.06,.24,.17,.13,.18],["e",n.b,0,-.14,.2,.14,.07,.16],...Ue(e=>[["s","#2a2140",.06*e,-.02,.41,.02],["s",n.b,.13*e,.13,.18,.09,.035,.05,0,0,-.4*e],["c","#5b3324",.16*e,.28,-.08,.09,.3,.09,-.5,0,-.4*e],["c","#5b3324",.34*e,.48,-.26,.075,.36,.075,-1,0,-.6*e]]),...Ft(.14,.07,.2,.05,"#a3260f")],b:[...Ue(e=>[["c","#ff7a1a",.46*e,.72,-.42,.11,.42,.11,-.5,0,-.2*e],["c","#ffe27a",.455*e,.66,-.4,.07,.28,.08,-.5,0,-.2*e]]),["c","#ff7a1a",0,.3,-.18,.1,.4,.1,-.9]]},...mr(.3,1.35,-.24,1,.34,"#7a2418","#ff8a1f"),manoI:{p:[.42,1.3,.1],g:[["e",n.a,.08,-.2,.05,.11,.26,.12],["s","#5b3324",.1,-.46,.1,.13]]},manoD:{p:[-.42,1.3,.1],g:[["e",n.a,-.08,-.2,.05,.11,.26,.12],["s","#5b3324",-.1,-.46,.1,.13]]},pataI:{p:[.22,.62,0],g:[["e",n.a,0,-.12,0,.18,.28,.2],["e","#5b3324",0,-.5,.08,.16,.12,.22]]},pataD:{p:[-.22,.62,0],g:[["e",n.a,0,-.12,0,.18,.28,.2],["e","#5b3324",0,-.5,.08,.16,.12,.22]]},cola:{p:[0,.8,-.34],g:[["c",n.a,0,-.1,-.4,.2,1,.18,-1.85]],b:[["c","#ff7a1a",0,-.08,-.98,.14,.46,.14,-1],["c","#ffe27a",0,-.1,-.94,.08,.3,.09,-1]]}}},leviatuno(n){return{alt:2.2,cuerpo:{p:[0,.7,0],g:[["e",n.a,0,0,0,.68,.56,.98],["e",n.b,0,-.14,.08,.58,.46,.9],...[-.6,-.3,0,.3].map((e,t)=>["c",n.c,0,.6-Math.abs(e)*.12,e,.08,.34-t*.03,.2,-.4]),...[[.4,.36,.1],[-.4,.36,-.2],[.34,.4,-.4],[-.36,.38,.3]].map(e=>["s",n.c,...e,.11,.05,.11]),...[0,1,2,3,4].map(e=>["e",n.a,0,.28+e*.22,.72+e*.1-e*e*.012,.3-e*.025,.24,.29-e*.03]),...[0,1,2,3].map(e=>["e",n.b,0,.24+e*.22,.84+e*.1,.2-e*.02,.2,.22-e*.02])]},cabeza:{p:[0,1.98,1.06],g:[["e",n.a,0,0,0,.31,.27,.31],["e",n.a,0,-.08,.3,.22,.15,.26],["e",n.b,0,-.16,.27,.18,.08,.24],...Ft(.18,.06,.2,.055,"#123a7a"),...Ue(e=>[["s","#2a2140",.07*e,-.02,.54,.022],["s",n.c,.16*e,.15,.18,.1,.035,.05,0,0,-.35*e],["e",n.c,.32*e,.06,-.12,.2,.035,.13,0,.5*e,.4*e],["c","#fffdf4",.1*e,-.2,.44,.03,.13,.03,Math.PI]]),["c","#f2c14e",0,.56,.16,.085,.86,.085,.4]]},aletaI:{p:[.6,.52,.4],g:[["e",n.c,.36,-.14,-.06,.46,.08,.22,0,.25,-.3]]},aletaD:{p:[-.6,.52,.4],g:[["e",n.c,-.36,-.14,-.06,.46,.08,.22,0,-.25,.3]]},aletaTI:{p:[.5,.46,-.5],g:[["e",n.c,.24,-.12,-.1,.32,.07,.16,0,.4,-.3]]},aletaTD:{p:[-.5,.46,-.5],g:[["e",n.c,-.24,-.12,-.1,.32,.07,.16,0,-.4,.3]]},cola:{p:[0,.58,-.86],g:[["e",n.a,0,0,-.22,.26,.22,.46],...Ue(e=>[["e",n.c,.26*e,.06,-.74,.34,.06,.17,0,.6*e,0]])]}}},silvasauro(n){return{alt:2.1,cuerpo:{p:[0,.82,0],g:[["e",n.a,0,0,0,.74,.54,.94],["e",n.b,0,-.16,.1,.6,.42,.86],["e",n.c,0,.24,-.04,.74,.42,.86],...Array.from({length:14},(e,t)=>["c","#fff3cf",Math.sin(t*.449)*.76,.1,Math.cos(t*.449)*.88-.04,.09,.28,.09,Math.PI/2*Math.cos(t*.449),0,-Math.PI/2*Math.sin(t*.449)]),...[[.2,.3,.3,.3],[-.26,.1,.42,.24],[0,-.45,.46,.28],[.34,-.2,.26,.2],[-.34,.5,.2,.18]].flatMap(([e,t,i,s],r)=>[["l","#7a5236",e,.56+i*.3,t,.055,i,.055],["e",r%2?n.c:n.d,e,.62+i,t,s,s*.85,s],["e",r%2?n.d:n.c,e+s*.4,.55+i,t+s*.3,s*.6,s*.5,s*.6]]),...[[.45,.5,.4],[-.48,.48,-.1],[.1,.64,0]].map(e=>["s","#ffd1e3",...e,.1,.06,.1])]},cabeza:{p:[0,.86,.94],g:[["e",n.a,0,0,.1,.34,.28,.36],["e",n.b,0,-.1,.24,.25,.16,.24],["e",n.d,0,.18,.02,.34,.14,.3],["c","#fff3cf",0,.1,.5,.07,.24,.07,.9],...Ft(.2,.06,.33,.05,"#1f5a2a"),...Ue(e=>[["s","#2a2140",.07*e,-.06,.465,.022],["s",n.d,.18*e,.15,.32,.1,.04,.05,0,0,-.35*e],["c","#fff3cf",.33*e,.16,-.04,.08,.28,.08,-.3,0,-1*e]])]},...Bo(.46,.52,.5,.19,n.a,"#fff3cf"),cola:{p:[0,.8,-.86],g:[["c",n.a,0,0,-.36,.24,.9,.2,-Math.PI/2],["r","#8d8797",0,.04,-.92,.28,.22,.26],["s",n.c,0,.2,-.92,.18,.07,.17],...Ue(e=>[["c","#fff3cf",.3*e,.04,-.92,.08,.2,.08,0,0,-1.57*e]])]}}},cascarin(n){return{alt:1,cuerpo:{p:[0,.38,0],g:[["e","#fff6e2",0,-.04,0,.3,.3,.29],...Array.from({length:9},(e,t)=>["c","#fff6e2",Math.sin(t*.698)*.25,.22,Math.cos(t*.698)*.24,.1,.16,.06,0,t*.698,0]),...[[.2,.02,.2],[-.24,-.08,.14],[.05,-.2,.24],[-.1,.06,-.26],[.24,-.1,-.12]].map(e=>["s",n.c,...e,.065,.065,.055])]},cabeza:{p:[0,.72,.04],g:[["e",n.a,0,0,0,.25,.23,.24],["e",n.a,0,-.06,.2,.17,.12,.15],["e",n.b,0,-.13,.17,.14,.06,.14],...Ft(.13,.06,.18,.065),...Ue(e=>[["s","#2a2140",.05*e,-.01,.34,.016],["c","#fff",.08*e,-.12,.3,.02,.06,.02,Math.PI]]),...Zi(.19,-.05,.16,"#ff9d7a",.045),...[0,1,2].map(e=>["c",n.c,0,.24-e*.07,-.06-e*.1,.05,.14,.07,-.4-e*.5])]},manoI:{p:[.24,.52,.16],g:[["e",n.a,.03,-.02,.06,.04,.04,.09]]},manoD:{p:[-.24,.52,.16],g:[["e",n.a,-.03,-.02,.06,.04,.04,.09]]},pataI:{p:[.13,.14,0],g:[["e",n.a,0,-.08,.05,.09,.07,.14]]},pataD:{p:[-.13,.14,0],g:[["e",n.a,0,-.08,.05,.09,.07,.14]]},cola:{p:[0,.3,-.26],g:[["c",n.a,0,.02,-.1,.08,.26,.08,-1.5]]}}},mordonte(n){return yg(n,1.5,1)},tiranerax(n){return yg(n,2.3,1.6,1)},draguin(n){return{alt:1.05,vuela:.12,cuerpo:{p:[0,.42,0],g:[["e",n.a,0,0,0,.25,.28,.24],["e",n.b,0,-.03,.08,.18,.23,.19]]},cabeza:{p:[0,.84,.08],g:[["e",n.a,0,0,0,.27,.25,.25],["e",n.a,0,-.07,.19,.16,.11,.13],...Ft(.14,.04,.19,.068,"#4b1e7a"),...Zi(.2,-.06,.17,"#ff9fb0",.045),...Ue(e=>[["s","#2a2140",.045*e,-.04,.315,.015],["c",n.c,.13*e,.27,-.05,.05,.2,.05,-.4,0,-.3*e],["e",n.a,.27*e,.04,-.06,.12,.06,.03,0,.4*e,.5*e]])]},...mr(.17,.56,-.14,.34,.16,n.c,n.b),manoI:{p:[.2,.5,.1],g:[["e",n.a,.04,-.05,.04,.05,.09,.05]]},manoD:{p:[-.2,.5,.1],g:[["e",n.a,-.04,-.05,.04,.05,.09,.05]]},pataI:{p:[.13,.2,.02],g:[["e",n.a,0,-.08,.04,.09,.1,.13]]},pataD:{p:[-.13,.2,.02],g:[["e",n.a,0,-.08,.04,.09,.1,.13]]},cola:{p:[0,.3,-.2],g:[["c",n.a,0,0,-.18,.1,.42,.09,-1.6],["o",n.c,0,.01,-.42,.1,.03,.12]]}}},dracurion(n){return{alt:2.1,vuela:.35,cuerpo:{p:[0,1,0],g:[["e",n.a,0,0,0,.34,.46,.32],["e",n.b,0,-.08,.1,.24,.34,.25],["e","#f2c14e",0,.2,.08,.32,.22,.28],...Ue(e=>[["e","#f2c14e",.38*e,.3,0,.19,.13,.19],["c","#fffdf4",.5*e,.42,0,.055,.22,.055,0,0,-.7*e]])],b:[["o","#7af0ff",0,.2,.37,.08,.1,.05]]},cabeza:{p:[0,1.56,.16],g:[["l",n.a,0,-.2,-.06,.13,.3,.13,.3],["e",n.a,0,0,0,.22,.21,.25],["e",n.a,0,-.07,.24,.13,.1,.18],["e","#f2c14e",0,.11,.02,.22,.12,.24],["c","#f2c14e",0,.12,.28,.05,.2,.05,1.2],...Ft(.12,.02,.18,.045,"#4b1e7a"),...Ue(e=>[["s","#2a2140",.04*e,-.03,.41,.016],["c",n.c,.15*e,.2,-.26,.055,.46,.055,-1.1,0,-.3*e]])]},...mr(.24,1.3,-.2,.95,.36,n.c,n.b),manoI:{p:[.36,1.22,.06],g:[["e",n.a,.06,-.18,.04,.08,.22,.09],["l","#f2c14e",.07,-.32,.06,.1,.14,.1],["s",n.a,.08,-.44,.08,.09]]},manoD:{p:[-.36,1.22,.06],g:[["e",n.a,-.06,-.18,.04,.08,.22,.09],["l","#f2c14e",-.07,-.32,.06,.1,.14,.1],["s",n.a,-.08,-.44,.08,.09]]},pataI:{p:[.17,.64,0],g:[["e",n.a,0,-.12,0,.13,.24,.15],["l","#f2c14e",0,-.36,0,.1,.2,.1],["e",n.a,0,-.52,.08,.11,.08,.18]]},pataD:{p:[-.17,.64,0],g:[["e",n.a,0,-.12,0,.13,.24,.15],["l","#f2c14e",0,-.36,0,.1,.2,.1],["e",n.a,0,-.52,.08,.11,.08,.18]]},cola:{p:[0,.74,-.26],g:[["c",n.a,0,-.06,-.42,.15,1,.13,-1.75],["o",n.c,0,-.14,-.96,.2,.05,.24]]}}},medusarca(n){return{alt:2,vuela:.5,flota:1,cuerpo:{p:[0,1.05,0],g:[["e",n.a,0,.1,0,.56,.42,.56],["e",n.b,0,-.1,0,.5,.18,.5],...Array.from({length:12},(e,t)=>["s",n.c,Math.sin(t*.524)*.49,-.08,Math.cos(t*.524)*.49,.13,.1,.13]),...Ft(.19,.04,.5,.065,"#5a1fa0"),...Ue(e=>[["s",n.c,.19*e,.18,.48,.1,.03,.04,0,0,-.3*e]]),...Array.from({length:7},(e,t)=>["c","#f2c14e",Math.sin(t*.898)*.26,.56,Math.cos(t*.898)*.26,.07,t?.26:.44,.07,Math.cos(t*.898)*.3,0,-Math.sin(t*.898)*.3])],b:[["e","#ffe9a8",0,.54,0,.13,.1,.13],...[0,1,2,3,4].map(e=>["s","#ffe9a8",Math.sin(e*1.257+.6)*.43,.28,Math.cos(e*1.257+.6)*.43,.06,.04,.06])]},...Object.fromEntries([0,1,2,3,4,5,6].map(e=>["tent"+e,{p:[Math.sin(e*.898)*.3,.86,Math.cos(e*.898)*.3],g:[["c",e%2?n.c:n.b,0,-.36,0,.09,.8,.09,Math.PI],["e",n.b,0,-.1,0,.1,.14,.1]]}]))}},farolion(n){return{alt:2.1,cuerpo:{p:[0,1,0],g:[["e",n.a,0,0,0,.4,.4,.66],["e",n.b,0,-.1,.14,.32,.32,.54]]},cabeza:{p:[0,1.48,.62],g:[...Array.from({length:11},(e,t)=>["c",t%2?n.c:n.d,Math.sin(t*.571)*.38,Math.cos(t*.571)*.38+.02,-.1,.15,.46,.13,0,0,-t*.571]),["e",n.a,0,0,.02,.32,.3,.28],["e",n.b,0,-.1,.24,.19,.13,.15],["s","#2a2140",0,-.05,.385,.06,.04,.03],...Ft(.15,.06,.24,.055,"#8a5a00"),...Ue(e=>[["s",n.c,.15*e,.17,.22,.11,.035,.05,0,0,-.3*e],["e",n.a,.24*e,.28,0,.1,.1,.05]])],b:[["o","#fff6b0",0,.24,.25,.07,.11,.04]]},cola:{p:[0,1.14,-.62],g:[["l",n.a,0,.16,-.16,.06,.48,.06,-.8],["l","#5b4a2a",0,.46,-.36,.16,.05,.16],["c","#5b4a2a",0,.88,-.36,.2,.16,.2],...[0,1,2,3].map(e=>["l","#5b4a2a",Math.sin(e*1.571+.785)*.15,.64,Math.cos(e*1.571+.785)*.15-.36,.015,.34,.015])],b:[["e","#ffe27a",0,.64,-.36,.12,.15,.12],["c","#fffbe0",0,.66,-.36,.06,.2,.06]]},...Bo(.24,.42,.78,.11,n.a,n.c)}}};function yg(n,e,t,i){let s=a=>a.map(([c,o,l=0,u=0,f=0,h=1,d=h,m=h,...x])=>[c,o,l*t,u*t,f*t,h*t,d*t,m*t,...x]),r=(a,c,o)=>[a*t,c*t,o*t];return{alt:e,cuerpo:{p:r(0,.74,0),g:s([["e",n.a,0,0,0,.3,.34,.4,-.35],["e",n.b,0,-.07,.1,.22,.27,.32,-.35],...[0,1,2].map(a=>["s",n.c,0,.3-a*.05,-.02-a*.17,.22-a*.03,.05,.05]),...i?[0,1,2,3].map(a=>["c",n.d,0,.42-a*.08,.14-a*.17,.06,.2,.1,-.5]):[]])},cabeza:{p:r(0,1.18,.3),g:s([["e",n.a,0,0,0,.27,.25,.27],["e",n.a,0,-.03,.25,.22,.16,.25],["e",n.a,0,-.2,.18,.19,.08,.25,.25],["e","#a8413a",0,-.14,.2,.17,.07,.2],...Ue(a=>[...[0,1,2,3].map(c=>["c","#fffdf4",(.15-c*.03)*a,-.15,.28+c*.06,.026,.08,.026,Math.PI]),["s","#2a2140",.07*a,.06,.47,.02],["s",i?n.d:n.c,.15*a,.16,.16,.1,.05,.08,0,0,-.35*a]]),...Ft(.17,.08,.17,i?.045:.055,"#8a3b00"),...i?Ue(a=>[["c",n.d,.16*a,.3,-.06,.07,.24,.07,-.3,0,-.4*a]]):[["e","#fff6e2",0,.17,-.05,.23,.13,.22],...[0,1,2,3,4,5].map(a=>["c","#fff6e2",Math.sin(a*1.047)*.18,.11,Math.cos(a*1.047)*.18-.05,.07,.12,.04,Math.PI,a*1.047])]])},manoI:{p:r(.22,.86,.26),g:s([["e",n.a,.02,-.05,.06,.05,.05,.11,.4],["c","#fffdf4",.02,-.1,.16,.02,.07,.02,2]])},manoD:{p:r(-.22,.86,.26),g:s([["e",n.a,-.02,-.05,.06,.05,.05,.11,.4],["c","#fffdf4",-.02,-.1,.16,.02,.07,.02,2]])},...Object.fromEntries([["pataI",1],["pataD",-1]].map(([a,c])=>[a,{p:r(.2*c,.62,-.06),g:s([["e",n.a,0,-.1,0,.15,.24,.2],["l",n.a,0,-.36,-.03,.07,.26,.07],["e",n.a,0,-.54,.07,.12,.07,.19],...[-1,0,1].map(o=>["c","#fffdf4",o*.06,-.56,.26,.025,.08,.025,1.57])])}])),cola:{p:r(0,.7,-.3),g:s([["c",n.a,0,.04,-.44,.2,1,.18,-1.5],...[0,1].map(a=>["s",n.c,0,.16-a*.04,-.2-a*.24,.14-a*.04,.05,.05])])}}}function Bo(n,e,t,i,s,r){let a=[["l",s,0,-t*.42,0,i,t*.84,i],["l",r,0,-t+i*.6,.01,i*1.12,i*1.2,i*1.2]];return{pDI:{p:[n,t,e],g:a},pDD:{p:[-n,t,e],g:a},pTI:{p:[n,t,-e],g:a},pTD:{p:[-n,t,-e],g:a}}}function mr(n,e,t,i,s,r,a){let c=o=>[["e",r,i*.55*o,.08,-.03,i*.6,.025,s,0,.15*o,.2*o],...a?[["e",a,i*.36*o,.06,.07,i*.4,.045,s*.5,0,.1*o,.2*o],...[0,1,2].map(l=>["e",r,i*(.6+l*.2)*o,.1+l*.03,-.2+l*.05,.07,.02,s*.9,0,.25*o])]:[]];return{alaI:{p:[n,e,t],g:c(1)},alaD:{p:[-n,e,t],g:c(-1)}}}function ZM(n,e,t,i,s,r){let a=mr(n,e,t,i,s,r);return{alaI2:a.alaI,alaD2:a.alaD}}var JM={rescoldron:["#b8301f","#ffd9a8"],leviatuno:["#2456a6","#d5e9ff","#15346e"],silvasauro:["#6d5a45","#d2b48c","#4c9a3e","#2c6b31"],cascarin:["#f08a4b","#ffe9c9","#d9573a"],mordonte:["#e0703a","#ffe0b5","#b8432c","#6b2a3a"],tiranerax:["#b5452f","#f7cf9b","#7a2636","#4a2440"],draguin:["#8f7bea","#efe9ff","#4fb8d8"],dracurion:["#6a55cf","#e2dcff","#2f8fc0"],medusarca:["#9a62e6","#efd3ff","#6b38b8"],chivasca:["#e8623a","#ffe9cf"],cabrascua:["#c9402a","#ffe0b8"],narvito:["#4a9be8","#e6f6ff","#2668b8"],narvalor:["#2f6fc4","#dff0ff","#1b4588"],musgopo:["#8a5f49","#d9b493","#63b04a","#3f8a3a"],musgoran:["#74503f","#cfa884","#55a043","#2f7434"],zumbix:["#e8a81c","#fff0b8"],zumbarion:["#d98a10","#ffe58a"],plumeta:["#5cc7bb","#f4fffb","#2c938c"],vendavala:["#2fa39a","#eafff9","#17696b"],guijo:["#a98a6b","#8a6d53","","#7fb24d"],penazor:["#8d7460","#6b5646","","#6f9c45"],medulina:["#b98af0","#f3dcff","#8a55cf"],tiznito:["#3b3148","#251d33"],farolion:["#ffc83d","#fff3cf","#ff7a2f","#ffa22e"]},KM={rescoldron:["#2f3f9e","#cfdcff"],leviatuno:["#b84a80","#ffe2ee","#7a2450"],silvasauro:["#4b5070","#bcc1de","#e39a28","#b86a10"],cascarin:["#5fb3e0","#e9f7ff","#2f78b0"],mordonte:["#4a9bd0","#e0f2ff","#235f94","#1d3d6b"],tiranerax:["#3a6fa8","#cfe4fa","#1f3f73","#14294f"],draguin:["#e87aa0","#fff0f5","#f2b03d"],dracurion:["#c84a78","#ffe0ea","#e0922a"],medusarca:["#3fae86","#d2ffec","#1d7a58"],chivasca:["#4f6fe0","#e4ecff"],cabrascua:["#3a4fb8","#dbe5ff"],narvito:["#f08ab4","#fff0f6","#c04a80"],narvalor:["#d25f93","#ffeaf2","#92305f"],musgopo:["#6b6f8f","#d5d8ea","#f0b03a","#d98a1c"],musgoran:["#555a7c","#c8cce4","#eaa02c","#c97a14"],zumbix:["#59b84a","#eaffd2"],zumbarion:["#3b9a3a","#dcffb0"],plumeta:["#f2a03d","#fff8e8","#c8621c"],vendavala:["#e2602c","#fff2e0","#98300f"],guijo:["#7b8fc4","#5c6ea3","","#e6d15a"],penazor:["#5f6f9f","#454f7a","","#d9c24a"],medulina:["#5fd0a0","#e2fff2","#2c9a72"],tiznito:["#d9d4e6","#b8b0cc"],farolion:["#f4f0ff","#ffffff","#8a6cf0","#a890ff"]},QM={};function bg(n,e){let t=new Jt;if(t.position.set(...n.p),n.g.length){let i=n.G??=Pt(n.g),s=new nt(i,Qn);s.castShadow=!0,t.add(s),e||t.add(new nt(i,n.s?nd:td))}return n.s?.length&&t.add(new nt(Pt(n.s),Qn)),n.b?.length&&t.add(new nt(n.B??=Pt(n.b),Ii)),t}function Ji(n,e){let t=QM[n+!!e]??=(()=>{let[r,a,c=a,o=c]=(e?KM:JM)[n];return jM[n]({a:r,b:a,c:c||a,d:o})})(),i=new Jt,s={};for(let r in t)t[r]?.p&&i.add(s[r]=bg(t[r]));return i.userData={P:s,y0:Object.fromEntries(Object.entries(s).map(([r,a])=>[r,a.position.y])),alt:t.alt,vuela:t.vuela||0,flota:t.flota,salta:t.salta,f:Math.random()*9},i}function ms(n,e,t=0,i=0){let s=n.userData,{P:r,y0:a}=s;e+=s.f;let c=t>.05?11:2.4,o=Math.sin(e*c),l=Math.min(1,t)*.75;if(i){for(let h in r)r[h].rotation.set(0,0,0),r[h].position.y=a[h];n.children.forEach(h=>0),r.cuerpo.scale.set(1+Math.sin(e*1.4)*.02,1+Math.sin(e*1.4)*.04,1),r.cabeza&&(r.cabeza.rotation.x=.45);return}let u=s.vuela?s.vuela+Math.sin(e*2.2)*.07:s.salta&&t>.05?Math.abs(o)*.22:t>.05?Math.abs(o)*.05:0;for(let h in r){let d=r[h],m=h.charCodeAt(h.length-1)===73||h==="alaI2"?1:-1;if(d.position.y=a[h]+u,/^p[DT][ID]$/.test(h))d.rotation.x=Math.sin(e*c+(h==="pDI"||h==="pTD"?0:Math.PI))*l;else if(/^pata/.test(h))d.rotation.x=Math.sin(e*c+(m>0?0:Math.PI))*l;else if(/^mano/.test(h))d.rotation.x=t>.05?Math.sin(e*c+(m>0?Math.PI:0))*l:Math.sin(e*2.4)*.08;else if(/^ala/.test(h))d.rotation.z=s.vuela?Math.sin(e*(s.alt>1.2&&!/2$/.test(h)&&!r.alaI2?9:38)+(/2$/.test(h)?.8:0))*.6*m:t>.05?Math.abs(o)*.9*m:Math.max(0,Math.sin(e*.9)-.8)*3*m;else if(/^aleta/.test(h))d.rotation.y=Math.sin(e*c)*(t>.05?.6:.12)*m;else if(/^tent/.test(h)){let x=+h[4];d.rotation.x=Math.sin(e*2+x)*.22,d.rotation.z=Math.cos(e*1.7+x)*.2}else h==="cola"?d.rotation.y=Math.sin(e*(t>.05?9:3))*.3:h==="cabeza"&&(d.rotation.x=Math.sin(e*1.6)*.05,d.rotation.y=t>.05?0:Math.sin(e*.6)*.22)}let f=Math.sin(e*2.4)*.018;r.cuerpo.scale.set(1-f,1+f,1-f)}function gs(n){let{p:e=0}=n,{piel:t="#f2c09a",pelo:i="#5b3324",ropa:s="#ff5a4e",ropa2:r="#ffffff",pan:a="#3a4a78",bata:c,oj:o="#2a2140",ce:l=0,cu:u=0,al:f=1,ro:h=0,pt:d=0,zc:m=n.ropa||"#ff5a4e",ga:x=0,es:g=0,ec:p="#7a4632"}=n,y=n.gorro?1:n.go||0,E=n.gorro||n.gc||"#2a8fe0",T=n.barba?2:n.fa||0;[1,2,3].includes(y)&&[3,4,6,8].includes(e)&&(e=0),y===6&&e!==11&&(e=[2,9].includes(e)?9:[7,10,1].includes(e)?10:5);let A=(q=.13)=>[["e",i,0,q,-.03,.27,.2,.27],["e",i,0,0,-.12,.26,.22,.18]],S=[["s",i,.1,.2,.19,.13,.07,.08],["s",i,-.08,.2,.2,.12,.07,.07]],_=[()=>[...A(),...S],()=>[...A(),["e",i,0,.08,-.36,.1,.1,.12],["c",i,0,-.1,-.42,.1,.36,.1,Math.PI-.2],["s",i,.1,.19,.19,.14,.07,.08]],()=>[["e",i,0,.13,-.03,.28,.2,.27],["e",i,0,-.1,-.12,.28,.34,.17],...Ue(q=>[["e",i,.23*q,-.08,.02,.07,.24,.1]]),["s",i,-.09,.19,.19,.15,.07,.08]],()=>Array.from({length:14},(q,fe)=>["s",i,Math.sin(fe*2.4)*.21,.12+fe%4*.055,Math.cos(fe*2.4)*.2-.05,.12]),()=>[["e",i,0,.12,-.03,.27,.2,.27],...Array.from({length:7},(q,fe)=>["c",i,Math.sin(fe*.9-2.7)*.16,.3,Math.cos(fe*.9)*.12,.08,.24,.08,Math.cos(fe*.9)*.6,0,-Math.sin(fe*.9-2.7)*.8])],()=>[["e",i,0,.085,-.025,.258,.205,.245],["e",i,0,.02,-.06,.256,.2,.2]],()=>[...A(),...S,["s",i,0,.37,-.08,.12],["t",r,0,.29,-.07,.085,.085,.1,Math.PI/2]],()=>[...A(),...S,...Ue(q=>[["s",i,.3*q,.1,-.1,.1],["c",i,.37*q,-.08,-.1,.085,.32,.085,Math.PI,0,.25*q],["s",r,.26*q,.11,-.09,.05]])],()=>[["e",i,0,.07,-.03,.255,.2,.24],...Array.from({length:6},(q,fe)=>["c",i,0,.3-Math.abs(fe-1.5)*.035,.17-fe*.085,.06,.26,.08,.5-fe*.34,0,0])],()=>[["e",i,0,.13,-.03,.285,.2,.27],["e",i,0,-.03,-.1,.29,.24,.18],...Ue(q=>[["e",i,.235*q,-.02,.04,.075,.19,.11]]),["b",i,0,.15,.2,.34,.1,.07,-.25]],()=>[...A(),...S,...Ue(q=>[0,1,2,3].map(fe=>["s",i,.235*q,-.06-fe*.09,.06-fe*.01,.06-fe*.005]).concat([["s",r,.235*q,-.41,.03,.04]]))],()=>[]][e]||(()=>A()),M=[1,.88,1.16,1.24][u],I=[1,.9,1.08,1.32][u],C=[1,.85,1.35,1.12][u],z=d===2&&!c&&h!==4,H="#2a2433",N=[];l<3&&N.push(...Ue(q=>[["l",e===11?"#5b3324":i,.09*q,[.125,.118,.15][l],.212,.012,.085,.012,0,0,Math.PI/2+[0,.35,-.22][l]*q]]));let W=[[],Ue(q=>[[.13,-.035],[.165,-.06],[.1,-.06]].map(([fe,he])=>["s","#b5714a",fe*q,he,.222-Math.abs(fe)*.22,.012])),[["e",i,0,-.14,.12,.17,.16,.12]],Ue(q=>[["e",i,.045*q,-.045,.232,.055,.022,.02,0,0,-.25*q]]),[["e",i,0,-.16,.175,.06,.07,.05]],[["b","#ffe3b8",.14,-.045,.2,.1,.035,.02,0,.6,.4],["b","#f5c58a",.14,-.045,.211,.035,.032,.02,0,.6,.4]],Ue(q=>[["b",s,.145*q,-.02,.198,.075,.018,.02,0,.6*q,0],["b",s,.145*q,-.055,.19,.075,.018,.02,0,.6*q,0]])][T]||[],U=[[],[...Ue(q=>[["t",H,.092*q,.035,.225,.068,.068,.08]]),["b",H,0,.045,.245,.06,.014,.014],...Ue(q=>[["b",H,.215*q,.045,.12,.014,.014,.2,0,-.35*q,0]])],[...Ue(q=>[["e","#1f1b2c",.092*q,.035,.222,.08,.06,.03]]),["b","#1f1b2c",0,.055,.24,.1,.018,.02],...Ue(q=>[["b","#1f1b2c",.215*q,.045,.12,.016,.02,.2,0,-.35*q,0]])],[["l","#7a4632",0,.17,-.01,.272,.05,.262],...Ue(q=>[["e","#c9a24a",.092*q,.19,.225,.085,.07,.05],["e","#8fe0ff",.092*q,.19,.25,.062,.05,.04]])]][x]||[],k=[[],[["e",E,0,.19,-.02,.285,.15,.28],["e",E,0,.16,.24,.17,.025,.16],["s",r,0,.22,.25,.06,.05,.03]],[["e",E,0,.2,-.02,.29,.18,.285],["t",r,0,.13,-.02,.255,.25,.5,Math.PI/2],["s",r,0,.4,-.02,.075]],[["l","#e8c878",0,.17,0,.43,.025,.43],["e","#f0d58c",0,.22,-.01,.25,.16,.25],["l",E,0,.21,-.01,.256,.05,.256]],[["l",E,0,.13,-.01,.272,.06,.262],["b",E,.06,.1,-.33,.06,.2,.03,.4,0,.3],["b",E,-.05,.08,-.33,.06,.22,.03,.4,0,-.2]],Array.from({length:12},(q,fe)=>["e",fe%3?"#5fb955":"#ff8fa8",Math.sin(fe*.524)*.265,.19,Math.cos(fe*.524)*.255,.055,.075,.035,0,fe*.524,.5]),[["e",E,0,.1,-.07,.325,.3,.29],["e",E,0,.27,.1,.27,.12,.22],...Ue(q=>[["s","#fff",.13*q,.39,.12,.055],["s","#2a2140",.13*q,.395,.16,.032],["c","#fff",.1*q,.19,.29,.025,.06,.025,Math.PI]]),...[0,1,2].map(q=>["c",r,0,.35-q*.12,-.16-q*.085,.06,.15,.07,-.5-q*.5])],[...Ue(q=>[["c",E,.16*q,.34,-.02,.09,.19,.06,0,0,-.25*q],["c","#ffb3c4",.16*q,.33,.015,.05,.12,.04,0,0,-.25*q]]),["l",E,0,.24,-.02,.2,.03,.2]]][y]||[],L={0:[["l",r,0,.02,.128,.035,.28,.03]],1:[["e",s,0,.22,-.1,.17,.09,.12],["b",r,0,-.09,.14,.17,.09,.03],...Ue(q=>[["l",r,.045*q,.13,.14,.01,.12,.01]])],2:[["b",r,0,.03,.125,.1,.42,.06],...Ue(q=>[["b",s,.075*q,.03,.14,.05,.4,.05],["s","#ffc83d",.075*q,-.03,.17,.014]])],3:[["b",a,0,.01,.125,.22,.2,.07],...Ue(q=>[["b",a,.1*q,.13,.06,.045,.24,.22],["s","#ffc83d",.085*q,.09,.165,.02]])],4:[["c",s,0,-.28,0,.27,.56,.24],["l",r,0,-.13,0,.185,.05,.15]],5:[.12,.02,-.08].map(q=>["l",r,0,q,0,.196-Math.abs(q-.05)*.18,.035,.15-Math.abs(q-.05)*.15])}[h]||[],Y=[[["e",p,0,.04,-.17,.15,.18,.09],["s","#ffc83d",0,.04,-.265,.04]],[["b",p,0,-.08,-.17,.4,.62,.035,.14],["l",p,0,.22,-.02,.16,.06,.16],["s","#ffc83d",0,.2,.13,.035]],[["t",p,0,.23,0,.13,.13,.3,Math.PI/2],["b",p,.08,.06,.15,.08,.28,.04,-.05,0,.1]],[]][g]||[],V=q=>q.map(fe=>{let he=fe.slice();if(he[2]*=M,he[4]*=I,he[5]!==void 0){let Oe=he[5],Gt=he[6]??Oe,Ve=he[7]??Oe;he[5]=Oe*M,he[6]=Gt,he[7]=Ve*I}return he}),j=d===1||z,re=q=>[["l",j?t:a,0,-.15,0,.075*Math.min(1.15,C),.3,.08*Math.min(1.15,C)],...d===1?[["l",a,0,-.06,0,.095*Math.min(1.15,C),.17,.1*Math.min(1.15,C)]]:[],...j?[["l","#fffdf6",0,-.28,0,.08,.07,.084]]:[],["e",m,0,-.35,.04,.085,.065,.13],["e","#fffdf6",0,-.39,.04,.09,.03,.135]],se=q=>[["e",s,.035*q,-.08,0,.07*C,.13,.075*C,0,0,.2*q],...h===1||h===2||h===4?[["l",s,.06*q,-.21,0,.056*C,.19,.056*C],["l",r,.06*q,-.3,0,.06*C,.035,.06*C]]:[["l",t,.06*q,-.24,0,.045*C,.18,.045*C]],["s",t,.06*q,-.36,0,.06*Math.min(1.15,C)]],Ee={tronco:{p:[0,.62,0],g:V([["e",s,0,.06,0,.2,.26,.15],["l",s,0,-.1,0,.175,.2,.135],["e",a,0,-.2,0,.18,.1,.14],["t",r,0,.27,0,.1,.1,.1,Math.PI/2],...u===3?[["e",s,0,-.03,.03,.2,.17,.15]]:[],...z?[["c",a,0,-.22,0,.29,.34,.26]]:[],...L,...c?[["c",s,0,-.26,0,.3,.6,.26]]:Y]),s:[]},cabeza:{p:[0,1.1,0],g:[["e",t,0,.04,0,.25,.24,.235],...Ue(q=>[["s",t,.245*q,.02,0,.045,.06,.035]]),["s",t,0,-.01,.225,.025],..._(),...T===2||T===4?W:[],...k],s:[...Ft(.09,.035,.185,.036,o),...Zi(.15,-.04,.19,"#f08a78",.04),["s","#a8413a",0,-.075,.218,.045,.014,.02],...N,...T===2||T===4?[]:W,...U]},brI:{p:[.2*M,.82,0],g:se(1),s:[]},brD:{p:[-.2*M,.82,0],g:se(-1),s:[]},piI:{p:[.09*M,.42,0],g:re(1),s:[]},piD:{p:[-.09*M,.42,0],g:re(-1),s:[]}},J=new Jt,le={};for(let q in Ee)J.add(le[q]=bg(Ee[q]));return J.scale.setScalar([.88,1,1.12][f]),J.userData={P:le,y0:Object.fromEntries(Object.entries(le).map(([q,fe])=>[q,fe.position.y])),f:Math.random()*9},J}function gr(n,e,t=0,i=0,s=0){let{P:r,y0:a,f:c}=n.userData,o=6+t*7,l=Math.min(1,t*1.3)*.95,u=Math.sin(e*o),f=t>.05?Math.abs(Math.cos(e*o))*.05:Math.sin((e+c)*2)*.008;for(let h in r)r[h].position.y=a[h]+(h[0]==="p"?0:f);if(i){r.piI.rotation.x=-.7,r.piD.rotation.x=.5,r.brI.rotation.set(-.4,0,1.1),r.brD.rotation.set(-.4,0,-1.1);return}r.piI.rotation.x=u*l,r.piD.rotation.x=-u*l,r.brI.rotation.set(-u*l*.9,0,.06),r.brD.rotation.set(u*l*.9,0,s?-2.5+Math.sin(e*12)*.35:-.06),r.tronco.rotation.x=t*.12,r.cabeza.rotation.y=t>.05?0:Math.sin((e+c)*.5)*.25}var Ru=n=>()=>{n|=0,n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},wu=(n,e)=>{let t=Math.imul(n,374761393)+Math.imul(e,668265263)|0;return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296},En=n=>n<=0?0:n>=1?1:n*n*(3-2*n),Fs=(n,e,t)=>n+(e-n)*t,_r=(n,e)=>{let t=Math.floor(n),i=Math.floor(e),s=En(n-t),r=En(e-i);return Fs(Fs(wu(t,i),wu(t+1,i),s),Fs(wu(t,i+1),wu(t+1,i+1),s),r)*2-1},ke={pueblo:[-4,46],faro:[26,74],bosque:[-56,-22],lago:[58,28],volcan:[44,-54],cura:[-15,38],tienda:[8,37],cima:[44,-54],gBosque:[-66,-34],gLago:[40,8],gVolcan:[22,-36]},eS=[[[-4,46],[-6,28],[-4,8],[2,-10],[14,-26],[22,-36],[32,-44]],[[-4,8],[-22,0],[-42,-12],[-56,-22],[-66,-34]],[[-4,8],[16,6],[30,8],[40,8]],[[-4,46],[10,56],[20,66],[26,74]],[[-4,46],[-24,56],[-38,66]]],tS=(n,e,[t,i],[s,r])=>{let a=s-t,c=r-i,o=Math.max(0,Math.min(1,((n-t)*a+(e-i)*c)/(a*a+c*c)));return Math.hypot(n-t-a*o,e-i-c*o)},xr=(n,e)=>{let t=99;for(let i of eS)for(let s=1;s<i.length;s++)t=Math.min(t,tS(n,e,i[s-1],i[s]));return t},Kt=(n,e,t)=>Math.hypot(n-t[0],e-t[1]);function vt(n,e){let t=Math.hypot(n,e*1.02)+_r(n*.03+7,e*.03)*11,i=En((106-t)/30),s=-3.4+i*5.4+i*(_r(n*.035,e*.035)*1.9+_r(n*.09,e*.09)*.5),r=Kt(n,e,ke.volcan);if(r<50){s+=21*Math.pow(En(1-r/50),1.15)+_r(n*.14,e*.14)*1.1*En(1-r/50);let a=En((11-r)/4);s=Fs(s,20.5,a)}s-=6.4*En(1-Kt(n,e,ke.lago)/24);for(let[a,c,o]of[[ke.pueblo,23,2.6],[ke.faro,8,2.4],[ke.gBosque,6,2.6],[ke.gLago,5,2.2],[ke.gVolcan,5,5.4]]){let l=En((c+9-Kt(n,e,a))/9);l&&(s=Fs(s,o,l))}if(s<.75&&i>.5){let a=En((4.5-xr(n,e))/2.5);a&&(s=Fs(s,.75,a))}return s}function Bs(n,e){return Kt(n,e,ke.pueblo)<25?"pueblo":Kt(n,e,ke.volcan)<44?"volcan":Kt(n,e,ke.lago)<29?"lago":Kt(n,e,ke.bosque)<38?"bosque":vt(n,e)<1.25||Kt(n,e,ke.faro)<15?"playa":"pradera"}var Vn=n=>new $e(n),Gn={arena:Vn("#f3dda3"),hier:Vn("#7cc653"),hier2:Vn("#58ad4a"),bos:Vn("#3f8f45"),bos2:Vn("#2f7a42"),roca:Vn("#8a7268"),roca2:Vn("#5f4d52"),cam:Vn("#e2c48c"),lava:Vn("#4a3a44"),fondo:Vn("#c9c08a"),plaza:Vn("#e6d6b4")},fi=new $e;function nS(n,e,t,i){let s=_r(n*.16,e*.16)*.5+.5,r=_r(n*.6,e*.6)*.5+.5;fi.copy(Gn.hier).lerp(Gn.hier2,s*.8+r*.2),fi.lerp(fi.clone().copy(Gn.bos).lerp(Gn.bos2,s),En((42-Kt(n,e,ke.bosque))/12));let a=Kt(n,e,ke.volcan);fi.lerp(fi.clone().copy(Gn.roca).lerp(Gn.roca2,s),En((45-a+s*6)/12)),fi.lerp(Gn.lava,En((20-a)/10)*.8),fi.lerp(Gn.arena,En((1.45-t+(s-.5)*.5)/.55)),i>.75&&a>40&&fi.lerp(Gn.roca,En((i-.75)*3)*.7);let c=xr(n,e);return fi.lerp(Gn.cam,En((2.1-c+(r-.5)*.9)/.8)*(t>.3?.92:0)),fi.lerp(Gn.plaza,En((8-Kt(n,e,ke.pueblo)+(r-.5))/.8)),t<0&&fi.lerp(Gn.fondo,.5),fi}var Cu=new Map,od=(n,e)=>(Math.floor(n/6)+100)*1e3+Math.floor(e/6)+100,Mg=(n,e,t)=>{let i=[n,e,t];for(let s=-1;s<2;s++)for(let r=-1;r<2;r++){let a=od(n+s*6,e+r*6);(Cu.get(a)||Cu.set(a,[]).get(a)).push(i)}return i},Li=[];function vr(n,e=.35){let t=Cu.get(od(n.x,n.z));if(t)for(let[i,s,r]of t){let a=n.x-i,c=n.z-s,o=Math.hypot(a,c),l=r+e;o<l&&o>1e-4&&(n.x=i+a/o*l,n.z=s+c/o*l)}return n}var yr=(n,e,t=.6)=>!(Cu.get(od(n,e))||[]).some(([i,s,r])=>Math.hypot(i-n,s-e)<r+t),rd={value:0},Eg=(n,e)=>(n.onBeforeCompile=t=>{t.uniforms.uT=rd,t.vertexShader=`uniform float uT;
`+t.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = position; { vec4 q = instanceMatrix * vec4(0.,0.,0.,1.); float w = max(0., position.y) * ${e}; transformed.x += sin(uT * 1.7 + q.x * .5 + q.z * .3) * w; transformed.z += cos(uT * 1.3 + q.x * .3) * w * .6; }`)},n),Sg=Eg(Qn.clone(),".018"),ad=Eg(new hs({vertexColors:!0,side:Kn}),".28");{let n=ad.onBeforeCompile;ad.onBeforeCompile=e=>{n(e),e.fragmentShader=e.fragmentShader.replace("#include <normal_fragment_begin>",et.normal_fragment_begin.replace("gl_FrontFacing ? 1.0 : - 1.0","1.0"))}}var iS={roble:Pt([["k","#7a5236",0,.8,0,.2,1.8,.2],["e","#3f9a46",0,2.6,0,1.25,1.1,1.25],["e","#54b04f",.5,3.2,.2,.9,.75,.9],["e","#4aa54b",-.65,2.9,.3,.8,.7,.8],["e","#6cc25a",-.1,3.6,-.1,.7,.5,.7]]),pino:Pt([["k","#6a4530",0,.6,0,.2,1.4,.2],["c","#2c7a48",0,1.9,0,1.25,1.7,1.25],["c","#358a50",0,2.8,0,1,1.5,1],["c","#429a58",0,3.7,0,.7,1.4,.7]]),palma:Pt([["k","#a87a4c",.1,.8,0,.16,1.7,.16,0,0,-.12],["k","#b88a58",.36,2.3,0,.13,1.6,.13,0,0,-.22],...[0,1,2,3,4,5,6].map(n=>["e",n%2?"#5fb548":"#4aa045",.55+Math.sin(n*.898)*.75,2.98,Math.cos(n*.898)*.75,.26+Math.abs(Math.sin(n*.898))*.5,.07,.26+Math.abs(Math.cos(n*.898))*.5,Math.cos(n*.898)*.4,0,-Math.sin(n*.898)*.4]),["s","#7a4a2c",.62,2.85,.15,.13],["s","#7a4a2c",.42,2.85,-.1,.13]]),seco:Pt([["k","#4a3a40",0,1,0,.17,2,.17,0,0,.1],["k","#4a3a40",.35,1.8,0,.08,1.1,.08,0,0,-.8],["k","#4a3a40",-.45,1.7,.1,.07,.9,.07,.2,0,.9]]),roca:Pt([["r","#94817a",0,.3,0,.8,.6,.7,.3,.5],["r","#7d6b66",.55,.15,.3,.4,.35,.4,1]]),arb:Pt([["s","#4aa54b",0,.3,0,.55,.45,.55],["s","#5fb955",.35,.25,.2,.38,.33,.38],["s","#ff8fa8",.1,.7,.25,.08],["s","#ff8fa8",-.25,.55,.3,.08],["s","#ff8fa8",.5,.5,.4,.07]]),seta:Pt([["k","#fff3e0",0,.2,0,.1,.4,.1],["e","#e0524a",0,.42,0,.3,.18,.3],["s","#fff",.1,.55,.14,.05],["s","#fff",-.13,.54,.05,.05],["s","#fff",0,.53,-.17,.05]])};function sS(){let n=new sn,e=[],t=[],i=[];for(let s=0;s<6;s++){let r=s*1.05,a=.16+s%3*.05,c=Math.sin(r)*a,o=Math.cos(r)*a,l=.055,u=.34+s%3*.1,f=Math.cos(r)*l,h=-Math.sin(r)*l;e.push(c-f,0,o-h,c+f,0,o+h,c*1.7,u,o*1.7);for(let d=0;d<3;d++){i.push(0,1,0);let m=d===2?1.12:.74;t.push(m,m,m)}}return n.setAttribute("position",new dt(e,3)),n.setAttribute("color",new dt(t,3)),n.setAttribute("normal",new dt(i,3)),n}var id=(n,e,t=[])=>[["b",e,0,1.3,0,4.4,2.6,3.8],["b","#8d7b6c",0,.15,0,4.6,.4,4],["p",n,0,3.5,0,4.1,2,3.6],["b","#6f4a34",0,.95,1.9,1,1.8,.12],["s","#ffc83d",.32,.95,1.98,.06],["b","#fff",-1.4,1.5,1.88,.95,.95,.1],["b","#fff",1.4,1.5,1.88,.95,.95,.1],["b","#8a5d42",-1.4,.93,1.98,1.05,.2,.25],["b","#8a5d42",1.4,.93,1.98,1.05,.2,.25],...[-1.7,-1.4,-1.1,1.1,1.4,1.7].map((i,s)=>["s",["#ff7a8a","#ffd84d","#ff9f5a"][s%3],i,1.08,2.02,.12]),["b","#8d7b6c",1.2,3.9,-.6,.55,1.4,.55],...t],sd=[["b","#ffe9a8",-1.4,1.5,1.92,.75,.75,.08],["b","#ffe9a8",1.4,1.5,1.92,.75,.75,.08]];function cd(n,e="#2a2140",t="#fffdf6"){let i=document.createElement("canvas"),s=i.getContext("2d"),r='700 44px "Baloo 2", system-ui, sans-serif';s.font=r;let a=Math.ceil(s.measureText(n).width)+44;i.width=a,i.height=72,s.font=r,s.fillStyle=t,s.beginPath(),s.roundRect(2,2,a-4,68,30),s.fill(),s.fillStyle=e,s.textBaseline="middle",s.textAlign="center",s.fillText(n,a/2,39);let c=new ho(i);c.colorSpace=Dn;let o=new lo(new ma({map:c,depthWrite:!1}));return o.scale.set(a/72*.5,.5,1),o}var wa={a:{value:Vn("#4fb4e8")},b:{value:Vn("#d5f1f2")}},rS=()=>{let n=new nt(new us(330,24,12),new Zn({uniforms:{a:wa.a,b:wa.b},side:rn,depthWrite:!1,fog:!1,vertexShader:"varying float h;void main(){h=normalize(position).y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform vec3 a,b;varying float h;void main(){gl_FragColor=vec4(mix(b,a,smoothstep(-.02,.5,h)),1.);
#include <colorspace_fragment>
}`}));return n.renderOrder=-1,n};function aS(n,e){let t=new Ai("#e2f6ff","#9a8f6a",1.7),i=new wi("#fff0d0",2.5);i.castShadow=!0,i.shadow.mapSize.set(1536,1536);let s=i.shadow.camera;return s.left=s.bottom=-e,s.right=s.top=e,s.near=1,s.far=120,i.shadow.bias=-6e-4,i.shadow.normalBias=.04,n.add(t,i,i.target),{hemi:t,sol:i}}function Ag(){let n=new Ei;n.fog=new oo("#d5f1f2",60,190);let{hemi:e,sol:t}=aS(n,26),i=rS();n.add(i);let s=Ru(77),r=60,a=40,c=new hs({vertexColors:!0});for(let U=-2;U<2;U++)for(let k=-2;k<2;k++){let L=new qi(r,r,a,a).rotateX(-Math.PI/2).translate(U*r+r/2,0,k*r+r/2),Y=L.attributes.position,V=new Float32Array(Y.count*3),j=L.attributes.normal;for(let se=0;se<Y.count;se++){let Ee=Y.getX(se),J=Y.getZ(se),le=vt(Ee,J),q=vt(Ee+.8,J)-le,fe=vt(Ee,J+.8)-le,he=1/Math.hypot(q,.8,fe);Y.setY(se,le),j.setXYZ(se,-q*he,.8*he,-fe*he);let Oe=nS(Ee,J,le,Math.hypot(q,fe)/.8);V.set([Oe.r,Oe.g,Oe.b],se*3)}L.setAttribute("color",new nn(V,3)),L.computeBoundingSphere();let re=new nt(L,c);re.receiveShadow=!0,n.add(re)}{let U=new qi(440,440,176,176).rotateX(-Math.PI/2),k=U.attributes.position,L=new Float32Array(k.count);for(let j=0;j<k.count;j++)L[j]=Math.hypot(k.getX(j),k.getZ(j))>135?4:-vt(k.getX(j),k.getZ(j));U.setAttribute("d",new nn(L,1));let Y=new Zn({transparent:!0,fog:!0,uniforms:{..._u.clone(be.fog),uT:rd,luz:{value:1}},vertexShader:`attribute float d;uniform float uT;varying float D;varying vec2 P;
#include <fog_pars_vertex>
void main(){D=d;P=position.xz;vec3 q=position;q.y+=sin(uT*1.1+P.x*.25)*.05+cos(uT*.9+P.y*.3)*.05;vec4 mvPosition=modelViewMatrix*vec4(q,1.);gl_Position=projectionMatrix*mvPosition;
#include <fog_vertex>
}`,fragmentShader:`uniform float uT,luz;varying float D;varying vec2 P;
#include <fog_pars_fragment>
void main(){float o=sin(P.x*.7+uT)*.5+sin(P.y*.9-uT*.8+P.x*.3)*.5;vec3 c=mix(vec3(.27,.78,.8),vec3(.06,.4,.68),smoothstep(.1,3.,D));c+=smoothstep(.82,.9,sin(P.x*.55+o*1.4+uT*.5)*sin(P.y*.6-o+uT*.35))*.12;float f=smoothstep(.34,.2,D+sin(uT*1.4+P.x*.4+P.y*.3)*.09+o*.04);c=mix(c,vec3(1.),f*.85);gl_FragColor=vec4(c*luz,mix(.62,.93,smoothstep(0.,1.6,D))+f*.3);
#include <colorspace_fragment>
#include <fog_fragment>
}`}),V=new nt(U,Y);V.position.y=0,n.add(V),n.userData.agua=Y}let o=(U,k,L,Y=0,V,j)=>{let re=new Jt,se=vt(k,L),Ee=new nt(Pt(U),Qn);Ee.castShadow=Ee.receiveShadow=!0,re.add(Ee),j&&re.add(new nt(Pt(j),Ii)),re.position.set(k,se,L),re.rotation.y=Y,n.add(re);let J=Math.cos(Y),le=Math.sin(Y);for(let[q,fe,he]of V||[])Mg(k+q*J+fe*le,L-q*le+fe*J,he);return re},l=[[-1.3,-.9,1.35],[1.3,-.9,1.35],[-1.3,.9,1.35],[1.3,.9,1.35],[0,0,1.6],[0,.9,1.2]],u=(U,k,L,Y=0)=>{let V=cd(k);V.position.set(0,L,Y),V.scale.multiplyScalar(1.7),U.add(V)};u(o(id("#ff6f8a","#fff6ea",[["e","#fff",0,3.1,1.95,.5,.5,.1],["b","#ff4f6e",0,3.1,2.05,.56,.18,.1],["b","#ff4f6e",0,3.1,2.05,.18,.56,.1]]),...ke.cura,.5,l,sd),"Casa de curas",5.4),u(o(id("#3f8fd0","#fff1d6",[...[-2,-1,0,1,2].map(U=>["b",U%2?"#fff":"#3f8fd0",U*.85,2.35,2.35,.85,.1,1.1,.35])]),...ke.tienda,-.5,l,sd),"Tienda",5.4);for(let[U,k,L,Y,V]of[["#e0913f","#fbe8cf",-23,48,1.4],["#6aa84f","#fff6e4",-14,61,2.7],["#9a74c9","#fdeedd",14,49,-1.6]])o(id(U,k),L,Y,V,l,sd);o([["l","#cfc3ae",0,.25,0,1.7,.5,1.7],["l","#69c9e0",0,.47,0,1.45,.1,1.45],["k","#cfc3ae",0,.9,0,.3,1.4,.3],["l","#cfc3ae",0,1.6,0,.7,.14,.7],["l","#5b4a2a",0,1.75,0,.3,.12,.3],["c","#5b4a2a",0,2.65,0,.38,.3,.38]],...ke.pueblo,0,[[0,0,1.75]],[["e","#ffd95a",0,2.15,0,.26,.36,.26]]);let f=o([["k","#fffaf0",0,3,0,2,6,2],["k","#e8553f",0,7,0,1.55,2.2,1.55],["k","#fffaf0",0,9,0,1.25,2,1.25],["l","#5b4a5e",0,10.1,0,1.5,.25,1.5],["l","#5b4a5e",0,12,0,1.1,.15,1.1],["c","#e8553f",0,12.7,0,1.3,1.3,1.3],...[0,1,2,3,4,5].map(U=>["l","#5b4a5e",Math.sin(U*1.047)*.95,11.1,Math.cos(U*1.047)*.95,.05,1.9,.05]),["b","#6f4a34",0,1,1.9,1.1,2,.4],["b","#8fd4e8",0,4.2,1.72,.6,.8,.3]],...ke.faro,-2.6,[[0,0,2.2]]);u(f,"Faro",14.4);let h=new nt(Pt([["e","#ffd95a",0,11.1,0,.55,.75,.55],["e","#fffbe0",0,11,0,.3,.45,.3]]),Ii),d=new nt(new ar(5,46,20,1,!0).rotateX(-Math.PI/2).translate(0,0,23),new Sn({color:"#ffe9a0",transparent:!0,opacity:.16,side:Kn,depthWrite:!1,fog:!1}));d.position.y=11.1,f.add(h,d),h.visible=d.visible=!1;for(let[U,k]of[[-10,47],[2,51],[-7,34],[2,38],[-6,20],[-4,4],[12,58],[-28,-4],[22,6],[8,-20],[-46,-15]])o([["k","#5b4a5e",0,1.1,0,.09,2.2,.09],["l","#5b4a5e",0,2.25,0,.22,.08,.22],["c","#5b4a5e",0,2.8,0,.27,.25,.27]],U,k,0,[[0,0,.15]],[["e","#ffe27a",0,2.48,0,.17,.2,.17]]);o([["e","#b8573a",0,.3,0,.8,.45,1.9],["e","#7a4632",0,.5,0,.62,.32,1.6],["b","#d8a26a",0,.6,.3,1.3,.1,.3]],-44,74,.8,[[0,0,1]]);for(let[U,k]of[["gBosque","#4fc25a"],["gLago","#4aa8f0"],["gVolcan","#ff6a2f"]])for(let L=0;L<5;L++){let Y=L*1.257+.6,V=ke[U][0]+Math.sin(Y)*5.4,j=ke[U][1]+Math.cos(Y)*5.4;o([["b","#b9ad9c",0,.9,0,.7,1.9,.6,.04,L,.05],["b","#a3968a",0,.1,0,1,.3,.9]],V,j,Y,[[0,0,.5]],[["o",k,0,2.3,0,.16,.3,.16]])}let m={},x=(U,k,L,Y,V)=>{let j=U+"|"+Math.floor(k/40)+"|"+Math.floor(L/40);return(m[j]||=[]).push([k,vt(k,L),L,Y,V]),[j,m[j].length-1]},g=(U,k,L)=>xr(U,k)<L+1.4||Kt(U,k,ke.pueblo)<21||Kt(U,k,ke.faro)<6||Kt(U,k,ke.gBosque)<8||Kt(U,k,ke.gLago)<8||Kt(U,k,ke.gVolcan)<8||Kt(U,k,ke.volcan)<13||!yr(U,k,L);for(let U=0;U<2600;U++){let k=(s()-.5)*220,L=(s()-.5)*220;if(vt(k,L)<.5)continue;let V=Bs(k,L),j=s(),re=.8+s()*.55,se=null,Ee=.4;if(V==="bosque"?se=j<.3?"pino":j<.52?"roble":j<.6?"seta":j<.68?"arb":0:V==="pradera"?se=j<.055?"roble":j<.1?"arb":j<.12?"roca":j<.14?"pino":0:V==="playa"?se=j<.16?"palma":j<.19?"roca":0:V==="volcan"?se=j<.09?"roca":j<.14?"seco":0:V==="lago"&&(se=j<.06?"roble":j<.13?"arb":j<.16?"roca":0),!se||(Ee=se==="roca"?.75*re:se==="seta"||se==="arb"?.3:.35,g(k,L,se==="roble"||se==="pino"?1:Ee)))continue;let[J,le]=x(se,k,L,re,s()*6.3);Li.push({i:Li.length,k:se,x:k,z:L,s:re,c:J,n:le,r:Ee,col:Mg(k,L,Ee),v:0})}let p=new Xt,y=new $e;for(let U in m){let k=U.split("|")[0],L=new jn(iS[k],k==="roca"?Qn:Sg,m[U].length);m[U].forEach(([Y,V,j,re,se],Ee)=>{p.position.set(Y,V-.06,j),p.rotation.set(0,se,0),p.scale.setScalar(re),p.updateMatrix(),L.setMatrixAt(Ee,p.matrix),L.setColorAt(Ee,y.setHSL(.1,.1,.86+se%1*.14))}),L.castShadow=!0,L.computeBoundingSphere(),n.add(L);for(let Y of Li)Y.c===U&&(Y.m=L,Y.mat=new ht,L.getMatrixAt(Y.n,Y.mat))}let E=sS(),T=[],A={},S=Pt([["s","#fff",0,.3,0,.075,.04,.075],["s","#ffc83d",0,.33,0,.035],["l","#4b9a45",0,.14,0,.012,.28,.012]]);for(let U=0;U<26e3;U++){let k=(s()-.5)*214,L=(s()-.5)*214,Y=vt(k,L);if(Y<1.3||xr(k,L)<1.9||Kt(k,L,ke.pueblo)<9||Kt(k,L,ke.volcan)<40||_r(k*.08+40,L*.08)<-.25)continue;let V=Math.floor(k/18)+"|"+Math.floor(L/18);(A[V]||=[]).push([k,Y,L,s()])}let _=["#ffffff","#ffb3c8","#ffe27a","#b9a2ff"];for(let U in A){let k=A[U],L=k.filter(V=>V[3]>.955),Y=new jn(E,ad,k.length);if(k.forEach(([V,j,re,se],Ee)=>{p.position.set(V,j-.03,re),p.rotation.set(0,se*20,0),p.scale.setScalar(.8+se*.7),p.updateMatrix(),Y.setMatrixAt(Ee,p.matrix),Y.setColorAt(Ee,y.copy(Kt(V,re,ke.bosque)<38?Gn.bos:Gn.hier).multiplyScalar(1.02+se*7%1*.24))}),Y.receiveShadow=!0,Y.computeBoundingSphere(),n.add(Y),T.push(Y),L.length){let V=new jn(S,Sg,L.length);L.forEach(([j,re,se,Ee],J)=>{p.position.set(j+.3,re,se),p.scale.setScalar(1.2),p.updateMatrix(),V.setMatrixAt(J,p.matrix),V.setColorAt(J,y.set(_[Math.floor(Ee*1e4)%4]))}),V.computeBoundingSphere(),n.add(V),T.push(V)}}let M=new Sn({color:"#ffffff",fog:!1,transparent:!0,opacity:.93}),I=Pt([["e","#fff",0,0,0,9,3,5],["e","#fff",7,-.6,1,6,2.2,4],["e","#fff",-7,-.7,0,6,2,4],["e","#fff",1,2.4,0,5.4,2.6,4]]),C=new jn(I,M,14),z=Array.from({length:14},()=>[s()*400-200,48+s()*26,s()*400-200,.7+s()*.9]);C.frustumCulled=!1,n.add(C);let H=new jn(new us(1,10,8),new hs({color:"#cfc4cc",transparent:!0,opacity:.6}),12);H.frustumCulled=!1,n.add(H);let N={d:["#4fb4e8","#d5f1f2","#fff0d0","#e2f6ff","#9a8f6a",2.5,1.7],o:["#5b78c9","#ffc79a","#ffc084","#ffe6d2","#9a8468",2.4,1.75],n:["#18265e","#40599a","#a9c0ff","#8fa4e8","#5a5a8c",1.5,1.75]},W={};for(let U in N)W[U]=N[U].map(k=>typeof k=="string"?Vn(k):k);return{e:n,sol:t,faro:U=>{h.visible=d.visible=U},act(U,k,L){rd.value=U%1e3;let Y=[["o",0],["d",.1],["d",.66],["o",.75],["n",.82],["n",.94],["o",1]],V=1;for(;Y[V][1]<L;)V++;let j=(L-Y[V-1][1])/(Y[V][1]-Y[V-1][1]),re=W[Y[V-1][0]],se=W[Y[V][0]];wa.a.value.lerpColors(re[0],se[0],j),wa.b.value.lerpColors(re[1],se[1],j),n.fog.color.copy(wa.b.value),t.color.lerpColors(re[2],se[2],j),e.color.lerpColors(re[3],se[3],j),e.groundColor.lerpColors(re[4],se[4],j),t.intensity=Fs(re[5],se[5],j),e.intensity=Fs(re[6],se[6],j),n.userData.agua.uniforms.luz.value=t.intensity/2.5*.55+.45,M.color.copy(wa.b.value).lerp(t.color,.6);let Ee=L*5,J=26/768;t.target.position.set(Math.round(k.x/J)*J,k.y,Math.round(k.z/J)*J),t.position.copy(t.target.position).add(oS.set(Math.cos(Ee)*22,34,20+Math.sin(Ee)*6)),i.position.set(k.x,0,k.z);for(let le of T)le.visible=Math.hypot(le.boundingSphere.center.x-k.x,le.boundingSphere.center.z-k.z)<58;d.rotation.y=U*.5,z.forEach(([le,q,fe,he],Oe)=>{p.position.set((le+U*1.1+200)%400-200,q,fe),p.rotation.set(0,Oe,0),p.scale.setScalar(he),p.updateMatrix(),C.setMatrixAt(Oe,p.matrix)}),C.instanceMatrix.needsUpdate=!0;for(let le=0;le<12;le++){let q=(U*.06+le/12)%1;p.position.set(ke.volcan[0]+7+q*9+Math.sin(le*9)*1.4,20+q*24,ke.volcan[1]-7+Math.cos(le*5)*1.4),p.scale.setScalar((.6+q*3.4)*Math.min(1,(1-q)*4)),p.updateMatrix(),H.setMatrixAt(le,p.matrix)}H.instanceMatrix.needsUpdate=!0}}}var oS=new F;var cS=new ht().makeScale(0,0,0);function zo(n,e){n.fuera=!e,n.col[2]=e?n.r:-9,n.m.setMatrixAt(n.n,e?n.mat:cS),n.m.instanceMatrix.needsUpdate=!0}var Tg=new ht;function ld(n,e){Tg.makeRotationZ(e).premultiply(lS.makeTranslation(n.x,vt(n.x,n.z),n.z)).multiply(uS.makeTranslation(-n.x,-vt(n.x,n.z),-n.z)).multiply(n.mat),n.m.setMatrixAt(n.n,Tg),n.m.instanceMatrix.needsUpdate=!0}var lS=new ht,uS=new ht;var Pu={Neutro:"#8d8797",Brasa:"#f0532d",Marea:"#2a8fe0",Brote:"#3fa446",Chispa:"#e0a800",Roca:"#a0713f",Viento:"#35a9a0"},hS={Brasa:["Brote"],Marea:["Brasa","Roca"],Brote:["Marea","Roca"],Chispa:["Marea","Viento"],Roca:["Brasa","Viento","Chispa"],Viento:["Brote"],Neutro:[]},fS={Brasa:["Marea","Roca","Brasa"],Marea:["Brote","Marea"],Brote:["Brasa","Viento","Brote"],Chispa:["Chispa","Roca","Brote"],Roca:["Roca","Marea","Brote"],Viento:["Roca","Chispa"],Neutro:["Roca"]},Iu=(n,e)=>hS[n].includes(e)?2:fS[n].includes(e)?.5:1,Ke={topetazo:{n:"Topetazo",t:"Neutro",p:40,ac:100,u:35,d:"Un golpe sencillo."},embestida:{n:"Embestida",t:"Neutro",p:70,ac:90,u:15,d:"Golpe fuerte que a veces falla."},bufido:{n:"Bufido",t:"Neutro",p:0,ac:100,u:25,ef:["baja","atq",1],d:"Baja el ataque del rival."},coraza:{n:"Coraza",t:"Neutro",p:0,ac:0,u:20,ef:["sube","def",1],d:"Sube tu defensa."},brio:{n:"Br\xEDo",t:"Neutro",p:0,ac:0,u:20,ef:["sube","atq",1],d:"Sube tu ataque."},arrullo:{n:"Arrullo",t:"Neutro",p:0,ac:70,u:12,ef:["estado","sue\xF1o",1],d:"Duerme al rival."},respiro:{n:"Respiro",t:"Neutro",p:0,ac:0,u:8,ef:["cura",.5],d:"Recupera la mitad de la vida."},ascua:{n:"Chisporroteo",t:"Brasa",p:40,ac:100,u:25,ef:["estado","quemado",.1],d:"Puede quemar."},cornada:{n:"Cornada ardiente",t:"Brasa",p:65,ac:95,u:15,ef:["estado","quemado",.15],d:"Puede quemar."},hoguera:{n:"Gran hoguera",t:"Brasa",p:95,ac:85,u:6,ef:["estado","quemado",.3],d:"Muy potente. Quema a menudo."},salpicon:{n:"Salpic\xF3n",t:"Marea",p:40,ac:100,u:25,d:"Un chorro de agua."},resaca:{n:"Resaca",t:"Marea",p:65,ac:95,u:15,ef:["baja","vel",.3],d:"Puede frenar al rival."},marejada:{n:"Marejada",t:"Marea",p:92,ac:87,u:6,d:"Una ola enorme."},hojazo:{n:"Hojazo",t:"Brote",p:40,ac:100,u:25,d:"Una hoja afilada."},raices:{n:"Ra\xEDces ladronas",t:"Brote",p:55,ac:100,u:12,ef:["drena",.5],d:"Te cura la mitad del da\xF1o."},bosque:{n:"Bosque furioso",t:"Brote",p:90,ac:88,u:6,d:"Todo el bosque ataca."},calambre:{n:"Calambre",t:"Chispa",p:40,ac:100,u:25,ef:["estado","paralizado",.1],d:"Puede paralizar."},descarga:{n:"Latigazo el\xE9ctrico",t:"Chispa",p:65,ac:95,u:14,ef:["estado","paralizado",.2],d:"Puede paralizar."},tormenta:{n:"Torment\xF3n",t:"Chispa",p:95,ac:80,u:6,ef:["estado","paralizado",.3],d:"Muy potente, falla m\xE1s."},pedrada:{n:"Pedrada",t:"Roca",p:45,ac:95,u:25,d:"Lanza un pedrusco."},alud:{n:"Alud",t:"Roca",p:75,ac:90,u:12,d:"Una avalancha de rocas."},soplido:{n:"Soplido",t:"Viento",p:40,ac:100,u:25,d:"Una racha de aire."},picado:{n:"Picado",t:"Viento",p:62,ac:95,u:15,ef:["critico"],d:"Da golpes cr\xEDticos a menudo."},vendaval:{n:"Vendaval",t:"Viento",p:90,ac:86,u:6,d:"Un viento que lo arrasa todo."}},wg={topetazo:"Topetazo",embestida:"Embestida",bufido:"Bufido",coraza:"Coraza",brio:"Br\xEDo",arrullo:"Arrullo",respiro:"Respiro",ascua:"Chispas",cornada:"Cornada",hoguera:"Hoguera",salpicon:"Salpic\xF3n",resaca:"Resaca",marejada:"Marejada",hojazo:"Hojazo",raices:"Ra\xEDces",bosque:"Bosque",calambre:"Calambre",descarga:"Latigazo",tormenta:"Tormenta",pedrada:"Pedrada",alud:"Alud",soplido:"Soplido",picado:"Picado",vendaval:"Vendaval"},_s=n=>{let e=Ke[n];return e.p?e.p>80?"zona":e.t==="Neutro"||n==="picado"||n==="cornada"?"cuerpo":"lanza":e.ef[0]==="estado"||e.ef[0]==="baja"?"lanza":"apoyo"},ud=n=>{let e=Ke[n];return e.p?e.p>80?8:e.p>50?3.4:1.15:e.ef[0]==="cura"?24:11},Ye={chivasca:{n:"Chivasca",t:"Brasa",b:[52,58,48,62],r:.3,x:64,evo:["cabrascua",14],d:"Cabrita con dos ascuas por cuernos. Cuando se enfada, echan chispas.",m:[[1,"topetazo"],[1,"bufido"],[5,"ascua"],[9,"brio"],[13,"cornada"],[20,"embestida"],[26,"hoguera"]]},cabrascua:{n:"Cabrascua",t:"Brasa",b:[70,86,64,84],r:.1,x:142,d:"Sus cuernos alumbran la monta\xF1a de noche. Trepa por paredes imposibles.",evo:["rescoldron",26],m:[[1,"topetazo"],[1,"ascua"],[13,"cornada"],[20,"embestida"],[26,"hoguera"]]},narvito:{n:"Narvito",t:"Marea",b:[58,52,54,48],r:.3,x:64,evo:["narvalor",14],d:"Se desliza por la arena sobre la barriga. El cuerno le zumba cuando va a llover.",m:[[1,"topetazo"],[1,"coraza"],[5,"salpicon"],[9,"arrullo"],[13,"resaca"],[20,"embestida"],[26,"marejada"]]},narvalor:{n:"Narvalor",t:"Marea",b:[88,76,76,62],r:.1,x:142,d:"Protege las barcas perdidas en la bruma gui\xE1ndolas con su cuerno.",evo:["leviatuno",26],m:[[1,"topetazo"],[1,"salpicon"],[13,"resaca"],[20,"embestida"],[26,"marejada"]]},musgopo:{n:"Musgopo",t:"Brote",b:[54,52,60,40],r:.3,x:64,evo:["musgoran",14],d:"Topillo con un gorro de musgo. Si lo riegas, le sale una flor.",m:[[1,"topetazo"],[1,"coraza"],[5,"hojazo"],[9,"respiro"],[13,"raices"],[20,"embestida"],[26,"bosque"]]},musgoran:{n:"Musgor\xE1n",t:"Brote",b:[84,78,88,48],r:.1,x:142,d:"Lleva un jard\xEDn entero a la espalda y excava t\xFAneles de una punta a otra de la isla.",evo:["silvasauro",26],m:[[1,"topetazo"],[1,"hojazo"],[13,"raices"],[20,"embestida"],[26,"bosque"]]},zumbix:{n:"Zumbix",t:"Chispa",b:[40,52,42,66],r:.5,x:56,evo:["zumbarion",13],d:"Guarda la electricidad de las tormentas en la bombilla de su cola.",m:[[1,"topetazo"],[4,"calambre"],[8,"brio"],[12,"descarga"],[24,"tormenta"]]},zumbarion:{n:"Zumbari\xF3n",t:"Chispa",b:[64,84,66,92],r:.15,x:136,d:"Cuando bate las cuatro alas, se apagan las farolas del pueblo.",m:[[1,"topetazo"],[1,"calambre"],[12,"descarga"],[18,"picado"],[24,"tormenta"]]},plumeta:{n:"Plumeta",t:"Viento",b:[42,48,42,58],r:.6,x:50,evo:["vendavala",12],d:"Tan redonda que el viento la hace rodar. No parece importarle.",m:[[1,"topetazo"],[3,"soplido"],[7,"bufido"],[11,"picado"],[23,"vendaval"]]},vendavala:{n:"Vendavala",t:"Viento",b:[68,78,64,90],r:.18,x:132,d:"Anuncia los cambios de tiempo con un canto que se oye en toda la isla.",m:[[1,"topetazo"],[1,"soplido"],[11,"picado"],[17,"embestida"],[23,"vendaval"]]},guijo:{n:"Guijo",t:"Roca",b:[46,54,74,24],r:.5,x:58,evo:["penazor",15],d:"Duerme como una piedra. De hecho, es una piedra.",m:[[1,"topetazo"],[3,"coraza"],[6,"pedrada"],[14,"alud"],[20,"embestida"]]},penazor:{n:"Pe\xF1azor",t:"Roca",b:[76,88,108,36],r:.12,x:140,d:"Los cristales de su espalda crecen un dedo cada cien a\xF1os.",m:[[1,"topetazo"],[1,"pedrada"],[14,"alud"],[20,"embestida"],[24,"brio"]]},medulina:{n:"Medulina",t:"Marea",b:[60,56,48,50],r:.4,x:66,d:"Flota sobre la orilla al atardecer. Su luz arrulla a quien la mira.",evoCon:["perla","medusarca"],m:[[1,"salpicon"],[5,"arrullo"],[10,"calambre"],[14,"resaca"],[22,"marejada"]]},tiznito:{n:"Tiznito",t:"Brasa",b:[46,66,40,68],r:.4,x:68,d:"Una bola de holl\xEDn con mal genio que vive en las grietas calientes.",m:[[1,"topetazo"],[4,"ascua"],[9,"bufido"],[15,"cornada"],[24,"hoguera"]]},rescoldron:{n:"Rescoldr\xF3n",t:"Brasa",b:[90,110,86,104],r:.05,x:220,d:"Drag\xF3n de cuernos ardientes. Sus alas de lava encienden las nubes al amanecer.",m:[[1,"topetazo"],[1,"ascua"],[13,"cornada"],[20,"embestida"],[26,"hoguera"],[34,"vendaval"]]},leviatuno:{n:"Leviatuno",t:"Marea",b:[112,98,98,78],r:.05,x:220,d:"Plesiosaurio de cuerno dorado. Los marineros lo confunden con una isla.",m:[[1,"topetazo"],[1,"salpicon"],[13,"resaca"],[20,"embestida"],[26,"marejada"],[34,"respiro"]]},silvasauro:{n:"Silvasauro",t:"Brote",b:[108,100,114,56],r:.05,x:220,d:"Dinosaurio acorazado con un bosque a cuestas. Un golpe de su maza tumba un roble.",m:[[1,"topetazo"],[1,"hojazo"],[13,"raices"],[20,"embestida"],[26,"bosque"],[34,"alud"]]},cascarin:{n:"Cascar\xEDn",t:"Roca",b:[48,60,46,50],r:.35,x:62,evo:["mordonte",12],d:"Dinosaurio que no se decide a salir del huevo. Muerde todo lo que se mueve.",m:[[1,"topetazo"],[1,"bufido"],[6,"pedrada"],[11,"embestida"],[16,"alud"]]},mordonte:{n:"Mordonte",t:"Roca",b:[70,84,64,66],r:.14,x:140,evo:["tiranerax",24],d:"Ya no cabe en el huevo, pero lleva un trozo de c\xE1scara en la cabeza.",m:[[1,"topetazo"],[1,"pedrada"],[11,"embestida"],[16,"alud"],[22,"brio"]]},tiranerax:{n:"Tiranerax",t:"Roca",b:[96,118,90,78],r:.05,x:225,d:"El suelo tiembla dos minutos antes de que aparezca. Aprov\xE9chalos.",m:[[1,"pedrada"],[1,"embestida"],[16,"alud"],[22,"brio"],[30,"cornada"]]},draguin:{n:"Dragu\xEDn",t:"Viento",b:[50,58,50,62],r:.25,x:72,evo:["dracurion",20],d:"Cr\xEDa de drag\xF3n que a\xFAn no sabe volar recto. Aterriza siempre de barriga.",m:[[1,"topetazo"],[4,"soplido"],[9,"ascua"],[13,"picado"],[23,"vendaval"]]},dracurion:{n:"Dracuri\xF3n",t:"Viento",b:[88,100,82,100],r:.08,x:200,d:"Guerrero alado del cielo. Lleva una armadura que nadie le ha visto ponerse.",m:[[1,"soplido"],[1,"ascua"],[13,"picado"],[20,"embestida"],[23,"vendaval"],[30,"hoguera"]]},medusarca:{n:"Medusarca",t:"Marea",b:[92,86,78,76],r:.1,x:150,d:"La reina de las mareas. Su corona brilla con la luz de la luna llena.",m:[[1,"salpicon"],[1,"arrullo"],[10,"calambre"],[14,"resaca"],[22,"marejada"],[28,"descarga"]]},farolion:{n:"Faroli\xF3n",t:"Chispa",b:[92,92,84,88],r:.06,x:260,d:"Dicen que encendi\xF3 el primer farol de la isla. Casi nadie lo ha visto.",m:[[1,"descarga"],[1,"embestida"],[1,"respiro"],[1,"vendaval"],[28,"tormenta"]]}},ko=Object.keys(Ye),hd=["chivasca","narvito","musgopo"],br={pradera:{n:"Pradera del Soplo",nv:[2,4],sp:["plumeta","plumeta","zumbix","guijo","cascarin"],ra:"draguin"},bosque:{n:"Bosque Musgoso",nv:[5,9],sp:["musgopo","zumbix","zumbix","cascarin","plumeta"],ra:"draguin"},lago:{n:"Lago Espejo",nv:[6,10],sp:["narvito","medulina","zumbix"],ra:"narvalor"},playa:{n:"Playa del Faro",nv:[3,7],sp:["medulina","narvito","plumeta","cascarin"],ra:"draguin"},volcan:{n:"Monte Rescoldo",nv:[9,14],sp:["tiznito","guijo","tiznito","chivasca","draguin"],ra:"mordonte"},pueblo:{n:"Villa Candil"}},yt={candil:{n:"Candil",c:40,d:"Para capturar brumos salvajes.",f:1},candilon:{n:"Gran candil",c:110,d:"Captura mucho mejor.",f:2},baya:{n:"Baya dulce",c:40,d:"Recupera 30 de vida.",v:30},bayon:{n:"Baya dorada",c:120,d:"Recupera 90 de vida y quita el estado.",v:90,e:1},guiso:{n:"Guiso de la isla",c:0,d:"Recupera 70 de vida.",v:70},cebo:{n:"Cebo de miel",c:150,d:"Durante tres minutos salen m\xE1s criaturas raras.",cebo:180},perla:{n:"Perla de luna",c:0,d:"Algunas criaturas evolucionan al tocarla.",evo:1},tonico:{n:"T\xF3nico",c:400,d:"Sube un nivel al momento.",nivel:1},colmillo:{n:"Colmillo de rex",c:350,d:"Amuleto: m\xE1s ataque.",am:"atq"},escama:{n:"Escama antigua",c:350,d:"Amuleto: m\xE1s defensa.",am:"def"},pluma:{n:"Pluma veloz",c:350,d:"Amuleto: m\xE1s velocidad.",am:"vel"},trebol:{n:"Tr\xE9bol sanador",c:500,d:"Amuleto: cura un poco cada turno.",am:"cura"}},Mr=n=>Math.floor(.75*n*n*n),It=n=>{let e=yt[n.ob]?.am,t=Ye[n.e],i=n.nv,s=n.iv,r=(a,c)=>Math.floor((Math.floor((2*t.b[a]+s[a])*i/100)+5)*(e===c?1.15:1));return{ps:Math.floor((2*t.b[0]+s[0])*i/72)+i+14,atq:r(1,"atq"),def:r(2,"def"),vel:r(3,"vel")}},Cg=(n,e)=>{let t=[];for(let[i,s]of Ye[n].m)i<=e&&!t.includes(s)&&t.push(s);return t.slice(-4)};function Di(n,e,t=Math.random,i){let s={e:n,nv:e,iv:[0,1,2,3].map(()=>Math.floor(t()*24)),raro:i??t()<.025,exp:Mr(e),est:null,id:Math.random().toString(36).slice(2,9)};return s.m=Cg(n,e).map(r=>({m:r,u:Ke[r].u})),s.ps=It(s).ps,s}var zs=n=>(n.ps=It(n).ps,n.est=null,n.sue=0,n.m.forEach(e=>e.u=Ke[e.m].u),n),Bt=n=>n.mote||Ye[n.e].n;function Ca(n){if(!n||!Object.hasOwn(Ye,n.e))return null;let e=(s,r,a)=>Math.max(r,Math.min(a,Math.floor(+s)||r)),t=e(n.nv,1,100),i={e:n.e,nv:t,iv:[0,1,2,3].map(s=>e(n.iv?.[s],0,23)),raro:!!n.raro,exp:Mr(t),est:null,id:Math.random().toString(36).slice(2,9)};return i.m=(Array.isArray(n.m)?n.m:[]).filter(s=>s&&Object.hasOwn(Ke,s.m)).slice(0,4).map(s=>({m:s.m,u:Ke[s.m].u})),i.m.length||(i.m=Cg(i.e,t).map(s=>({m:s,u:Ke[s].u}))),Object.hasOwn(yt,n.ob)&&yt[n.ob].am&&(i.ob=n.ob),typeof n.mote=="string"&&n.mote&&(i.mote=n.mote.slice(0,12)),i.ps=It(i).ps,i}var we=n=>document.querySelector(n),Ki=n=>String(n).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]);var Tr=n=>`<span class="ti" style="background:${Pu[n]}">${n}</span>`,Uu=(n,e)=>{let t=Math.max(0,n/e*100);return`<span class="vi"><i class="${t<22?"b":t<50?"m":""}" style="width:${t}%"></i></span>`},Go,Ra,Lu,fd={};function Er(n,e){let t=n+(e?"*":"");if(fd[t])return fd[t];if(!Go){Go=new ps({antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),Go.setSize(200,200),Ra=new Ei,Lu=new Zt(24,1,.1,60),Ra.add(new Ai("#eef8ff","#a98",1.9));let l=new wi("#fff3dd",2.4);l.position.set(-3,5,6),Ra.add(l)}let i=Ji(n,e),s=i.userData;ms(i,.4-s.f),i.rotation.y=.5,Ra.add(i);let r=new ui().setFromObject(i),a=r.getCenter(new F),c=r.getSize(new F),o=Math.max(c.x,c.y)*2.75;return Lu.position.set(a.x,a.y+o*.12,a.z+o),Lu.lookAt(a),Go.render(Ra,Lu),Ra.remove(i),fd[t]=Go.domElement.toDataURL()}var Pa=(n,e,t="")=>`<img class="${t}" src="${Er(n,e)}" alt="">`,Wt=null,dd=!1;var Du="",Fn=(n,e,t,i="triangle",s=.1,r=n)=>{let a=Wt.createOscillator(),c=Wt.createGain(),o=Wt.currentTime+e;a.type=i,a.frequency.setValueAtTime(n,o),a.frequency.exponentialRampToValueAtTime(Math.max(20,r),o+t),c.gain.setValueAtTime(0,o),c.gain.linearRampToValueAtTime(s,o+.01),c.gain.exponentialRampToValueAtTime(1e-4,o+t),a.connect(c).connect(Wt.destination),a.start(o),a.stop(o+t+.02)},Rg=(n,e,t)=>{let i=Wt.createBuffer(1,Wt.sampleRate*n,Wt.sampleRate),s=i.getChannelData(0);for(let o=0;o<s.length;o++)s[o]=(Math.random()*2-1)*(1-o/s.length)**2;let r=Wt.createBufferSource(),a=Wt.createBiquadFilter(),c=Wt.createGain();r.buffer=i,a.type="lowpass",a.frequency.value=t,c.gain.value=e,r.connect(a).connect(c).connect(Wt.destination),r.start()},dS={toque:()=>Fn(660,0,.07,"sine",.07),golpe:()=>{Rg(.18,.35,1400),Fn(150,0,.16,"square",.07,60)},fuerte:()=>{Rg(.3,.5,2200),Fn(190,0,.26,"square",.09,45)},magia:()=>[520,700,930].forEach((n,e)=>Fn(n,e*.05,.2,"sine",.06,n*1.3)),fallo:()=>Fn(300,0,.25,"sine",.08,150),cura:()=>[523,659,784,1047].forEach((n,e)=>Fn(n,e*.09,.3,"sine",.08)),nivel:()=>[523,659,784,1047,1319].forEach((n,e)=>Fn(n,e*.08,.28,"triangle",.1)),captura:()=>[392,523,659,784,659,1047].forEach((n,e)=>Fn(n,e*.12,.3,"triangle",.1)),tic:()=>Fn(880,0,.09,"square",.04),cae:()=>Fn(420,0,.6,"triangle",.11,70),alerta:()=>[784,1175].forEach((n,e)=>Fn(n,e*.09,.16,"square",.06)),cosa:()=>[784,988,1319].forEach((n,e)=>Fn(n,e*.06,.2,"sine",.09)),salto:()=>Fn(280,0,.18,"sine",.07,560)},Ie=n=>{if(Wt&&!dd&&Wt.state==="running")try{dS[n]()}catch{}},Ou=()=>{try{Wt??=new(window.AudioContext||window.webkitAudioContext),Wt.state!=="running"&&Wt.resume()}catch{}},pd=n=>{dd=n},Pg={mundo:[.36,[0,4,7,9,7,4,2,-1,0,4,7,12,11,7,9,-99],[0,0,5,7]],lucha:[.17,[0,7,3,7,10,7,3,7,0,8,3,8,12,10,8,7],[0,0,-4,-2]]},pS=0,Sr=0,Vo=n=>{Du=n};setInterval(()=>{if(!Wt||dd||document.hidden||Wt.state!=="running"||!Pg[Du]){Sr=0;return}(!Sr||Sr<Wt.currentTime)&&(Sr=Wt.currentTime+.05);let[n,e,t]=Pg[Du];for(;Sr<Wt.currentTime+.5;){let i=pS++%64,s=t[Math.floor(i/16)],r=e[i%16],a=Sr-Wt.currentTime;r>-99&&(Du==="lucha"||Math.random()<.72)&&Fn(392*2**((r+s)/12),a,n*1.7,"sine",.022),i%4===0&&Fn(98*2**((s+(i%8?7:0))/12),a,n*3,"triangle",.035),Sr+=n}},200);function Ge(n){let e=document.createElement("p");for(e.textContent=n,we("#avi").append(e);we("#avi").children.length>3;)we("#avi").firstChild.remove();setTimeout(()=>e.remove(),3200)}async function zt(n,...e){let t=we("#dia");t.querySelector("b").textContent=n,t.querySelector("b").hidden=!n,t.hidden=!1;for(let i of e)t.querySelector("span").textContent=i,await new Promise(s=>{let r=Date.now();t.onclick=()=>{Date.now()-r>180&&(Ie("toque"),s())}});t.hidden=!0}var Nu=null;function at(n,e,{txt:t="",cls:i="",fijo:s=!1}={}){return new Promise(r=>{Nu?.(-1);let a=we("#hoja"),c=we("#ops");a.querySelector("h2").textContent=n,a.querySelector("p").textContent=t,a.querySelector("p").hidden=!t,c.className=i,c.innerHTML=e.map((u,f)=>u.html?`<div>${u.html}</div>`:`<button data-i="${f}" class="${u.pr?"pr":""}" ${u.no?"disabled":""}>${u.img||""}<span>${u.t}${u.s?`<small>${u.s}</small>`:""}</span>${u.d?`<em>${u.d}</em>`:""}</button>`).join("");let o=u=>{Nu=null,a.hidden=!0,c.onclick=a.onclick=null,r(u)};Nu=o;let l=a.querySelector("header button");l.hidden=s,l.onclick=()=>o(-1),c.onclick=u=>{let f=u.target.closest("[data-i]");f&&(Ie("toque"),o(+f.dataset.i))},a.onclick=u=>{u.target===a&&!s&&o(-1)},a.hidden=!1,c.scrollTop=0})}var Ig=()=>Nu?.(-1);async function Ho(n,e,t,i=12,s){let r={x:e},a=at(n,[{html:`<input id="campo" maxlength="${i}" autocomplete="off" autocapitalize="${s?"characters":"words"}" value="${Ki(e)}">`},{t:"Aceptar",pr:1}],{txt:t});return we("#campo").oninput=o=>r.x=o.target.value,await a<0?null:r.x.trim()}var ks=(n,e={})=>{let t=It(n);return{img:Pa(n.e,n.raro),t:`${Ki(Bt(n))}${n.raro?" \u2726":""}`,s:`${Tr(Ye[n.e].t)}${n.est?" \xB7 "+n.est:""}${Uu(n.ps,t.ps)}`,d:`Nv. ${n.nv}<br>${n.ps}/${t.ps}`,...e}};async function Fu(n,e){let t=we("#evo"),i=Bt(n),s=n.ps/It(n).ps;t.innerHTML=`${Pa(n.e,n.raro,"p")}<p>\xA1${Ki(i)} est\xE1 evolucionando!</p>`,t.hidden=!1,Ie("magia"),await new Promise(r=>setTimeout(r,2600)),n.e=e,n.ps=Math.max(1,Math.round(It(n).ps*s)),t.innerHTML=`${Pa(n.e,n.raro)}<p>\xA1Ahora es ${Ki(Ye[e].n)}!</p><button>Seguir</button>`,Ie("captura"),await new Promise(r=>t.querySelector("button").onclick=r),t.hidden=!0}var Wo=async n=>{we("#fun").classList.add("v"),await new Promise(e=>setTimeout(e,320)),await n(),we("#fun").classList.remove("v")};var $d={};kr($d,{V:()=>O,ahoraV:()=>Od,cambiaObj:()=>Fd,candil:()=>qd,chispas:()=>mn,cubre:()=>Vd,dano:()=>Ua,engancha:()=>Fa,ente:()=>Ws,equipo:()=>ts,esquiva:()=>Gd,experiencia:()=>Qo,golpeRemoto:()=>zd,inicia:()=>Ud,llega:()=>Bd,paso:()=>Hd,pasoCandil:()=>Xd,pinta:()=>Rr,pon:()=>Xs,presoAhora:()=>wS,quitaE:()=>ei,suelta:()=>qs,temblor:()=>Wd,usa:()=>$u});var Rd={};kr(Rd,{AL:()=>Lt,AN:()=>mt,LISTA:()=>Sd,PIEZAS:()=>$t,abiertas:()=>Gs,animaObras:()=>Ad,apunta:()=>Cd,base:()=>Td,chocaObra:()=>Ar,clavePieza:()=>La,cosasCerca:()=>wd,fantasma:()=>Yo,mezcla:()=>Vu,monta:()=>$o,obra:()=>Hn,pieza:()=>Ug,pisa:()=>pn,plana:()=>jo,vale:()=>Ed});var mt=2,Lt=2.2,Ia="#b9814e",cn="#8f5f38",xs="#d6a56a",_d="#b3aba2",xd="#8d857e",vd="#cbc3b8",mS=(n,e)=>[0,1,2,3].map(t=>["b",t%2?n:e,-.75+t*.5,0,0,.49,.16,2]),gS=(n,e,t=[])=>{let i=[];for(let s=0;s<4;s++){let r=-.75+s*.5;t.includes(s)||i.push(["b",s%2?n:e,r,Lt/2,0,.5,Lt,.16])}return i},Lg=n=>[["b",n,-.92,Lt/2,0,.16,Lt,.22],["b",n,.92,Lt/2,0,.16,Lt,.22],["b",n,0,Lt-.1,0,2,.2,.22]],_S=(n=()=>0)=>{let e=[["b",xd,0,Lt/2,0,1.94,Lt-.04,.14]];for(let t=0;t<5;t++)for(let i=0;i<3;i++){let s=-.67+i*.67+(t%2?.16:-.1);e.push(["b",(i+t)%3?_d:vd,Math.max(-.72,Math.min(.72,s)),.23+t*.43,0,.6,.38,.22])}return n()?[]:e},$t={suelo:{n:"Suelo",t:"suelo",p:{madera:4},g:[...mS(xs,Ia),["b",cn,0,-.5,0,1.8,.9,1.8]]},sueloP:{n:"Suelo de piedra",t:"suelo",p:{piedra:5},g:[...[0,1,2,3].map(n=>["b",n%3?_d:vd,n%2?.5:-.5,0,n>1?.5:-.5,.98,.16,.98]),["b",xd,0,-.5,0,1.9,.9,1.9]]},pared:{n:"Pared",t:"borde",p:{madera:4},g:[...gS(xs,Ia),["b",cn,0,.12,0,2,.14,.22],["b",cn,0,Lt-.1,0,2,.14,.22]]},paredP:{n:"Pared de piedra",t:"borde",p:{piedra:5},g:_S()},puerta:{n:"Puerta",t:"borde",p:{madera:6},g:Lg(cn),hoja:[["b",Ia,.84,1,0,1.66,1.96,.1],["b",cn,.84,.5,.06,1.5,.14,.04],["b",cn,.84,1.5,.06,1.5,.14,.04],["s","#ffc83d",1.5,1,.08,.07]]},ventana:{n:"Ventana",t:"borde",p:{madera:4,cristal:1},g:[...Lg(cn),["b",xs,0,.4,0,1.8,.8,.16],["b",xs,0,Lt-.3,0,1.8,.3,.16],["b",cn,0,1.35,0,.08,1.1,.1],["b",cn,0,1.35,0,1.7,.08,.1]]},techo:{n:"Tejado",t:"techo",p:{madera:3,hoja:3},g:[0,1,2,3,4].map(n=>["b",n%2?"#d9573a":"#e8764a",0,.16+n*.44,.92-n*.46,2.06,.1,.64,.76])},techoP:{n:"Terraza",t:"suelo",p:{piedra:4},alto:1,g:[["b",_d,0,0,0,2,.16,2],["b",vd,0,.06,0,1.7,.1,1.7]]},escalera:{n:"Escalera",t:"rampa",p:{madera:5},g:[0,1,2,3,4,5].flatMap(n=>[["b",n%2?Ia:xs,0,(n+1)*Lt/6-.08,.83-n*.333,1.7,.14,.36],["b",cn,0,(n+1)*Lt/12,.83-n*.333,1.5,(n+1)*Lt/6-.1,.1]])},valla:{n:"Valla",t:"borde",baja:1,p:{madera:2},g:[["b",cn,-.9,.5,0,.14,1,.14],["b",cn,0,.5,0,.14,1,.14],["b",cn,.9,.5,0,.14,1,.14],["b",xs,0,.4,0,2,.14,.07],["b",xs,0,.78,0,2,.14,.07]]},cama:{n:"Cama",t:"cosa",r:.8,p:{madera:6,hoja:8},d:"Cura a tu equipo y es donde despiertas.",g:[["b",cn,0,.2,0,1.1,.25,1.8],["b",Ia,0,.5,-.88,1.1,.8,.1],["b","#fffdf6",0,.38,0,1,.2,1.7],["b","#3f8fd0",0,.44,.25,1.05,.18,1.2],["e","#fff",0,.54,-.6,.36,.11,.2]]},hoguera:{n:"Hoguera",t:"cosa",r:.45,p:{madera:3,piedra:3},d:"Cocina bayas con hojas y setas.",g:[...[0,1,2,3,4,5].map(n=>["r",xd,Math.sin(n*1.047)*.48,.1,Math.cos(n*1.047)*.48,.16]),["l",cn,0,.14,0,.07,.8,.07,1.57,0,.5],["l",cn,0,.18,0,.07,.8,.07,1.57,0,-.6]],b:[["c","#ff7a1a",0,.5,0,.24,.7,.24],["c","#ffe27a",0,.42,.02,.14,.46,.14]]},farol:{n:"Farol",t:"cosa",r:.15,p:{madera:2,cristal:1},g:[["k","#5b4a5e",0,.8,0,.07,1.6,.07],["l","#5b4a5e",0,1.62,0,.2,.07,.2],["c","#5b4a5e",0,2.12,0,.24,.22,.24]],b:[["e","#ffe27a",0,1.84,0,.15,.18,.15]]},mesa:{n:"Mesa",t:"cosa",r:.7,p:{madera:4},g:[["b",xs,0,.7,0,1.4,.1,.9],...[[-.6,-.35],[.6,-.35],[-.6,.35],[.6,.35]].map(([n,e])=>["b",cn,n,.33,e,.1,.66,.1]),["l","#5fb955",.3,.82,0,.1,.16,.1],["s","#ff8fa8",.3,.95,0,.12]]},silla:{n:"Silla",t:"cosa",r:.3,p:{madera:2},g:[["b",xs,0,.42,0,.5,.08,.5],["b",Ia,0,.8,-.22,.5,.7,.07],...[[-.2,-.2],[.2,-.2],[-.2,.2],[.2,.2]].map(([n,e])=>["b",cn,n,.2,e,.07,.4,.07])]},bandera:{n:"Bandera",t:"cosa",r:.12,p:{madera:3,hoja:4},g:[["k",cn,0,1.8,0,.07,3.6,.07],["b","#ff5a4e",.55,3.1,0,1.1,.7,.05],["s","#ffc83d",0,3.65,0,.11],["e","#ffc83d",.55,3.1,0,.2,.2,.05]]}},Sd=Object.keys($t),xS={},yd=(n,e)=>xS[n+e]??=Pt(e==="h"?$t[n].hoja:e?$t[n].b:$t[n].g),Hn=new Map,vs=null,ys=new Map,md=[],Bu=[],Gs=new Set,Xo=(n,e)=>n*1e3+e,ku=n=>{let[e,t]=[[0,1],[1,0],[0,-1],[-1,0]][n.r];return[n.x*mt+e,n.z*mt+t]},La=n=>{let e=$t[n.k].t;if(e==="borde"){let{x:t,z:i,r:s}=n;return s===2&&(i--,s=0),s===3&&(t--,s=1),`b${t},${i},${n.n},${s}`}return`${e==="suelo"?"s":e[0]}${n.x},${n.z},${n.n}`},Td=(n,e)=>{let t=ys.get(Xo(n,e));if(t?.length)return t[0].y;let i=Math.max(...[[-1,-1],[1,-1],[-1,1],[1,1],[0,0]].map(([s,r])=>vt(n*mt+s,e*mt+r)))+.12;for(let[s,r]of[[1,0],[-1,0],[0,1],[0,-1]]){let a=ys.get(Xo(n+s,e+r));if(a?.length&&Math.abs(a[0].y-i)<1.7)return a[0].y}return+i.toFixed(2)},Qi=(n,e,t,i)=>(ys.get(Xo(n,e))||[]).some(s=>s.n===t&&i(s)),qo=n=>$t[n.k].t==="suelo",bd=n=>$t[n.k].t==="borde"&&!$t[n.k].baja,zu=[[0,1],[1,0],[0,-1],[-1,0]],Dg=(n,e,t)=>Qi(n,e,t,bd)||zu.some(([i,s],r)=>Qi(n+i,e+s,t,a=>bd(a)&&a.r===(r+2)%4));function Ed(n){let e=$t[n.k],t=n.x*mt,i=n.z*mt;if(Hn.get(La(n))&&!Hn.get(La(n)).q)return"Ya hay algo ah\xED";if(vt(t,i)<.25)return"Hay agua";if(Math.hypot(t-ke.pueblo[0],i-ke.pueblo[1])<24||Math.hypot(t-ke.faro[0],i-ke.faro[1])<7||["gBosque","gLago","gVolcan","cima"].some(s=>Math.hypot(t-ke[s][0],i-ke[s][1])<9))return"Aqu\xED no se construye";if(Hn.size>3e3)return"Has llegado al m\xE1ximo de piezas";if(e.t==="suelo")return n.n===0?e.alto?"La terraza va encima de paredes":yr(t,i,.9)?"":"Hay algo en medio: tala o pica antes":Dg(n.x,n.z,n.n-1)||zu.some(([s,r])=>Qi(n.x+s,n.z+r,n.n,qo))?"":"Necesita una pared debajo";if(e.t==="techo")return n.n>0&&(Dg(n.x,n.z,n.n-1)||zu.some(([s,r])=>Qi(n.x+s,n.z+r,n.n,a=>$t[a.k].t==="techo")||Qi(n.x+s,n.z+r,n.n-1,a=>$t[a.k].t==="techo")))?"":"El tejado va encima de una pared: sube un piso";if(e.t==="borde"){let[s,r]=zu[n.r];return e.baja&&n.n===0||Qi(n.x,n.z,n.n,qo)||Qi(n.x+s,n.z+r,n.n,qo)||n.n>0&&Qi(n.x,n.z,n.n-1,a=>bd(a)&&a.r===n.r)?"":"Necesita un suelo"}return n.n>0&&!Qi(n.x,n.z,n.n,qo)?"Necesita un suelo":n.n===0&&!Qi(n.x,n.z,0,qo)&&!yr(t,i,.5)?"Hay algo en medio":""}var gd=new Xt,Md=(n,e)=>{let t=$t[e.k],i=t.t==="borde",[s,r]=i?ku(e):[e.x*mt,e.z*mt],a=!i&&t.t!=="suelo"&&t.t!=="techo";n.position.set(s,e.y+e.n*Lt+(a||i?.08:0),r),n.rotation.set(0,i?e.r%2?Math.PI/2:0:e.r*Math.PI/2,0),(t.t==="suelo"||t.t==="techo")&&n.scale.set(1,1,1)};function $o(n){vs||(vs=new Jt,n.add(vs)),vs.parent!==n&&n.add(vs),md.forEach(t=>{vs.remove(t),t.dispose()}),md=[],Bu.forEach(t=>vs.remove(t.g)),Bu=[],ys=new Map;let e={};for(let[t,i]of Hn){if(i.q)continue;i.c=t;let s=Xo(i.x,i.z);(ys.get(s)||ys.set(s,[]).get(s)).push(i),(e[i.k]||=[]).push(i)}for(let t in e)for(let i of["",$t[t].b?"b":null]){if(i===null)continue;let s=new jn(yd(t,i),i?Ii:Qn,e[t].length);e[t].forEach((r,a)=>{Md(gd,r),gd.updateMatrix(),s.setMatrixAt(a,gd.matrix)}),s.castShadow=s.receiveShadow=!i,s.computeBoundingSphere(),vs.add(s),md.push(s)}for(let t of e.puerta||[]){let i=new Jt,s=new nt(yd("puerta","h"),Qn);s.castShadow=!0,i.add(s),Md(i,t),s.position.x=-.84,vs.add(i),Bu.push({g:i,m:s,p:t})}}var Ad=n=>{for(let e of Bu){let t=Gs.has(e.p.c)?1.5:0;e.m.rotation.y+=(t-e.m.rotation.y)*Math.min(1,n*9)}},Gu=(n,e,t)=>{let i=Math.round(n/mt),s=Math.round(e/mt);for(let r=-1;r<2;r++)for(let a=-1;a<2;a++)for(let c of ys.get(Xo(i+r,s+a))||[])t(c,$t[c.k])};function pn(n,e,t){let i=vt(n,e);return ys.size&&Gu(n,e,(s,r)=>{let a=s.x*mt,c=s.z*mt;if(Math.abs(n-a)>1.02||Math.abs(e-c)>1.02)return;let o=s.y+s.n*Lt,l=null;if(r.t==="suelo")l=o+.1;else if(r.t==="rampa"){let u=s.r*Math.PI/2,f=Math.sin(u)*(n-a)+Math.cos(u)*(e-c);l=o+.1+(1-f)/2*Lt}l!==null&&l<=t+.75&&l>i&&(i=l)}),i}function Ar(n,e,t){ys.size&&Gu(n.x,n.z,(i,s)=>{let r=i.y+i.n*Lt;if(!(t>r+(s.baja?.95:Lt-.25)||t+1.2<r)){if(s.t==="borde"){if(Gs.has(i.c))return;let[a,c]=ku(i),o=i.r%2,l=o?n.z-c:n.x-a,u=o?n.x-a:n.z-c,f=Math.max(0,Math.abs(l)-1),h=e+.1;if(f<e&&Math.abs(u)<h){let d=(u<0?-1:1)*h;if(f>.001&&Math.abs(u)<.1){let m=(l<0?-1:1)*(1+e);o?n.z=c+m:n.x=a+m}else o?n.x=a+d:n.z=c+d}}else if(s.r){let a=n.x-i.x*mt,c=n.z-i.z*mt,o=Math.hypot(a,c),l=s.r+e-.15;o<l&&o>.001&&(n.x=i.x*mt+a/o*l,n.z=i.z*mt+c/o*l)}}})}var wd=(n,e,t)=>{let i=null;return Gu(n,e,(s,r)=>{if(Math.abs(s.y+s.n*Lt-t)>1.4||!["puerta","cama","hoguera"].includes(s.k))return;let[a,c]=r.t==="borde"?ku(s):[s.x*mt,s.z*mt],o=Math.hypot(a-n,c-e);o<1.7&&(!i||o<i.d)&&(i={d:o,p:s})}),i},Cd=(n,e,t)=>{let i=null;return Gu(n,e,(s,r)=>{if(s.n!==t)return;let[a,c]=r.t==="borde"?ku(s):[s.x*mt,s.z*mt],o=Math.hypot(a-n,c-e)+(r.t==="suelo"?.55:0);o<1.9&&(!i||o<i.d)&&(i={d:o,p:s})}),i?.p},Ng=new Sn({color:"#7dff8a",transparent:!0,opacity:.55,depthWrite:!1}),Ni=null;function Yo(n,e,t){if(!e){Ni&&(Ni.visible=!1);return}Ni||(Ni=new nt(void 0,Ng),Ni.scale.setScalar(1.02)),Ni.parent!==n&&n.add(Ni),Ni.geometry=yd(e.k,""),Md(Ni,e),Ni.scale.setScalar(1.03),Ni.visible=!0,Ng.color.set(t?"#7dff8a":"#ff5a5a")}function Ug(n){if(!Array.isArray(n)||!Object.hasOwn($t,n[0]))return null;let e=(t,i,s)=>Number.isInteger(t)&&t>=i&&t<=s;return!e(n[1],-60,60)||!e(n[2],-60,60)||!e(n[3],0,7)||!e(n[4],0,3)||!Number.isFinite(n[5])||Math.abs(n[5])>40||!Number.isFinite(n[6])?null:{k:n[0],x:n[1],z:n[2],n:n[3],r:n[4],y:n[5],t:n[6],q:n[7]?1:0}}var jo=n=>[n.k,n.x,n.z,n.n,n.r,n.y,n.t,n.q?1:0];function Vu(n){let e=0;for(let t of n){let i=Ug(t);if(!i)continue;i.t=Math.min(i.t,Date.now()+6e5);let s=La(i),r=Hn.get(s);(!r||r.t<i.t)&&(Hn.set(s,i),e++)}return e}var Xu={Neutro:["#ffffff","#ffe9c9"],Brasa:["#ff7a1a","#ffd95a","#ff4a1a"],Marea:["#4ab8ff","#d8f4ff","#2a8fe0"],Brote:["#5fc24a","#b8e86a","#2f8a3a"],Chispa:["#fff07a","#ffc400","#ffffff"],Roca:["#a08468","#6b5646","#c9b49a"],Viento:["#d8fff8","#8fe0d8","#ffffff"]},Mt=null,Vs,Nd,Ne=0,Hu=0,An=new Set,Wu=[],Da=[];var kg=new $e,Zo=new Xt,Hs=new F,O={E:An,yo:null,ap:null,obj:null,modo:0,pelea:null,duelo:null,tareas:[],get activa(){return!!O.modo}};function Ud(n){Mt=n,Vs=new jn(new go(1,0),new Sn,150),Vs.frustumCulled=!1,Nd=Array.from({length:150},(e,t)=>(Vs.setColorAt(t,kg.set("#fff")),{p:new F,d:new F,v:0,t:.1,gr:0})),Mt.e.add(Vs,Na),Na.visible=!1}var Na=new nt(new xo(.78,1,32).rotateX(-Math.PI/2),new Sn({color:"#ff5a4e",transparent:!0,opacity:.9,depthWrite:!1})),Od=()=>Ne,Pd=0;function mn(n,e,t,i,s=12,r=3,a=6,c=.14){for(;s--;){let o=Nd[Pd=(Pd+1)%150];o.p.set(n,e,t),o.d.set((Math.random()-.5)*r*2,Math.random()*r,(Math.random()-.5)*r*2),o.v=.35+Math.random()*.5,o.t=c*(.6+Math.random()*.8),o.gr=a,Vs.setColorAt(Pd,kg.set(Array.isArray(i)?i[Math.random()*i.length|0]:i))}Vs.instanceColor.needsUpdate=!0}var Cr=n=>(n.g?.userData.alt||1)*.55+(n.g?.userData.vuela||0),Jo=n=>.35+(n.g?.userData.alt||1)*.24,Oa=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z),kt=n=>n&&n.b.ps>0&&!n.fin;function Ws(n,e,t,i,s){return{b:n,g:s,x:e,z:t,y:pn(e,t,60),bando:i,cd:{},et:{atq:0,def:0,vel:0},etT:0,st:null,stT:0,inv:0,cub:0,vx:0,vz:0,em:0,ex:0,ez:0,an:0,ru:0,pi:.8+Math.random(),gi:Math.random()<.5?1:-1,est:0,gol:0,max:It(n).ps}}var ts=()=>O.duelo?O.duelo.eq:Mt.G().eq,qu=n=>n>=0?(2+n)/2:2/(2-n),Ua=(n,e,t)=>{let i=Ke[t];if(!i.p)return{v:0,ef:1};let s=Iu(i.t,Ye[e.b.e].t),r=It(n.b).atq*qu(n.et.atq)*(n.b.est==="quemado"?.7:1),a=It(e.b).def*qu(e.et.def);return{ef:s,v:Math.max(1,((2*n.b.nv/5+2)*i.p*r/a/50+2)*(i.t===Ye[n.b.e].t?1.5:1)*s*(n.bando===1&&!O.duelo?.78:.5)*(.9+Math.random()*.2))}};function Fa(n){!kt(O.yo)||!kt(n)||(O.modo||(O.modo=1,Rr(),we("#com").hidden=!1,we("#sal").hidden=!0,we("#hud").classList.add("lu"),Ie("alerta"),Vo("lucha"),Mt.G().viLucha||(Mt.G().viLucha=1,Ge("Ahora mueves a tu brumo. Esquiva cuando brille el suelo."))),(!kt(O.obj)||!An.has(O.obj))&&(O.obj=n))}function qs(){O.modo=0,O.obj=null,Na.visible=!1,we("#com").hidden=!0,we("#sal").hidden=!1,we("#hud").classList.remove("lu"),we("#ene").innerHTML="",Vo("mundo"),O.yo&&(O.yo.cub=0,Mt.vuelve?.())}function Xs(n){return An.add(n),n}function ei(n,e=!0){An.delete(n),e&&n.g?.parent?.remove(n.g),O.obj===n&&(O.obj=Gg())}var Gg=()=>{let n=null,e=16;for(let t of An)if(t.bando===1&&kt(t)&&(t.lu||t.pers||t.rem)){let i=O.yo?Oa(t,O.yo):0;i<e&&(e=i,n=t)}return n},Fd=()=>{let n=[...An].filter(e=>e.bando===1&&kt(e)&&Oa(e,O.yo)<16);n.length>1&&(O.obj=n[(n.indexOf(O.obj)+1)%n.length],Ie("toque"))};function Rr(){let n=O.yo?.b;n&&(we("#com").innerHTML=`<button data-c="cambia" ${ts().filter(e=>e.ps>0).length>1?"":"disabled"}>Cambiar</button><button data-c="candil" ${O.duelo||O.pelea?.tr?"disabled":""}>Candil<small>${(Mt.G().bolsa.candil||0)+(Mt.G().bolsa.candilon||0)}</small></button><button data-c="fuera">${O.duelo?"Rendirse":"Salir"}</button>`+[0,1].map(e=>Og(n,e)).join("")+'<button data-c="cubre" class="es">Cubrir</button>'+[2,3].map(e=>Og(n,e)).join("")+'<button data-c="esquiva" class="es">Esquivar</button>')}var Og=(n,e)=>{let t=n.m[e];return t?`<button data-a="${e}" class="at" style="background:${Pu[Ke[t.m].t]}">${wg[t.m]||Ke[t.m].n}<i></i></button>`:"<span></span>"};function $u(n,e,t){if(!kt(n)||n.st==="gol"||n.st==="atq"||n.b.est==="sue\xF1o"||(n.cd[e]||0)>Ne)return!1;let i=Ke[e],s=_s(e);n.cd[e]=Ne+ud(e)*(n.bando===1&&!n.dir?1.25:1),n.cub=0;let r=kt(t)?t:null;r&&(n.ru=Math.atan2(r.x-n.x,r.z-n.z)),n.st="atq",n.mk=e,n.ob=r;let a=n.bando===1&&!n.dir;if(n.stT=Ne+(s==="zona"?.25:a?s==="cuerpo"?.62:.5:.16),n.lanz=0,s==="zona"){let c=r?r.x:n.x+Math.sin(n.ru)*4,o=r?r.z:n.z+Math.cos(n.ru)*4;Dd(c,o,2.3+i.p/90,a?1.05:.55,n,e)}else a&&yS(n,s==="cuerpo"?3.4:6,s==="cuerpo"?1.3:.8,n.stT-Ne);return Ie(s==="zona"?"magia":"toque"),MS(n,e,r),!0}var Fg=new _a(1,36).rotateX(-Math.PI/2),vS=new qi(1,1).rotateX(-Math.PI/2).translate(0,0,.5),Ld=()=>new Sn({color:"#ff4a3a",transparent:!0,opacity:.4,depthWrite:!1});function Dd(n,e,t,i,s,r,a){let c=new nt(Fg,Ld()),o=new nt(Fg,Ld());s?.bando===0&&(c.material.color.set("#ffd95a"),o.material.color.set("#ffd95a")),c.position.set(n,pn(n,e,60)+.12,e),c.scale.setScalar(t),o.position.copy(c.position),o.position.y+=.02,Mt.e.add(c,o),Da.push({x:n,z:e,r:t,s:i,t:i,e:s,k:r,g:c,g2:o,v:a})}function yS(n,e,t,i){let s=new nt(vS,Ld());s.position.set(n.x,n.y+.12,n.z),s.rotation.y=n.ru,s.scale.set(t,1,e),Mt.e.add(s),Da.push({s:i,t:i,g:s,tira:1,e:n})}var bS={};function Vg(n,e,t,i,s){let r=Ke[e],a=Xu[r.t],c=new nt(bS[r.t]??=Pt([["r",a[0],0,0,0,.24],["s",a[1],0,0,.05,.16]]),Ii),o=t?t.x-n.x:Math.sin(n.ru),l=t?t.z-n.z:Math.cos(n.ru),u=Math.hypot(o,l)||1,f=(n.y??0)+(n.g?Cr(n):.7),h=t?(t.y??f)+(t.g?Cr(t):.6):f;c.position.set(n.x,f,n.z),c.scale.setScalar(r.p>50?1.35:1),Mt.e.add(c);let d=n.bando===1&&!n.dir?10:15;Wu.push({g:c,k:e,e:n,vis:i,v:s,dx:o/u*d,dz:l/u*d,dy:(h-f)/(u/d),s:11/d,c:a})}function MS(n,e,t){if(!Mt.red?.dentro)return;let i=t?.am?1:0,s=i?Ua(n,t,e).v:0;Mt.red.manda({t:"a",m:e,x:+n.x.toFixed(1),z:+n.z.toFixed(1),tx:+(t?.x??n.x+Math.sin(n.ru)*5).toFixed(1),tz:+(t?.z??n.z+Math.cos(n.ru)*5).toFixed(1),tu:i,v:+s.toFixed(1),i:n.bando===1&&!n.dir?1:0,mio:n===O.yo?1:0,k:n.k||""})}function Bd(n,e){if(!Object.hasOwn(Ke,n.m))return;let t={x:n.x,z:n.z,y:pn(n.x,n.z,60),g:null,bando:n.i||O.duelo?1:2,ru:Math.atan2(n.tx-n.x,n.tz-n.z),b:e?.b},i=_s(n.m),s=n.tu?Math.max(0,Math.min(400,n.v)):null,r=n.i?.5:.16;if(e&&(e.salto=Ne+.4),i==="zona")return Dd(n.tx,n.tz,2.3+Ke[n.m].p/90,n.i?1.05:.55,t,n.m,s??-1);if(i!=="apoyo"){if(i==="cuerpo"){s!=null&&Dd(n.tx,n.tz,1.5,r+.15,t,n.m,s);return}setTimeout(()=>Mt&&Vg(t,n.m,{x:n.tx,z:n.tz,y:pn(n.tx,n.tz,60)},s==null,s),r*1e3)}}function Ko(n,e,t,i,s=1){if(e.am){mn(e.x,e.y+.7,e.z,"#ffffff",6);return}if(!kt(e)||e.inv>Ne){if(e?.inv>Ne&&e===O.yo&&(es(e,"Esquivado","#bfe9ff"),e.inv=0,O.yo.cd))for(let c in O.yo.cd)O.yo.cd[c]-=.8;return}let r=Ke[t];if(e.cub>Ne){let c=e.cub-Ne>.95;i*=c?0:.28,c&&(es(e,"\xA1Parada!","#ffe27a"),Ie("captura"),n?.g&&kt(n)&&!n.rem&&(n.st="gol",n.stT=Ne+1.3))}i=Math.round(i),mn(e.x,e.y+Cr(e),e.z,Xu[r.t],s>1?18:9,3);let a=n?Math.atan2(e.x-n.x,e.z-n.z):0;if(i>0&&(Ie(s>1||r.p>80?"fuerte":"golpe"),es(e,i,s>1?"#ffd95a":s<1?"#c9c4d6":"#ffffff"),(e===O.yo||n===O.yo)&&(Hu=s>1?.28:.14)),e.rem){Mt.red.manda({t:"g",k:e.k,v:i,m:t}),e.toc=1,e.b.ps=Math.max(1,e.b.ps-i),e.blan=Ne+.15;return}if(kd(e,i),i>0&&e.b.ps>0){let c=r.p>60?5:2.6;e.ex=Math.sin(a)*c,e.ez=Math.cos(a)*c,e.em=Ne+.16,e.bando===1&&r.p>60&&!e.jefe&&e.st!=="atq"&&(e.st="gol",e.stT=Ne+.35)}Hg(n,e,t,i),e.bando===1&&n&&!e.lu&&!e.pers&&(e.lu=1,Mt.alerta?.(e)),e.bando===1&&n?.bando===0&&(e.toco=1)}function zd(n,e,t){for(let i of An)if(i.k===n&&!i.rem&&kt(i)&&i.bando===1){if(!Object.hasOwn(Ke,t))return;i.am2=1,!i.lu&&!i.pers&&(i.lu=1),kd(i,e),es(i,e,"#d9c2ff"),mn(i.x,i.y+Cr(i),i.z,Xu[Ke[t].t],8,3),Hg(null,i,t,e)}}function kd(n,e){n.b.ps=Math.max(0,n.b.ps-e),n.blan=Ne+.15,n.b.est==="sue\xF1o"&&e>0&&(n.b.est=null),n.b.ps<=0&&SS(n)}function Hg(n,e,t,i){let s=Ke[t].ef;!s||e.b.ps<=0||(s[0]==="drena"&&n?.b&&i>0&&(n.b.ps=Math.min(n.max,n.b.ps+Math.round(i*s[1])),n.g&&es(n,"+"+Math.round(i*s[1]),"#9dff96")),s[0]==="baja"&&Math.random()<s[2]&&(e.et[s[1]]=Math.max(-2,e.et[s[1]]-1),e.etT=Ne+12,es(e,{atq:"Menos ataque",def:"Menos defensa",vel:"M\xE1s lento"}[s[1]],"#c9c4d6")),s[0]==="estado"&&!e.b.est&&!e.jefe&&Math.random()<s[2]*(Ke[t].p?1:.8)&&!(s[1]==="quemado"&&Ye[e.b.e].t==="Brasa")&&(e.b.est=s[1],e.estT=Ne+{sue\u00F1o:3.2,quemado:7,paralizado:4}[s[1]],e.tic=Ne+1,es(e,{sue\u00F1o:"Dormido",quemado:"Quemado",paralizado:"Paralizado"}[s[1]],"#ffb3f0")))}function SS(n){n.fin=Ne+.7,Ie("cae"),Mt.cae(n)}var es=(n,e,t)=>{if(Hs.set(n.x,(n.y||0)+(n.g?.userData.alt||1)+(n.g?.userData.vuela||0)+.3,n.z).project(Mt.cam),Hs.z>1||document.querySelectorAll(".nd").length>12)return;let i=document.createElement("div");i.className="nd",i.textContent=e,i.style.cssText=`left:${(Hs.x+1)/2*innerWidth+(Math.random()-.5)*26}px;top:${(1-Hs.y)/2*innerHeight}px;color:${t};${typeof e=="string"?"font-size:19px":""}`,document.body.append(i),setTimeout(()=>i.remove(),900)};function TS(n){let e=n.mk,t=_s(e),i=n.ob,s=Ke[e];if(t==="lanza")Vg(n,e,kt(i)?i:null,!1);else if(t==="cuerpo"){n.em=Ne+.24;let r=i?Math.min(17,Math.max(5,Oa(n,i)/.24)):9;n.ex=Math.sin(n.ru)*r,n.ez=Math.cos(n.ru)*r,n.carga={k:e,t:Ne+.3,ya:new Set}}else if(t==="apoyo"){let r=s.ef;if(r[0]==="cura"){let a=Math.round(n.max*r[1]*.7);n.b.ps=Math.min(n.max,n.b.ps+a),es(n,"+"+a,"#9dff96"),Ie("cura")}else n.et[r[1]]=Math.min(2,n.et[r[1]]+1),n.etT=Ne+14,es(n,{atq:"M\xE1s ataque",def:"M\xE1s defensa",vel:"M\xE1s r\xE1pido"}[r[1]],"#ffd95a"),Ie("magia");mn(n.x,n.y+Cr(n),n.z,["#ffd95a","#8df08a"],16,2,-3)}}var Id=(n,e)=>kt(e)&&e.bando!==n.bando&&!(e.am&&!O.duelo&&n.bando!==1)&&!(e.am&&n.bando===1)&&!(n.bando===2||e.bando===1&&!e.lu&&!e.pers&&!e.rem&&n!==O.yo);function Gd(n,e){let t=O.yo;if(!kt(t)||(t.cdE||0)>Ne||t.b.est==="sue\xF1o")return;t.cdE=Ne+.95,t.inv=Ne+.36;let i=Math.hypot(n,e)>.2?Math.atan2(n,e):O.obj?Math.atan2(t.x-O.obj.x,t.z-O.obj.z):t.ru;t.ex=Math.sin(i)*13,t.ez=Math.cos(i)*13,t.em=Ne+.26,t.st=null,Ie("salto"),mn(t.x,t.y+.3,t.z,"#ffffff",6,1.5)}function Vd(){let n=O.yo;!kt(n)||(n.cdC||0)>Ne||n.b.est==="sue\xF1o"||(n.cdC=Ne+1.7,n.cub=Ne+1.2,n.st=null,Ie("tic"))}var Bg=(n,e)=>{let t=n.x+n.vx*e,i=n.z+n.vz*e;n.em>Ne&&(t+=n.ex*e,i+=n.ez*e);let s=pn(t,i,n.y);s>-.5&&s-n.y<1.4&&(n.x=t,n.z=i),vr(n,.3),Ar(n,.3,n.y);let r=pn(n.x,n.z,n.y);n.y+=(r-n.y)*Math.min(1,e*14)};function ES(n,e){let t=2.6+It(n.b).vel/60,i=null,s=99;for(let h of An)if(h!==n&&h.bando!==n.bando&&kt(h)&&!(n.bando===0&&(h.am&&!O.duelo||!h.lu&&!h.pers&&!h.rem))&&!(n.bando===1&&h.bando===1)){let d=Oa(n,h)+(h===O.yo?-1:0);d<s&&(s=d,i=h)}if(n.vx=n.vz=0,n.bando===0&&!O.modo&&(i=null),!i||s>22){n.sin=(n.sin||0)+e;return}if(n.sin=0,n.st||n.b.est==="sue\xF1o")return;let r=n.b.m.map(h=>h.m).filter(h=>(n.cd[h]||0)<=Ne),a=n.b.m.some(h=>_s(h.m)==="lanza"&&Ke[h.m].p)?5.2:1.9,c=(i.x-n.x)/s,o=(i.z-n.z)/s;n.ru=Math.atan2(c,o);let l=s>a+.8?1:s<a-1.4?-.7:0,u=Math.sin(Ne*.9+n.pi*9)*.75*n.gi,f=t*qu(n.et.vel)*(n.b.est==="paralizado"?.5:1);if(n.vx=(c*l+o*u)*f,n.vz=(o*l-c*u)*f,(n.pi-=e)<=0&&r.length&&s<9){let h=n.listo||1;n.pi=(n.bando===0?1.9:(O.pelea?1.7:2.1)/h)*(.7+Math.random()*.6);let d=r.map(m=>{let x=_s(m),g=Ke[m],p=g.p?Ua(n,i,m).v:x==="apoyo"?g.ef[0]==="cura"?n.b.ps<n.max*.4?60:0:n.etT>Ne?0:6:i.b.est?0:9;return x==="cuerpo"&&s>4.2&&(p=0),[p*(.5+Math.random()),m]}).sort((m,x)=>x[0]-m[0])[0];d[0]>0&&$u(n,d[1],i)}}function Hd(n,e){Ne+=n;let t=O.yo;for(let s of[...An]){if(s.rem)if(s.rem.t<Ne)Mt.perdido?.(s);else{let r=s.rem,a=Math.min(1,n*10),c=r.x-s.x,o=r.z-s.z;s.v=Math.hypot(c,o)*2,s.x+=c*a,s.z+=o*a,s.y=pn(s.x,s.z,60),s.ru=r.r}if(s.fin){let r=Math.max(0,(s.fin-Ne)/.7);s.g&&(s.g.scale.setScalar(.05+r*.95),s.g.rotation.z=(1-r)*1.3),r<=0&&(s.g&&s.g.scale.setScalar(1),s!==O.yo&&!s.am&&ei(s));continue}if(s.st&&s.stT<=Ne&&(s.st==="atq"&&!s.lanz&&_s(s.mk)!=="zona"?(s.lanz=1,TS(s),s.stT=Ne+.2):s.st=null),s.etT&&s.etT<Ne&&(s.et={atq:0,def:0,vel:0},s.etT=0),s.b.est&&!s.rem?(s.estT??=Ne+4,s.b.est==="quemado"&&s.tic<Ne&&(s.lu||s.pers||s.bando!==1)&&(s.tic=Ne+1.2,kd(s,Math.max(1,Math.round(s.max*.025)))),s.estT<Ne&&(s.b.est=null,s.estT=null)):s.estT=null,yt[s.b.ob]?.am==="cura"&&(s.reg=(s.reg||0)+n)>3&&(s.reg=0,s.b.ps=Math.min(s.max,s.b.ps+Math.ceil(s.max*.03))),s.carga){let r=s.carga;for(let a of An)if(!r.ya.has(a)&&Id(s,a)&&Oa(s,a)<Jo(s)+Jo(a)+.55&&Math.abs(s.y-a.y)<2){r.ya.add(a);let c=Ua(s,a,r.k);(!a.am||O.duelo)&&(a.am?mn(a.x,a.y+.7,a.z,"#ffffff",6):Ko(s,a,r.k,c.v*(Ke[r.k].ef?.[0]==="critico"&&Math.random()<.3?1.6:1),c.ef))}r.t<Ne&&(s.carga=null)}if(s===t&&O.modo){if(s.vx=s.vz=0,s.b.est!=="sue\xF1o"&&s.st!=="gol"){let r=(3.6+It(s.b).vel/45)*qu(s.et.vel)*(s.cub>Ne?.25:s.st==="atq"?.45:1)*(s.b.est==="paralizado"?.55:1);s.vx=e.x*r,s.vz=e.z*r}O.obj&&kt(O.obj)?s.ru=Math.atan2(O.obj.x-s.x,O.obj.z-s.z):Math.hypot(s.vx,s.vz)>.3&&(s.ru=Math.atan2(s.vx,s.vz)),Bg(s,n)}else!s.rem&&!s.am&&(s.lu||s.pers||s===O.ap&&O.modo)&&(ES(s,n),Bg(s,n));if(s.g&&(O.modo||s.lu||s.pers||s.rem)&&!s.am&&(s!==t&&s!==O.ap||O.modo)){let r=s.rem?s.v:Math.hypot(s.vx,s.vz)+(s.em>Ne?6:0);s.g.position.set(s.x,s.y+(s.salto>Ne?.25:0),s.z),s.g.rotation.y+=Math.atan2(Math.sin(s.ru-s.g.rotation.y),Math.cos(s.ru-s.g.rotation.y))*Math.min(1,n*12),ms(s.g,Ne,Math.min(1,r/5),s.b.est==="sue\xF1o");let a=s.st==="atq"?s.lanz?1.12:.88:1;s.g.scale.set(1/a,a,1/a),s.g.visible=!(s.blan>Ne&&Math.floor(Ne*30)%2)}}for(let s=Wu.length;s--;){let r=Wu[s];r.s-=n,r.g.position.x+=r.dx*n,r.g.position.y+=r.dy*n,r.g.position.z+=r.dz*n,r.g.rotation.x+=n*9,r.g.rotation.y+=n*7,Math.random()<.5&&mn(r.g.position.x,r.g.position.y,r.g.position.z,r.c,1,.5,1,.1);let a=r.s<=0,c=r.g.position;if(!r.vis){for(let o of An)if(!(r.v!=null?o!==O.yo&&o!==O.ap:!Id(r.e,o))&&!(!kt(o)||Math.hypot(o.x-c.x,o.z-c.z)>Jo(o)+.3||Math.abs(o.y+Cr(o)-c.y)>1.7)){if(r.v!=null)Ko(r.e,o,r.k,r.v,Iu(Ke[r.k].t,Ye[o.b.e].t));else{let l=Ua(r.e,o,r.k);Ko(r.e,o,r.k,l.v,l.ef)}a=1;break}}a&&(Mt.e.remove(r.g),Wu.splice(s,1))}for(let s=Da.length;s--;){let r=Da[s];if(r.s-=n,r.tira){r.g.material.opacity=.22+(1-r.s/r.t)*.35,(r.s<=0||!kt(r.e)||r.e.st!=="atq")&&(Mt.e.remove(r.g),Da.splice(s,1));continue}if(r.g2.scale.setScalar(Math.max(.01,r.r*(1-r.s/r.t))),r.s>0)continue;Mt.e.remove(r.g,r.g2),Da.splice(s,1);let a=Xu[Ke[r.k].t];for(let c=0;c<7;c++){let o=c*.9,l=r.r*.6;mn(r.x+Math.sin(o)*l,r.g.position.y+.3,r.z+Math.cos(o)*l,a,4,3.4,5,.24)}if(Ie("fuerte"),r.v!==-1){for(let c of An)if(!(r.v!=null?c!==O.yo&&c!==O.ap:!Id(r.e,c))&&!(!kt(c)||Math.hypot(c.x-r.x,c.z-r.z)>r.r+Jo(c)*.5))if(r.v!=null)Ko(r.e,c,r.k,r.v,Iu(Ke[r.k].t,Ye[c.b.e].t));else{let o=Ua(r.e,c,r.k);Ko(r.e,c,r.k,o.v,o.ef)}}}for(let s=0;s<150;s++){let r=Nd[s];r.v>0?(r.v-=n,r.p.addScaledVector(r.d,n),r.d.y-=r.gr*n,Zo.scale.setScalar(Math.max(0,r.t*Math.min(1,r.v*3)))):Zo.scale.setScalar(0),Zo.position.copy(r.p),Zo.updateMatrix(),Vs.setMatrixAt(s,Zo.matrix)}if(Vs.instanceMatrix.needsUpdate=!0,!O.modo)return;(!kt(O.obj)||!An.has(O.obj))&&(O.obj=Gg());let i=O.obj;Na.visible=!!i,i&&(Na.position.set(i.x,i.y+.1,i.z),Na.scale.setScalar(Jo(i)*1.7+Math.sin(Ne*6)*.05)),!i&&!O.pelea&&!O.duelo&&!t?.fin?(O.vac=(O.vac||0)+n)>1.2&&(O.vac=0,qs()):O.vac=0,AS()}var Wd=n=>Hu>0?(Hu-=n,Hu):0,zg=0;function AS(){if(Ne-zg<.05)return;zg=Ne;let n=O.yo;if(!n)return;we("#com").querySelectorAll("[data-a]").forEach(t=>{let i=n.b.m[t.dataset.a]?.m,s=Math.max(0,(n.cd[i]||0)-Ne)/ud(i);t.firstElementChild.style.height=Math.min(100,s*100)+"%"});let e=`<div class="fi mi"><u><span>${Ki(Bt(n.b))}</span><span>Nv. ${n.b.nv}</span></u>${Uu(n.b.ps,n.max)}<u><small>${n.b.est||(n.cub>Ne?"cubierto":Ye[n.b.e].t)}</small><small>${n.b.ps} / ${n.max}</small></u></div>`;for(let t of An)t.bando!==1||!kt(t)||!(t.lu||t.pers||t.rem)||Oa(t,n)>18||(Hs.set(t.x,t.y+(t.g?.userData.alt||1)+(t.g?.userData.vuela||0)+.75,t.z).project(Mt.cam),!(Hs.z>1)&&(e+=`<div class="ev ${t===O.obj?"o":""}" style="left:${(Hs.x+1)/2*innerWidth}px;top:${Math.max(150,(1-Hs.y)/2*innerHeight)}px">${Ki(Bt(t.b))} ${t.b.nv}${Uu(t.b.ps,t.max)}</div>`));we("#ene").innerHTML=e}var wr=null;function qd(n){let e=O.obj;if(!kt(e)||e.pers&&!e.libre||wr)return!1;let t=new Jt;t.add(new nt(Pt([["l","#5b4a2a",0,.06,0,.2,.08,.2],["c","#5b4a2a",0,.56,0,.24,.2,.24],["t","#5b4a2a",0,.7,0,.08,.08,.08]]),Qn),new nt(Pt([["e","#ffe27a",0,.27,0,.14,.18,.14]]),Ii)),Mt.e.add(t);let i=Mt.yoP();return wr={g:t,o:e,c:n,s:0,x:i.x,y:i.y+1.3,z:i.z},Ie("salto"),!0}function Xd(n){if(!wr)return;let e=wr,t=e.o;if(e.s+=n,e.s<.5){let r=e.s/.5;e.g.position.set(e.x+(t.x-e.x)*r,e.y+(t.y+.4-e.y)*r+Math.sin(r*Math.PI)*2,e.z+(t.z-e.z)*r),e.g.rotation.y=r*9;return}if(!e.dado){if(e.dado=1,!kt(t)||!An.has(t)){Mt.e.remove(e.g),wr=null;return}let r=Math.min(.95,(1-.6*t.b.ps/t.max)*Ye[t.b.e].r*1.6*yt[e.c].f*(t.b.est?1.5:1));e.si=Math.random()<r,e.n=e.si?3:Math.min(2,Math.random()*1.6+r*1.6|0),t.preso=1,t.st="gol",t.stT=Ne+9,t.inv=Ne+9,Ie("magia"),mn(t.x,t.y+Cr(t),t.z,["#ffe27a","#ffffff"],26,2.4,-1),e.g.position.set(t.x,t.y+.1,t.z)}let i=e.s-.5;t.g.visible=!1,e.g.rotation.z=Math.sin(i*14)*.3*Math.max(0,1-i%.5*3);let s=Math.floor(i/.5);s!==e.w&&s<=e.n&&(e.w=s,Ie("tic")),!(i<.3+e.n*.5)&&(Mt.e.remove(e.g),wr=null,t.preso=0,t.g.visible=!0,t.st=null,t.inv=0,e.si?(Ie("captura"),mn(t.x,t.y+.5,t.z,["#ffd95a","#ff9f5a","#ffffff"],34,3),Mt.captura(t)):(Ie("fallo"),mn(t.x,t.y+.5,t.z,"#ffffff",16,3),es(t,"\xA1Se escapa!","#ffffff")))}var wS=()=>!!wr;function Qo(n,e,t,i=1){O.derr=(O.derr||0)+1;let s=Ye[e.e].x*e.nv/5*i*.75;for(let r of n){if(r.ps<=0)continue;let a=Math.floor(s*(t.has(r.id)?1:.5)),c=r.nv;for(r.exp+=a;r.nv<60&&r.exp>=Mr(r.nv+1);){let o=It(r).ps;r.nv++,r.ps+=It(r).ps-o;for(let[l,u]of Ye[r.e].m)l===r.nv&&!r.m.some(f=>f.m===u)&&(r.m.length<4?(r.m.push({m:u,u:Ke[u].u}),Ge(`${Bt(r)} aprende ${Ke[u].n}.`)):O.tareas.push({q:"aprende",b:r,k:u}))}if(r.nv!==c){Ie("nivel"),Ge(`\xA1${Bt(r)} sube al nivel ${r.nv}!`),Ye[r.e].evo&&r.nv>=Ye[r.e].evo[1]&&O.tareas.push({q:"evo",b:r});for(let o of An)o.b===r&&(o.max=It(r).ps)}}O.yo&&Rr()}var Yd=class{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(e){this.flush(),this._parts.push(e)}append(e){this._pieces.push(e)}flush(){if(this._pieces.length>0){let e=new Uint8Array(this._pieces);this._parts.push(e),this._pieces=[]}}toArrayBuffer(){let e=[];for(let t of this._parts)e.push(t);return CS(e).buffer}};function CS(n){let e=0;for(let s of n)e+=s.byteLength;let t=new Uint8Array(e),i=0;for(let s of n){let r=new Uint8Array(s.buffer,s.byteOffset,s.byteLength);t.set(r,i),i+=s.byteLength}return t}function Jd(n){return new jd(n).unpack()}function Kd(n){let e=new Zd,t=e.pack(n);return t instanceof Promise?t.then(()=>e.getBuffer()):e.getBuffer()}var jd=class{constructor(e){this.index=0,this.dataBuffer=e,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){let e=this.unpack_uint8();if(e<128)return e;if((e^224)<32)return(e^224)-32;let t;if((t=e^160)<=15)return this.unpack_raw(t);if((t=e^176)<=15)return this.unpack_string(t);if((t=e^144)<=15)return this.unpack_array(t);if((t=e^128)<=15)return this.unpack_map(t);switch(e){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:return;case 213:return;case 214:return;case 215:return;case 216:return t=this.unpack_uint16(),this.unpack_string(t);case 217:return t=this.unpack_uint32(),this.unpack_string(t);case 218:return t=this.unpack_uint16(),this.unpack_raw(t);case 219:return t=this.unpack_uint32(),this.unpack_raw(t);case 220:return t=this.unpack_uint16(),this.unpack_array(t);case 221:return t=this.unpack_uint32(),this.unpack_array(t);case 222:return t=this.unpack_uint16(),this.unpack_map(t);case 223:return t=this.unpack_uint32(),this.unpack_map(t)}}unpack_uint8(){let e=this.dataView[this.index]&255;return this.index++,e}unpack_uint16(){let e=this.read(2),t=(e[0]&255)*256+(e[1]&255);return this.index+=2,t}unpack_uint32(){let e=this.read(4),t=((e[0]*256+e[1])*256+e[2])*256+e[3];return this.index+=4,t}unpack_uint64(){let e=this.read(8),t=((((((e[0]*256+e[1])*256+e[2])*256+e[3])*256+e[4])*256+e[5])*256+e[6])*256+e[7];return this.index+=8,t}unpack_int8(){let e=this.unpack_uint8();return e<128?e:e-256}unpack_int16(){let e=this.unpack_uint16();return e<32768?e:e-65536}unpack_int32(){let e=this.unpack_uint32();return e<2**31?e:e-2**32}unpack_int64(){let e=this.unpack_uint64();return e<2**63?e:e-2**64}unpack_raw(e){if(this.length<this.index+e)throw new Error(`BinaryPackFailure: index is out of range ${this.index} ${e} ${this.length}`);let t=this.dataBuffer.slice(this.index,this.index+e);return this.index+=e,t}unpack_string(e){let t=this.read(e),i=0,s="",r,a;for(;i<e;)r=t[i],r<160?(a=r,i++):(r^192)<32?(a=(r&31)<<6|t[i+1]&63,i+=2):(r^224)<16?(a=(r&15)<<12|(t[i+1]&63)<<6|t[i+2]&63,i+=3):(a=(r&7)<<18|(t[i+1]&63)<<12|(t[i+2]&63)<<6|t[i+3]&63,i+=4),s+=String.fromCodePoint(a);return this.index+=e,s}unpack_array(e){let t=new Array(e);for(let i=0;i<e;i++)t[i]=this.unpack();return t}unpack_map(e){let t={};for(let i=0;i<e;i++){let s=this.unpack();t[s]=this.unpack()}return t}unpack_float(){let e=this.unpack_uint32(),t=e>>31,i=(e>>23&255)-127,s=e&8388607|8388608;return(t===0?1:-1)*s*2**(i-23)}unpack_double(){let e=this.unpack_uint32(),t=this.unpack_uint32(),i=e>>31,s=(e>>20&2047)-1023,a=(e&1048575|1048576)*2**(s-20)+t*2**(s-52);return(i===0?1:-1)*a}read(e){let t=this.index;if(t+e<=this.length)return this.dataView.subarray(t,t+e);throw new Error("BinaryPackFailure: read index out of range")}},Zd=class{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(e){if(typeof e=="string")this.pack_string(e);else if(typeof e=="number")Math.floor(e)===e?this.pack_integer(e):this.pack_double(e);else if(typeof e=="boolean")e===!0?this._bufferBuilder.append(195):e===!1&&this._bufferBuilder.append(194);else if(e===void 0)this._bufferBuilder.append(192);else if(typeof e=="object")if(e===null)this._bufferBuilder.append(192);else{let t=e.constructor;if(e instanceof Array){let i=this.pack_array(e);if(i instanceof Promise)return i.then(()=>this._bufferBuilder.flush())}else if(e instanceof ArrayBuffer)this.pack_bin(new Uint8Array(e));else if("BYTES_PER_ELEMENT"in e){let i=e;this.pack_bin(new Uint8Array(i.buffer,i.byteOffset,i.byteLength))}else if(e instanceof Date)this.pack_string(e.toString());else{if(e instanceof Blob)return e.arrayBuffer().then(i=>{this.pack_bin(new Uint8Array(i)),this._bufferBuilder.flush()});if(t==Object||t.toString().startsWith("class")){let i=this.pack_object(e);if(i instanceof Promise)return i.then(()=>this._bufferBuilder.flush())}else throw new Error(`Type "${t.toString()}" not yet supported`)}}else throw new Error(`Type "${typeof e}" not yet supported`);this._bufferBuilder.flush()}pack_bin(e){let t=e.length;if(t<=15)this.pack_uint8(160+t);else if(t<=65535)this._bufferBuilder.append(218),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(219),this.pack_uint32(t);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(e)}pack_string(e){let t=this._textEncoder.encode(e),i=t.length;if(i<=15)this.pack_uint8(176+i);else if(i<=65535)this._bufferBuilder.append(216),this.pack_uint16(i);else if(i<=4294967295)this._bufferBuilder.append(217),this.pack_uint32(i);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(t)}pack_array(e){let t=e.length;if(t<=15)this.pack_uint8(144+t);else if(t<=65535)this._bufferBuilder.append(220),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(221),this.pack_uint32(t);else throw new Error("Invalid length");let i=s=>{if(s<t){let r=this.pack(e[s]);return r instanceof Promise?r.then(()=>i(s+1)):i(s+1)}};return i(0)}pack_integer(e){if(e>=-32&&e<=127)this._bufferBuilder.append(e&255);else if(e>=0&&e<=255)this._bufferBuilder.append(204),this.pack_uint8(e);else if(e>=-128&&e<=127)this._bufferBuilder.append(208),this.pack_int8(e);else if(e>=0&&e<=65535)this._bufferBuilder.append(205),this.pack_uint16(e);else if(e>=-32768&&e<=32767)this._bufferBuilder.append(209),this.pack_int16(e);else if(e>=0&&e<=4294967295)this._bufferBuilder.append(206),this.pack_uint32(e);else if(e>=-2147483648&&e<=2147483647)this._bufferBuilder.append(210),this.pack_int32(e);else if(e>=-9223372036854776e3&&e<=9223372036854776e3)this._bufferBuilder.append(211),this.pack_int64(e);else if(e>=0&&e<=18446744073709552e3)this._bufferBuilder.append(207),this.pack_uint64(e);else throw new Error("Invalid integer")}pack_double(e){let t=0;e<0&&(t=1,e=-e);let i=Math.floor(Math.log(e)/Math.LN2),s=e/2**i-1,r=Math.floor(s*2**52),a=2**32,c=t<<31|i+1023<<20|r/a&1048575,o=r%a;this._bufferBuilder.append(203),this.pack_int32(c),this.pack_int32(o)}pack_object(e){let t=Object.keys(e),i=t.length;if(i<=15)this.pack_uint8(128+i);else if(i<=65535)this._bufferBuilder.append(222),this.pack_uint16(i);else if(i<=4294967295)this._bufferBuilder.append(223),this.pack_uint32(i);else throw new Error("Invalid length");let s=r=>{if(r<t.length){let a=t[r];if(e.hasOwnProperty(a)){this.pack(a);let c=this.pack(e[a]);if(c instanceof Promise)return c.then(()=>s(r+1))}return s(r+1)}};return s(0)}pack_uint8(e){this._bufferBuilder.append(e)}pack_uint16(e){this._bufferBuilder.append(e>>8),this._bufferBuilder.append(e&255)}pack_uint32(e){let t=e&4294967295;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255)}pack_uint64(e){let t=e/4294967296,i=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((i&4278190080)>>>24),this._bufferBuilder.append((i&16711680)>>>16),this._bufferBuilder.append((i&65280)>>>8),this._bufferBuilder.append(i&255)}pack_int8(e){this._bufferBuilder.append(e&255)}pack_int16(e){this._bufferBuilder.append((e&65280)>>8),this._bufferBuilder.append(e&255)}pack_int32(e){this._bufferBuilder.append(e>>>24&255),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255)}pack_int64(e){let t=Math.floor(e/4294967296),i=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((i&4278190080)>>>24),this._bufferBuilder.append((i&16711680)>>>16),this._bufferBuilder.append((i&65280)>>>8),this._bufferBuilder.append(i&255)}constructor(){this._bufferBuilder=new Yd,this._textEncoder=new TextEncoder}};var qg=!0,Xg=!0;function Ba(n,e,t){let i=n.match(e);return i&&i.length>=t&&parseFloat(i[t],10)}function ns(n,e,t){if(!n.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,"addEventListener").writable){ec("Unable to polyfill events");return}let s=n.RTCPeerConnection.prototype,r=s.addEventListener;s.addEventListener=function(c,o){if(c!==e)return r.apply(this,arguments);let l=u=>{let f=t(u);f&&(o.handleEvent?o.handleEvent(f):o(f))};return this._eventMap=this._eventMap||{},this._eventMap[e]||(this._eventMap[e]=new Map),this._eventMap[e].set(o,l),r.apply(this,[c,l])};let a=s.removeEventListener;s.removeEventListener=function(c,o){if(c!==e||!this._eventMap||!this._eventMap[e])return a.apply(this,arguments);if(!this._eventMap[e].has(o))return a.apply(this,arguments);let l=this._eventMap[e].get(o);return this._eventMap[e].delete(o),this._eventMap[e].size===0&&delete this._eventMap[e],Object.keys(this._eventMap).length===0&&delete this._eventMap,a.apply(this,[c,l])},Object.defineProperty(s,"on"+e,{get(){return this["_on"+e]},set(c){this["_on"+e]&&(this.removeEventListener(e,this["_on"+e]),delete this["_on"+e]),c&&this.addEventListener(e,this["_on"+e]=c)},enumerable:!0,configurable:!0})}function $g(n){return typeof n!="boolean"?new Error("Argument type: "+typeof n+". Please use a boolean."):(qg=n,n?"adapter.js logging disabled":"adapter.js logging enabled")}function Yg(n){return typeof n!="boolean"?new Error("Argument type: "+typeof n+". Please use a boolean."):(Xg=!n,"adapter.js deprecation warnings "+(n?"disabled":"enabled"))}function ec(){if(typeof window=="object"){if(qg)return;typeof console<"u"&&typeof console.log=="function"&&console.log.apply(console,arguments)}}function za(n,e){Xg&&console.warn(n+" is deprecated, please use "+e+" instead.")}function jg(n){let e={browser:null,version:null};if(typeof n>"u"||!n.navigator||!n.navigator.userAgent)return e.browser="Not a browser.",e;let{navigator:t}=n;if(t.userAgentData&&t.userAgentData.brands){let i=t.userAgentData.brands.find(s=>s.brand==="Chromium");if(i){let s=parseInt(i.version,10);if(s>=90)return{browser:"chrome",version:s}}}if(t.mozGetUserMedia)e.browser="firefox",e.version=parseInt(Ba(t.userAgent,/Firefox\/(\d+)\./,1));else if(t.webkitGetUserMedia||n.isSecureContext===!1&&n.webkitRTCPeerConnection)e.browser="chrome",e.version=parseInt(Ba(t.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(n.RTCPeerConnection&&t.userAgent.match(/AppleWebKit\/(\d+)\./))e.browser="safari",e.version=parseInt(Ba(t.userAgent,/AppleWebKit\/(\d+)\./,1)),e.supportsUnifiedPlan=n.RTCRtpTransceiver&&"currentDirection"in n.RTCRtpTransceiver.prototype,e._safariVersion=Ba(t.userAgent,/Version\/(\d+(\.?\d+))/,1);else return e.browser="Not a supported browser.",e;return e}function Wg(n){return Object.prototype.toString.call(n)==="[object Object]"}function ep(n){return Wg(n)?Object.keys(n).reduce(function(e,t){let i=Wg(n[t]),s=i?ep(n[t]):n[t],r=i&&!Object.keys(s).length;return s===void 0||r?e:Object.assign(e,{[t]:s})},{}):n}function Qd(n,e,t){!e||t.has(e.id)||(t.set(e.id,e),Object.keys(e).forEach(i=>{i.endsWith("Id")?Qd(n,n.get(e[i]),t):i.endsWith("Ids")&&e[i].forEach(s=>{Qd(n,n.get(s),t)})}))}function tp(n,e,t){let i=t?"outbound-rtp":"inbound-rtp",s=new Map;if(e===null)return s;let r=[];return n.forEach(a=>{a.type==="track"&&a.trackIdentifier===e.id&&r.push(a)}),r.forEach(a=>{n.forEach(c=>{c.type===i&&c.trackId===a.id&&Qd(n,c,s)})}),s}var Zu={};kr(Zu,{fixNegotiationNeeded:()=>op,shimAddTrackRemoveTrack:()=>ap,shimAddTrackRemoveTrackWithNative:()=>Jg,shimGetSendersWithDtmf:()=>sp,shimGetUserMedia:()=>Yu,shimMediaStream:()=>np,shimOnTrack:()=>ip,shimPeerConnection:()=>ju,shimSenderReceiverGetStats:()=>rp});var Zg=ec;function Yu(n,e){if(e.version>=64)return;let t=n&&n.navigator;if(!t.mediaDevices)return;let i=function(c){if(typeof c!="object"||c.mandatory||c.optional)return c;let o={};return Object.keys(c).forEach(l=>{if(l==="require"||l==="advanced"||l==="mediaSource")return;let u=typeof c[l]=="object"?c[l]:{ideal:c[l]};u.exact!==void 0&&typeof u.exact=="number"&&(u.min=u.max=u.exact);let f=function(h,d){return h?h+d.charAt(0).toUpperCase()+d.slice(1):d==="deviceId"?"sourceId":d};if(u.ideal!==void 0){o.optional=o.optional||[];let h={};typeof u.ideal=="number"?(h[f("min",l)]=u.ideal,o.optional.push(h),h={},h[f("max",l)]=u.ideal,o.optional.push(h)):(h[f("",l)]=u.ideal,o.optional.push(h))}u.exact!==void 0&&typeof u.exact!="number"?(o.mandatory=o.mandatory||{},o.mandatory[f("",l)]=u.exact):["min","max"].forEach(h=>{u[h]!==void 0&&(o.mandatory=o.mandatory||{},o.mandatory[f(h,l)]=u[h])})}),c.advanced&&(o.optional=(o.optional||[]).concat(c.advanced)),o},s=function(c,o){if(e.version>=61)return o(c);if(c=JSON.parse(JSON.stringify(c)),c&&typeof c.audio=="object"){let l=function(u,f,h){f in u&&!(h in u)&&(u[h]=u[f],delete u[f])};c=JSON.parse(JSON.stringify(c)),l(c.audio,"autoGainControl","googAutoGainControl"),l(c.audio,"noiseSuppression","googNoiseSuppression"),c.audio=i(c.audio)}if(c&&typeof c.video=="object"){let l=c.video.facingMode;l=l&&(typeof l=="object"?l:{ideal:l});let u=e.version<66;if(l&&(l.exact==="user"||l.exact==="environment"||l.ideal==="user"||l.ideal==="environment")&&!(t.mediaDevices.getSupportedConstraints&&t.mediaDevices.getSupportedConstraints().facingMode&&!u)){delete c.video.facingMode;let f;if(l.exact==="environment"||l.ideal==="environment"?f=["back","rear"]:(l.exact==="user"||l.ideal==="user")&&(f=["front"]),f)return t.mediaDevices.enumerateDevices().then(h=>{h=h.filter(m=>m.kind==="videoinput");let d=h.find(m=>f.some(x=>m.label.toLowerCase().includes(x)));return!d&&h.length&&f.includes("back")&&(d=h[h.length-1]),d&&(c.video.deviceId=l.exact?{exact:d.deviceId}:{ideal:d.deviceId}),c.video=i(c.video),Zg("chrome: "+JSON.stringify(c)),o(c)})}c.video=i(c.video)}return Zg("chrome: "+JSON.stringify(c)),o(c)},r=function(c){return e.version>=64?c:{name:{PermissionDeniedError:"NotAllowedError",PermissionDismissedError:"NotAllowedError",InvalidStateError:"NotAllowedError",DevicesNotFoundError:"NotFoundError",ConstraintNotSatisfiedError:"OverconstrainedError",TrackStartError:"NotReadableError",MediaDeviceFailedDueToShutdown:"NotAllowedError",MediaDeviceKillSwitchOn:"NotAllowedError",TabCaptureError:"AbortError",ScreenCaptureError:"AbortError",DeviceCaptureError:"AbortError"}[c.name]||c.name,message:c.message,constraint:c.constraint||c.constraintName,toString(){return this.name+(this.message&&": ")+this.message}}},a=function(c,o,l){s(c,u=>{t.webkitGetUserMedia(u,o,f=>{l&&l(r(f))})})};if(t.getUserMedia=a.bind(t),t.mediaDevices.getUserMedia){let c=t.mediaDevices.getUserMedia.bind(t.mediaDevices);t.mediaDevices.getUserMedia=function(o){return s(o,l=>c(l).then(u=>{if(l.audio&&!u.getAudioTracks().length||l.video&&!u.getVideoTracks().length)throw u.getTracks().forEach(f=>{f.stop()}),new DOMException("","NotFoundError");return u},u=>Promise.reject(r(u))))}}}function np(n){n.MediaStream=n.MediaStream||n.webkitMediaStream}function ip(n,e){if(!(e.version>102))if(typeof n=="object"&&n.RTCPeerConnection&&!("ontrack"in n.RTCPeerConnection.prototype)){Object.defineProperty(n.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(i){this._ontrack&&this.removeEventListener("track",this._ontrack),this.addEventListener("track",this._ontrack=i)},enumerable:!0,configurable:!0});let t=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){return this._ontrackpoly||(this._ontrackpoly=s=>{s.stream.addEventListener("addtrack",r=>{let a;n.RTCPeerConnection.prototype.getReceivers?a=this.getReceivers().find(o=>o.track&&o.track.id===r.track.id):a={track:r.track};let c=new Event("track");c.track=r.track,c.receiver=a,c.transceiver={receiver:a},c.streams=[s.stream],this.dispatchEvent(c)}),s.stream.getTracks().forEach(r=>{let a;n.RTCPeerConnection.prototype.getReceivers?a=this.getReceivers().find(o=>o.track&&o.track.id===r.id):a={track:r};let c=new Event("track");c.track=r,c.receiver=a,c.transceiver={receiver:a},c.streams=[s.stream],this.dispatchEvent(c)})},this.addEventListener("addstream",this._ontrackpoly)),t.apply(this,arguments)}}else ns(n,"track",t=>(t.transceiver||Object.defineProperty(t,"transceiver",{value:{receiver:t.receiver}}),t))}function sp(n){if(typeof n=="object"&&n.RTCPeerConnection&&!("getSenders"in n.RTCPeerConnection.prototype)&&"createDTMFSender"in n.RTCPeerConnection.prototype){let e=function(s,r){return{track:r,get dtmf(){return this._dtmf===void 0&&(r.kind==="audio"?this._dtmf=s.createDTMFSender(r):this._dtmf=null),this._dtmf},_pc:s}};if(!n.RTCPeerConnection.prototype.getSenders){n.RTCPeerConnection.prototype.getSenders=function(){return this._senders=this._senders||[],this._senders.slice()};let s=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addTrack=function(c,o){let l=s.apply(this,arguments);return l||(l=e(this,c),this._senders.push(l)),l};let r=n.RTCPeerConnection.prototype.removeTrack;n.RTCPeerConnection.prototype.removeTrack=function(c){r.apply(this,arguments);let o=this._senders.indexOf(c);o!==-1&&this._senders.splice(o,1)}}let t=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(r){this._senders=this._senders||[],t.apply(this,[r]),r.getTracks().forEach(a=>{this._senders.push(e(this,a))})};let i=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(r){this._senders=this._senders||[],i.apply(this,[r]),r.getTracks().forEach(a=>{let c=this._senders.find(o=>o.track===a);c&&this._senders.splice(this._senders.indexOf(c),1)})}}else if(typeof n=="object"&&n.RTCPeerConnection&&"getSenders"in n.RTCPeerConnection.prototype&&"createDTMFSender"in n.RTCPeerConnection.prototype&&n.RTCRtpSender&&!("dtmf"in n.RTCRtpSender.prototype)){let e=n.RTCPeerConnection.prototype.getSenders;n.RTCPeerConnection.prototype.getSenders=function(){let i=e.apply(this,[]);return i.forEach(s=>s._pc=this),i},Object.defineProperty(n.RTCRtpSender.prototype,"dtmf",{get(){return this._dtmf===void 0&&(this.track.kind==="audio"?this._dtmf=this._pc.createDTMFSender(this.track):this._dtmf=null),this._dtmf}})}}function rp(n,e){if(e.version>=67||!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender&&n.RTCRtpReceiver))return;if(!("getStats"in n.RTCRtpSender.prototype)){let i=n.RTCPeerConnection.prototype.getSenders;i&&(n.RTCPeerConnection.prototype.getSenders=function(){let a=i.apply(this,[]);return a.forEach(c=>c._pc=this),a});let s=n.RTCPeerConnection.prototype.addTrack;s&&(n.RTCPeerConnection.prototype.addTrack=function(){let a=s.apply(this,arguments);return a._pc=this,a}),n.RTCRtpSender.prototype.getStats=function(){let a=this;return this._pc.getStats().then(c=>tp(c,a.track,!0))}}if(!("getStats"in n.RTCRtpReceiver.prototype)){let i=n.RTCPeerConnection.prototype.getReceivers;i&&(n.RTCPeerConnection.prototype.getReceivers=function(){let r=i.apply(this,[]);return r.forEach(a=>a._pc=this),r}),ns(n,"track",s=>(s.receiver._pc=s.srcElement,s)),n.RTCRtpReceiver.prototype.getStats=function(){let r=this;return this._pc.getStats().then(a=>tp(a,r.track,!1))}}if(!("getStats"in n.RTCRtpSender.prototype&&"getStats"in n.RTCRtpReceiver.prototype))return;let t=n.RTCPeerConnection.prototype.getStats;n.RTCPeerConnection.prototype.getStats=function(){if(arguments.length>0&&arguments[0]instanceof n.MediaStreamTrack){let s=arguments[0],r,a,c;return this.getSenders().forEach(o=>{o.track===s&&(r?c=!0:r=o)}),this.getReceivers().forEach(o=>(o.track===s&&(a?c=!0:a=o),o.track===s)),c||r&&a?Promise.reject(new DOMException("There are more than one sender or receiver for the track.","InvalidAccessError")):r?r.getStats():a?a.getStats():Promise.reject(new DOMException("There is no sender or receiver for the track.","InvalidAccessError"))}return t.apply(this,arguments)}}function Jg(n){n.RTCPeerConnection.prototype.getLocalStreams=function(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map(a=>this._shimmedLocalStreams[a][0])};let e=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addTrack=function(a,c){if(!c)return e.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};let o=e.apply(this,arguments);return this._shimmedLocalStreams[c.id]?this._shimmedLocalStreams[c.id].indexOf(o)===-1&&this._shimmedLocalStreams[c.id].push(o):this._shimmedLocalStreams[c.id]=[c,o],o};let t=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(a){this._shimmedLocalStreams=this._shimmedLocalStreams||{},a.getTracks().forEach(l=>{if(this.getSenders().find(f=>f.track===l))throw new DOMException("Track already exists.","InvalidAccessError")});let c=this.getSenders();t.apply(this,arguments);let o=this.getSenders().filter(l=>c.indexOf(l)===-1);this._shimmedLocalStreams[a.id]=[a].concat(o)};let i=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(a){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[a.id],i.apply(this,arguments)};let s=n.RTCPeerConnection.prototype.removeTrack;n.RTCPeerConnection.prototype.removeTrack=function(a){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},a&&Object.keys(this._shimmedLocalStreams).forEach(c=>{let o=this._shimmedLocalStreams[c].indexOf(a);o!==-1&&this._shimmedLocalStreams[c].splice(o,1),this._shimmedLocalStreams[c].length===1&&delete this._shimmedLocalStreams[c]}),s.apply(this,arguments)}}function ap(n,e){if(!n.RTCPeerConnection)return;if(n.RTCPeerConnection.prototype.addTrack&&e.version>=65)return Jg(n);let t=n.RTCPeerConnection.prototype.getLocalStreams;n.RTCPeerConnection.prototype.getLocalStreams=function(){let u=t.apply(this);return this._reverseStreams=this._reverseStreams||{},u.map(f=>this._reverseStreams[f.id])};let i=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(u){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},u.getTracks().forEach(f=>{if(this.getSenders().find(d=>d.track===f))throw new DOMException("Track already exists.","InvalidAccessError")}),!this._reverseStreams[u.id]){let f=new n.MediaStream(u.getTracks());this._streams[u.id]=f,this._reverseStreams[f.id]=u,u=f}i.apply(this,[u])};let s=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(u){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},s.apply(this,[this._streams[u.id]||u]),delete this._reverseStreams[this._streams[u.id]?this._streams[u.id].id:u.id],delete this._streams[u.id]},n.RTCPeerConnection.prototype.addTrack=function(u,f){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");let h=[].slice.call(arguments,1);if(h.length!==1||!h[0].getTracks().find(x=>x===u))throw new DOMException("The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.","NotSupportedError");if(this.getSenders().find(x=>x.track===u))throw new DOMException("Track already exists.","InvalidAccessError");this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};let m=this._streams[f.id];if(m)m.addTrack(u),Promise.resolve().then(()=>{this.dispatchEvent(new Event("negotiationneeded"))});else{let x=new n.MediaStream([u]);this._streams[f.id]=x,this._reverseStreams[x.id]=f,this.addStream(x)}return this.getSenders().find(x=>x.track===u)};function r(l,u){let f=u.sdp;return Object.keys(l._reverseStreams||[]).forEach(h=>{let d=l._reverseStreams[h],m=l._streams[d.id];f=f.replace(new RegExp(m.id,"g"),d.id)}),new RTCSessionDescription({type:u.type,sdp:f})}function a(l,u){let f=u.sdp;return Object.keys(l._reverseStreams||[]).forEach(h=>{let d=l._reverseStreams[h],m=l._streams[d.id];f=f.replace(new RegExp(d.id,"g"),m.id)}),new RTCSessionDescription({type:u.type,sdp:f})}["createOffer","createAnswer"].forEach(function(l){let u=n.RTCPeerConnection.prototype[l],f={[l](){let h=arguments;return arguments.length&&typeof arguments[0]=="function"?u.apply(this,[m=>{let x=r(this,m);h[0].apply(null,[x])},m=>{h[1]&&h[1].apply(null,m)},arguments[2]]):u.apply(this,arguments).then(m=>r(this,m))}};n.RTCPeerConnection.prototype[l]=f[l]});let c=n.RTCPeerConnection.prototype.setLocalDescription;n.RTCPeerConnection.prototype.setLocalDescription=function(){return!arguments.length||!arguments[0].type?c.apply(this,arguments):(arguments[0]=a(this,arguments[0]),c.apply(this,arguments))};let o=Object.getOwnPropertyDescriptor(n.RTCPeerConnection.prototype,"localDescription");Object.defineProperty(n.RTCPeerConnection.prototype,"localDescription",{get(){let l=o.get.apply(this);return l.type===""?l:r(this,l)}}),n.RTCPeerConnection.prototype.removeTrack=function(u){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");if(!u._pc)throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.","TypeError");if(!(u._pc===this))throw new DOMException("Sender was not created by this connection.","InvalidAccessError");this._streams=this._streams||{};let h;Object.keys(this._streams).forEach(d=>{this._streams[d].getTracks().find(x=>u.track===x)&&(h=this._streams[d])}),h&&(h.getTracks().length===1?this.removeStream(this._reverseStreams[h.id]):h.removeTrack(u.track),this.dispatchEvent(new Event("negotiationneeded")))}}function ju(n,e){!n.RTCPeerConnection&&n.webkitRTCPeerConnection&&(n.RTCPeerConnection=n.webkitRTCPeerConnection),n.RTCPeerConnection&&e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let i=n.RTCPeerConnection.prototype[t],s={[t](){return arguments[0]=new(t==="addIceCandidate"?n.RTCIceCandidate:n.RTCSessionDescription)(arguments[0]),i.apply(this,arguments)}};n.RTCPeerConnection.prototype[t]=s[t]})}function op(n,e){e.version>102||ns(n,"negotiationneeded",t=>{let i=t.target;if(!((e.version<72||i.getConfiguration&&i.getConfiguration().sdpSemantics==="plan-b")&&i.signalingState!=="stable"))return t})}var Qu={};kr(Qu,{shimAddTransceiver:()=>pp,shimCreateAnswer:()=>_p,shimCreateOffer:()=>gp,shimGetDisplayMedia:()=>Kg,shimGetParameters:()=>mp,shimGetStats:()=>lp,shimGetUserMedia:()=>Ju,shimOnTrack:()=>cp,shimPeerConnection:()=>Ku,shimRTCDataChannel:()=>dp,shimReceiverGetStats:()=>hp,shimRemoveStream:()=>fp,shimSenderGetStats:()=>up});function Ju(n,e){let t=n&&n.navigator;if(!t.mediaDevices)return;let i=n&&n.MediaStreamTrack;if(t.getUserMedia=function(s,r,a){za("navigator.getUserMedia","navigator.mediaDevices.getUserMedia"),t.mediaDevices.getUserMedia(s).then(r,a)},!(e.version>55&&"autoGainControl"in t.mediaDevices.getSupportedConstraints())){let s=function(a,c,o){c in a&&!(o in a)&&(a[o]=a[c],delete a[c])},r=t.mediaDevices.getUserMedia.bind(t.mediaDevices);if(t.mediaDevices.getUserMedia=function(a){return typeof a=="object"&&typeof a.audio=="object"&&(a=JSON.parse(JSON.stringify(a)),s(a.audio,"autoGainControl","mozAutoGainControl"),s(a.audio,"noiseSuppression","mozNoiseSuppression")),r(a)},i&&i.prototype.getSettings){let a=i.prototype.getSettings;i.prototype.getSettings=function(){let c=a.apply(this,arguments);return s(c,"mozAutoGainControl","autoGainControl"),s(c,"mozNoiseSuppression","noiseSuppression"),c}}if(i&&i.prototype.applyConstraints){let a=i.prototype.applyConstraints;i.prototype.applyConstraints=function(c){return this.kind==="audio"&&typeof c=="object"&&(c=JSON.parse(JSON.stringify(c)),s(c,"autoGainControl","mozAutoGainControl"),s(c,"noiseSuppression","mozNoiseSuppression")),a.apply(this,[c])}}}}function Kg(n,e){n.navigator.mediaDevices&&(n.navigator.mediaDevices&&"getDisplayMedia"in n.navigator.mediaDevices||(n.navigator.mediaDevices.getDisplayMedia=function(i){if(!(i&&i.video)){let s=new DOMException("getDisplayMedia without video constraints is undefined");return s.name="NotFoundError",s.code=8,Promise.reject(s)}return i.video===!0?i.video={mediaSource:e}:i.video.mediaSource=e,n.navigator.mediaDevices.getUserMedia(i)}))}function cp(n){typeof n=="object"&&n.RTCTrackEvent&&"receiver"in n.RTCTrackEvent.prototype&&!("transceiver"in n.RTCTrackEvent.prototype)&&Object.defineProperty(n.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function Ku(n,e){typeof n!="object"||!(n.RTCPeerConnection||n.mozRTCPeerConnection)||(!n.RTCPeerConnection&&n.mozRTCPeerConnection&&(n.RTCPeerConnection=n.mozRTCPeerConnection),e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let i=n.RTCPeerConnection.prototype[t],s={[t](){return arguments[0]=new(t==="addIceCandidate"?n.RTCIceCandidate:n.RTCSessionDescription)(arguments[0]),i.apply(this,arguments)}};n.RTCPeerConnection.prototype[t]=s[t]}))}function lp(n,e){if(typeof n!="object"||!(n.RTCPeerConnection||n.mozRTCPeerConnection)||e.version>=151)return;let t={inboundrtp:"inbound-rtp",outboundrtp:"outbound-rtp",candidatepair:"candidate-pair",localcandidate:"local-candidate",remotecandidate:"remote-candidate"},i=n.RTCPeerConnection.prototype.getStats;n.RTCPeerConnection.prototype.getStats=function(){let[r,a,c]=arguments;return this.signalingState==="closed"?Promise.resolve(new Map):i.apply(this,[r||null]).then(o=>{if(e.version<53&&!a)try{o.forEach(l=>{l.type=t[l.type]||l.type})}catch(l){if(l.name!=="TypeError")throw l;o.forEach((u,f)=>{o.set(f,Object.assign({},u,{type:t[u.type]||u.type}))})}return o}).then(a,c)}}function up(n){if(!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender)||n.RTCRtpSender&&"getStats"in n.RTCRtpSender.prototype)return;let e=n.RTCPeerConnection.prototype.getSenders;e&&(n.RTCPeerConnection.prototype.getSenders=function(){let s=e.apply(this,[]);return s.forEach(r=>r._pc=this),s});let t=n.RTCPeerConnection.prototype.addTrack;t&&(n.RTCPeerConnection.prototype.addTrack=function(){let s=t.apply(this,arguments);return s._pc=this,s}),n.RTCRtpSender.prototype.getStats=function(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function hp(n){if(!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender)||n.RTCRtpSender&&"getStats"in n.RTCRtpReceiver.prototype)return;let e=n.RTCPeerConnection.prototype.getReceivers;e&&(n.RTCPeerConnection.prototype.getReceivers=function(){let i=e.apply(this,[]);return i.forEach(s=>s._pc=this),i}),ns(n,"track",t=>(t.receiver._pc=t.srcElement,t)),n.RTCRtpReceiver.prototype.getStats=function(){return this._pc.getStats(this.track)}}function fp(n){!n.RTCPeerConnection||"removeStream"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.removeStream=function(t){za("removeStream","removeTrack"),this.getSenders().forEach(i=>{i.track&&t.getTracks().includes(i.track)&&this.removeTrack(i)})})}function dp(n){n.DataChannel&&!n.RTCDataChannel&&(n.RTCDataChannel=n.DataChannel)}function pp(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.addTransceiver;t&&(n.RTCPeerConnection.prototype.addTransceiver=function(){this.setParametersPromises=[];let s=arguments[1]&&arguments[1].sendEncodings;s===void 0&&(s=[]),s=[...s];let r=s.length>0;r&&s.forEach(c=>{if("rid"in c&&!/^[a-z0-9]{0,16}$/i.test(c.rid))throw new TypeError("Invalid RID value provided.");if("scaleResolutionDownBy"in c&&!(parseFloat(c.scaleResolutionDownBy)>=1))throw new RangeError("scale_resolution_down_by must be >= 1.0");if("maxFramerate"in c&&!(parseFloat(c.maxFramerate)>=0))throw new RangeError("max_framerate must be >= 0.0")});let a=t.apply(this,arguments);if(r){let{sender:c}=a,o=c.getParameters();(!("encodings"in o)||o.encodings.length===1&&Object.keys(o.encodings[0]).length===0)&&(o.encodings=s,c.sendEncodings=s,this.setParametersPromises.push(c.setParameters(o).then(()=>{delete c.sendEncodings}).catch(()=>{delete c.sendEncodings})))}return a})}function mp(n,e){if(!(typeof n=="object"&&n.RTCRtpSender)||e.version>=110)return;let t=n.RTCRtpSender.prototype.getParameters;t&&(n.RTCRtpSender.prototype.getParameters=function(){let s=t.apply(this,arguments);return"encodings"in s||(s.encodings=[].concat(this.sendEncodings||[{}])),s})}function gp(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.createOffer;n.RTCPeerConnection.prototype.createOffer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}function _p(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.createAnswer;n.RTCPeerConnection.prototype.createAnswer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}var eh={};kr(eh,{shimAudioContext:()=>Ep,shimCallbacksAPI:()=>yp,shimConstraints:()=>Qg,shimCreateOfferLegacy:()=>Tp,shimGetUserMedia:()=>bp,shimLocalStreamsAPI:()=>xp,shimRTCIceServerUrls:()=>Mp,shimRemoteStreamsAPI:()=>vp,shimTrackEventTransceiver:()=>Sp});function xp(n){if(!(typeof n!="object"||!n.RTCPeerConnection)){if("getLocalStreams"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.getLocalStreams=function(){return this._localStreams||(this._localStreams=[]),this._localStreams}),!("addStream"in n.RTCPeerConnection.prototype)){let e=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addStream=function(i){this._localStreams||(this._localStreams=[]),this._localStreams.includes(i)||this._localStreams.push(i),i.getAudioTracks().forEach(s=>e.call(this,s,i)),i.getVideoTracks().forEach(s=>e.call(this,s,i))},n.RTCPeerConnection.prototype.addTrack=function(i,...s){return s&&s.forEach(r=>{this._localStreams?this._localStreams.includes(r)||this._localStreams.push(r):this._localStreams=[r]}),e.apply(this,arguments)}}"removeStream"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.removeStream=function(t){this._localStreams||(this._localStreams=[]);let i=this._localStreams.indexOf(t);if(i===-1)return;this._localStreams.splice(i,1);let s=t.getTracks();this.getSenders().forEach(r=>{s.includes(r.track)&&this.removeTrack(r)})})}}function vp(n){if(!(typeof n!="object"||!n.RTCPeerConnection)&&("getRemoteStreams"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.getRemoteStreams=function(){return this._remoteStreams?this._remoteStreams:[]}),!("onaddstream"in n.RTCPeerConnection.prototype))){Object.defineProperty(n.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(t){this._onaddstream&&(this.removeEventListener("addstream",this._onaddstream),this.removeEventListener("track",this._onaddstreampoly)),this.addEventListener("addstream",this._onaddstream=t),this.addEventListener("track",this._onaddstreampoly=i=>{i.streams.forEach(s=>{if(this._remoteStreams||(this._remoteStreams=[]),this._remoteStreams.includes(s))return;this._remoteStreams.push(s);let r=new Event("addstream");r.stream=s,this.dispatchEvent(r)})})}});let e=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){let i=this;return this._onaddstreampoly||this.addEventListener("track",this._onaddstreampoly=function(s){s.streams.forEach(r=>{if(i._remoteStreams||(i._remoteStreams=[]),i._remoteStreams.indexOf(r)>=0)return;i._remoteStreams.push(r);let a=new Event("addstream");a.stream=r,i.dispatchEvent(a)})}),e.apply(i,arguments)}}}function yp(n){if(typeof n!="object"||!n.RTCPeerConnection)return;let e=n.RTCPeerConnection.prototype,t=e.createOffer,i=e.createAnswer,s=e.setLocalDescription,r=e.setRemoteDescription,a=e.addIceCandidate;e.createOffer=function(l,u){let f=arguments.length>=2?arguments[2]:arguments[0],h=t.apply(this,[f]);return u?(h.then(l,u),Promise.resolve()):h},e.createAnswer=function(l,u){let f=arguments.length>=2?arguments[2]:arguments[0],h=i.apply(this,[f]);return u?(h.then(l,u),Promise.resolve()):h};let c=function(o,l,u){let f=s.apply(this,[o]);return u?(f.then(l,u),Promise.resolve()):f};e.setLocalDescription=c,c=function(o,l,u){let f=r.apply(this,[o]);return u?(f.then(l,u),Promise.resolve()):f},e.setRemoteDescription=c,c=function(o,l,u){let f=a.apply(this,[o]);return u?(f.then(l,u),Promise.resolve()):f},e.addIceCandidate=c}function bp(n){let e=n&&n.navigator;if(e.mediaDevices&&e.mediaDevices.getUserMedia){let t=e.mediaDevices,i=t.getUserMedia.bind(t);e.mediaDevices.getUserMedia=s=>i(Qg(s))}!e.getUserMedia&&e.mediaDevices&&e.mediaDevices.getUserMedia&&(e.getUserMedia=(function(i,s,r){e.mediaDevices.getUserMedia(i).then(s,r)}).bind(e))}function Qg(n){return n&&n.video!==void 0?Object.assign({},n,{video:ep(n.video)}):n}function Mp(n){if(!n.RTCPeerConnection)return;let e=n.RTCPeerConnection;n.RTCPeerConnection=function(i,s){if(i&&i.iceServers){let r=[];for(let a=0;a<i.iceServers.length;a++){let c=i.iceServers[a];c.urls===void 0&&c.url?(za("RTCIceServer.url","RTCIceServer.urls"),c=JSON.parse(JSON.stringify(c)),c.urls=c.url,delete c.url,r.push(c)):r.push(i.iceServers[a])}i.iceServers=r}return new e(i,s)},n.RTCPeerConnection.prototype=e.prototype,"generateCertificate"in e&&Object.defineProperty(n.RTCPeerConnection,"generateCertificate",{get(){return e.generateCertificate}})}function Sp(n){typeof n=="object"&&n.RTCTrackEvent&&"receiver"in n.RTCTrackEvent.prototype&&!("transceiver"in n.RTCTrackEvent.prototype)&&Object.defineProperty(n.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function Tp(n){let e=n.RTCPeerConnection.prototype.createOffer;n.RTCPeerConnection.prototype.createOffer=function(i){if(i){typeof i.offerToReceiveAudio<"u"&&(i.offerToReceiveAudio=!!i.offerToReceiveAudio);let s=this.getTransceivers().find(a=>a.receiver.track.kind==="audio");i.offerToReceiveAudio===!1&&s?s.direction==="sendrecv"?s.setDirection?s.setDirection("sendonly"):s.direction="sendonly":s.direction==="recvonly"&&(s.setDirection?s.setDirection("inactive"):s.direction="inactive"):i.offerToReceiveAudio===!0&&!s&&this.addTransceiver("audio",{direction:"recvonly"}),typeof i.offerToReceiveVideo<"u"&&(i.offerToReceiveVideo=!!i.offerToReceiveVideo);let r=this.getTransceivers().find(a=>a.receiver.track.kind==="video");i.offerToReceiveVideo===!1&&r?r.direction==="sendrecv"?r.setDirection?r.setDirection("sendonly"):r.direction="sendonly":r.direction==="recvonly"&&(r.setDirection?r.setDirection("inactive"):r.direction="inactive"):i.offerToReceiveVideo===!0&&!r&&this.addTransceiver("video",{direction:"recvonly"})}return e.apply(this,arguments)}}function Ep(n){typeof n!="object"||n.AudioContext||(n.AudioContext=n.webkitAudioContext)}var Cp={};kr(Cp,{removeExtmapAllowMixed:()=>ih,shimAddIceCandidateNullOrEmpty:()=>sc,shimConnectionState:()=>nh,shimMaxMessageSize:()=>nc,shimParameterlessSetLocalDescription:()=>rc,shimRTCIceCandidate:()=>tc,shimRTCIceCandidateRelayProtocol:()=>th,shimSendThrowTypeError:()=>ic});var ka=ym(wp());function tc(n){if(!n.RTCIceCandidate||n.RTCIceCandidate&&"foundation"in n.RTCIceCandidate.prototype)return;let e=n.RTCIceCandidate;n.RTCIceCandidate=function(i){if(typeof i=="object"&&i.candidate&&i.candidate.indexOf("a=")===0&&(i=JSON.parse(JSON.stringify(i)),i.candidate=i.candidate.substring(2)),i.candidate&&i.candidate.length){let s=new e(i),r=ka.default.parseCandidate(i.candidate);for(let a in r)a in s||Object.defineProperty(s,a,{value:r[a]});return s.toJSON=function(){return{candidate:s.candidate,sdpMid:s.sdpMid,sdpMLineIndex:s.sdpMLineIndex,usernameFragment:s.usernameFragment}},s}return new e(i)},n.RTCIceCandidate.prototype=e.prototype,ns(n,"icecandidate",t=>(t.candidate&&Object.defineProperty(t,"candidate",{value:new n.RTCIceCandidate(t.candidate),writable:"false"}),t))}function th(n){!n.RTCIceCandidate||n.RTCIceCandidate&&"relayProtocol"in n.RTCIceCandidate.prototype||ns(n,"icecandidate",e=>{if(e.candidate){let t=ka.default.parseCandidate(e.candidate.candidate);t.type==="relay"&&(e.candidate.relayProtocol={0:"tls",1:"tcp",2:"udp"}[t.priority>>24])}return e})}function nc(n,e){if(!n.RTCPeerConnection||e.browser==="chrome"&&e.version>102||e.browser==="firefox"&&e.version>=113)return;"sctp"in n.RTCPeerConnection.prototype||Object.defineProperty(n.RTCPeerConnection.prototype,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp}});let t=function(c){if(!c||!c.sdp)return!1;let o=ka.default.splitSections(c.sdp);return o.shift(),o.some(l=>{let u=ka.default.parseMLine(l);return u&&u.kind==="application"&&u.protocol.indexOf("SCTP")!==-1})},i=function(c){let o=c.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(o===null||o.length<2)return-1;let l=parseInt(o[1],10);return l!==l?-1:l},s=function(c){let o=65536;return e.browser==="firefox"&&(e.version<57?c===-1?o=16384:o=2147483637:e.version<60?o=e.version===57?65535:65536:o=2147483637),o},r=function(c,o){let l=65536;e.browser==="firefox"&&e.version===57&&(l=65535);let u=ka.default.matchPrefix(c.sdp,"a=max-message-size:");return u.length>0?l=parseInt(u[0].substring(19),10):e.browser==="firefox"&&o!==-1&&(l=2147483637),l},a=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){if(this._sctp=null,e.browser==="chrome"&&e.version>=76){let{sdpSemantics:o}=this.getConfiguration();o==="plan-b"&&Object.defineProperty(this,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp},enumerable:!0,configurable:!0})}if(t(arguments[0])){let o=i(arguments[0]),l=s(o),u=r(arguments[0],o),f;l===0&&u===0?f=Number.POSITIVE_INFINITY:l===0||u===0?f=Math.max(l,u):f=Math.min(l,u);let h={};Object.defineProperty(h,"maxMessageSize",{get(){return f}}),this._sctp=h}return a.apply(this,arguments)}}function ic(n,e){if(!(n.RTCPeerConnection&&"createDataChannel"in n.RTCPeerConnection.prototype)||e.browser==="chrome"&&e.version>=149||e.browser==="firefox"&&e.version>60)return;function t(s,r){let a=s.send;s.send=function(){let o=arguments[0],l=o.length||o.size||o.byteLength;if(s.readyState==="open"&&r.sctp&&l>r.sctp.maxMessageSize)throw new TypeError("Message too large (can send a maximum of "+r.sctp.maxMessageSize+" bytes)");return a.apply(s,arguments)}}let i=n.RTCPeerConnection.prototype.createDataChannel;n.RTCPeerConnection.prototype.createDataChannel=function(){let r=i.apply(this,arguments);return t(r,this),r},ns(n,"datachannel",s=>(t(s.channel,s.target),s))}function nh(n){if(!n.RTCPeerConnection||"connectionState"in n.RTCPeerConnection.prototype)return;let e=n.RTCPeerConnection.prototype;Object.defineProperty(e,"connectionState",{get(){return{completed:"connected",checking:"connecting"}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(e,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(t){this._onconnectionstatechange&&(this.removeEventListener("connectionstatechange",this._onconnectionstatechange),delete this._onconnectionstatechange),t&&this.addEventListener("connectionstatechange",this._onconnectionstatechange=t)},enumerable:!0,configurable:!0}),["setLocalDescription","setRemoteDescription"].forEach(t=>{let i=e[t];e[t]=function(){return this._connectionstatechangepoly||(this._connectionstatechangepoly=s=>{let r=s.target;if(r._lastConnectionState!==r.connectionState){r._lastConnectionState=r.connectionState;let a=new Event("connectionstatechange",s);r.dispatchEvent(a)}return s},this.addEventListener("iceconnectionstatechange",this._connectionstatechangepoly)),i.apply(this,arguments)}})}function ih(n,e){if(!n.RTCPeerConnection||e.browser==="chrome"&&e.version>=71||e.browser==="safari"&&e._safariVersion>=13.1)return;let t=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(s){if(s&&s.sdp&&s.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){let r=s.sdp.split(`
`).filter(a=>a.trim()!=="a=extmap-allow-mixed").join(`
`);n.RTCSessionDescription&&s instanceof n.RTCSessionDescription?arguments[0]=new n.RTCSessionDescription({type:s.type,sdp:r}):s.sdp=r}return t.apply(this,arguments)}}function sc(n,e){if(!(n.RTCPeerConnection&&n.RTCPeerConnection.prototype))return;let t=n.RTCPeerConnection.prototype.addIceCandidate;!t||t.length===0||(n.RTCPeerConnection.prototype.addIceCandidate=function(){return arguments[0]?(e.browser==="chrome"&&e.version<78||e.browser==="firefox"&&e.version<68||e.browser==="safari")&&arguments[0]&&arguments[0].candidate===""?Promise.resolve():t.apply(this,arguments):(arguments[1]&&arguments[1].apply(null),Promise.resolve())})}function rc(n,e){if(!(n.RTCPeerConnection&&n.RTCPeerConnection.prototype))return;let t=n.RTCPeerConnection.prototype.setLocalDescription;!t||t.length===0||(n.RTCPeerConnection.prototype.setLocalDescription=function(){let s=arguments[0]||{};if(typeof s!="object"||s.type&&s.sdp)return t.apply(this,arguments);if(s={type:s.type,sdp:s.sdp},!s.type)switch(this.signalingState){case"stable":case"have-local-offer":case"have-remote-pranswer":s.type="offer";break;default:s.type="answer";break}return s.sdp||s.type!=="offer"&&s.type!=="answer"?t.apply(this,[s]):(s.type==="offer"?this.createOffer:this.createAnswer).apply(this).then(a=>t.apply(this,[a]))})}var RS=ym(wp());function e_({window:n}={},e={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){let t=ec,i=jg(n),s={browserDetails:i,commonShim:Cp,extractVersion:Ba,disableLog:$g,disableWarnings:Yg,sdp:RS};switch(i.browser){case"chrome":if(!Zu||!ju||!e.shimChrome)return t("Chrome shim is not included in this adapter release."),s;if(i.version===null)return t("Chrome shim can not determine version, not shimming."),s;t("adapter.js shimming chrome."),s.browserShim=Zu,sc(n,i),rc(n,i),Yu(n,i),np(n,i),ju(n,i),ip(n,i),ap(n,i),sp(n,i),rp(n,i),op(n,i),tc(n,i),th(n,i),nh(n,i),nc(n,i),ic(n,i),ih(n,i);break;case"firefox":if(!Qu||!Ku||!e.shimFirefox)return t("Firefox shim is not included in this adapter release."),s;t("adapter.js shimming firefox."),s.browserShim=Qu,sc(n,i),rc(n,i),Ju(n,i),Ku(n,i),lp(n,i),cp(n,i),fp(n,i),up(n,i),hp(n,i),dp(n,i),pp(n,i),mp(n,i),gp(n,i),_p(n,i),tc(n,i),nh(n,i),nc(n,i),ic(n,i);break;case"safari":if(!eh||!e.shimSafari)return t("Safari shim is not included in this adapter release."),s;t("adapter.js shimming safari."),s.browserShim=eh,sc(n,i),rc(n,i),Mp(n,i),Tp(n,i),yp(n,i),xp(n,i),vp(n,i),Sp(n,i),bp(n,i),Ep(n,i),tc(n,i),th(n,i),nc(n,i),ic(n,i),ih(n,i);break;default:t("Unsupported browser!");break}return s}var PS=e_({window:typeof window>"u"?void 0:window}),Rp=PS;function Ir(n,e,t,i){Object.defineProperty(n,e,{get:t,set:i,enumerable:!0,configurable:!0})}var rh=class{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=e=>{let t=[],i=e.byteLength,s=Math.ceil(i/this.chunkedMTU),r=0,a=0;for(;a<i;){let c=Math.min(i,a+this.chunkedMTU),o=e.slice(a,c),l={__peerData:this._dataCount,n:r,data:o,total:s};t.push(l),a=c,r++}return this._dataCount++,t}}};function IS(n){let e=0;for(let s of n)e+=s.byteLength;let t=new Uint8Array(e),i=0;for(let s of n)t.set(s,i),i+=s.byteLength;return t}var Pp=Rp.default||Rp,ac=new class{isWebRTCSupported(){return typeof RTCPeerConnection<"u"}isBrowserSupported(){let n=this.getBrowser(),e=this.getVersion();return this.supportedBrowsers.includes(n)?n==="chrome"?e>=this.minChromeVersion:n==="firefox"?e>=this.minFirefoxVersion:n==="safari"?!this.isIOS&&e>=this.minSafariVersion:!1:!1}getBrowser(){return Pp.browserDetails.browser}getVersion(){return Pp.browserDetails.version||0}isUnifiedPlanSupported(){let n=this.getBrowser(),e=Pp.browserDetails.version||0;if(n==="chrome"&&e<this.minChromeVersion)return!1;if(n==="firefox"&&e>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!("currentDirection"in RTCRtpTransceiver.prototype))return!1;let t,i=!1;try{t=new RTCPeerConnection,t.addTransceiver("audio"),i=!0}catch{}finally{t&&t.close()}return i}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator<"u"?["iPad","iPhone","iPod"].includes(navigator.platform):!1,this.supportedBrowsers=["firefox","chrome","safari"],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},LS=n=>!n||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(n),n_=()=>Math.random().toString(36).slice(2),t_={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"},Ip=class extends rh{noop(){}blobToArrayBuffer(e,t){let i=new FileReader;return i.onload=function(s){s.target&&t(s.target.result)},i.readAsArrayBuffer(e),i}binaryStringToArrayBuffer(e){let t=new Uint8Array(e.length);for(let i=0;i<e.length;i++)t[i]=e.charCodeAt(i)&255;return t.buffer}isSecure(){return location.protocol==="https:"}constructor(...e){super(...e),this.CLOUD_HOST="0.peerjs.com",this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=t_,this.browser=ac.getBrowser(),this.browserVersion=ac.getVersion(),this.pack=Kd,this.unpack=Jd,this.supports=(function(){let t={browser:ac.isBrowserSupported(),webRTC:ac.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!t.webRTC)return t;let i;try{i=new RTCPeerConnection(t_),t.audioVideo=!0;let s;try{s=i.createDataChannel("_PEERJSTEST",{ordered:!0}),t.data=!0,t.reliable=!!s.ordered;try{s.binaryType="blob",t.binaryBlob=!ac.isIOS}catch{}}catch{}finally{s&&s.close()}}catch{}finally{i&&i.close()}return t})(),this.validateId=LS,this.randomToken=n_}},Wn=new Ip,DS="PeerJS: ";var Lp=class{get logLevel(){return this._logLevel}set logLevel(e){this._logLevel=e}log(...e){this._logLevel>=3&&this._print(3,...e)}warn(...e){this._logLevel>=2&&this._print(2,...e)}error(...e){this._logLevel>=1&&this._print(1,...e)}setLogFunction(e){this._print=e}_print(e,...t){let i=[DS,...t];for(let s in i)i[s]instanceof Error&&(i[s]="("+i[s].name+") "+i[s].message);e>=3?console.log(...i):e>=2?console.warn("WARNING",...i):e>=1&&console.error("ERROR",...i)}constructor(){this._logLevel=0}},Pe=new Lp,zp={},NS=Object.prototype.hasOwnProperty,Bn="~";function cc(){}Object.create&&(cc.prototype=Object.create(null),new cc().__proto__||(Bn=!1));function US(n,e,t){this.fn=n,this.context=e,this.once=t||!1}function i_(n,e,t,i,s){if(typeof t!="function")throw new TypeError("The listener must be a function");var r=new US(t,i||n,s),a=Bn?Bn+e:e;return n._events[a]?n._events[a].fn?n._events[a]=[n._events[a],r]:n._events[a].push(r):(n._events[a]=r,n._eventsCount++),n}function sh(n,e){--n._eventsCount===0?n._events=new cc:delete n._events[e]}function Cn(){this._events=new cc,this._eventsCount=0}Cn.prototype.eventNames=function(){var e=[],t,i;if(this._eventsCount===0)return e;for(i in t=this._events)NS.call(t,i)&&e.push(Bn?i.slice(1):i);return Object.getOwnPropertySymbols?e.concat(Object.getOwnPropertySymbols(t)):e};Cn.prototype.listeners=function(e){var t=Bn?Bn+e:e,i=this._events[t];if(!i)return[];if(i.fn)return[i.fn];for(var s=0,r=i.length,a=new Array(r);s<r;s++)a[s]=i[s].fn;return a};Cn.prototype.listenerCount=function(e){var t=Bn?Bn+e:e,i=this._events[t];return i?i.fn?1:i.length:0};Cn.prototype.emit=function(e,t,i,s,r,a){var c=Bn?Bn+e:e;if(!this._events[c])return!1;var o=this._events[c],l=arguments.length,u,f;if(o.fn){switch(o.once&&this.removeListener(e,o.fn,void 0,!0),l){case 1:return o.fn.call(o.context),!0;case 2:return o.fn.call(o.context,t),!0;case 3:return o.fn.call(o.context,t,i),!0;case 4:return o.fn.call(o.context,t,i,s),!0;case 5:return o.fn.call(o.context,t,i,s,r),!0;case 6:return o.fn.call(o.context,t,i,s,r,a),!0}for(f=1,u=new Array(l-1);f<l;f++)u[f-1]=arguments[f];o.fn.apply(o.context,u)}else{var h=o.length,d;for(f=0;f<h;f++)switch(o[f].once&&this.removeListener(e,o[f].fn,void 0,!0),l){case 1:o[f].fn.call(o[f].context);break;case 2:o[f].fn.call(o[f].context,t);break;case 3:o[f].fn.call(o[f].context,t,i);break;case 4:o[f].fn.call(o[f].context,t,i,s);break;default:if(!u)for(d=1,u=new Array(l-1);d<l;d++)u[d-1]=arguments[d];o[f].fn.apply(o[f].context,u)}}return!0};Cn.prototype.on=function(e,t,i){return i_(this,e,t,i,!1)};Cn.prototype.once=function(e,t,i){return i_(this,e,t,i,!0)};Cn.prototype.removeListener=function(e,t,i,s){var r=Bn?Bn+e:e;if(!this._events[r])return this;if(!t)return sh(this,r),this;var a=this._events[r];if(a.fn)a.fn===t&&(!s||a.once)&&(!i||a.context===i)&&sh(this,r);else{for(var c=0,o=[],l=a.length;c<l;c++)(a[c].fn!==t||s&&!a[c].once||i&&a[c].context!==i)&&o.push(a[c]);o.length?this._events[r]=o.length===1?o[0]:o:sh(this,r)}return this};Cn.prototype.removeAllListeners=function(e){var t;return e?(t=Bn?Bn+e:e,this._events[t]&&sh(this,t)):(this._events=new cc,this._eventsCount=0),this};Cn.prototype.off=Cn.prototype.removeListener;Cn.prototype.addListener=Cn.prototype.on;Cn.prefixed=Bn;Cn.EventEmitter=Cn;zp=Cn;var Lr={};Ir(Lr,"ConnectionType",()=>Ys);Ir(Lr,"PeerErrorType",()=>Qt);Ir(Lr,"BaseConnectionErrorType",()=>Dp);Ir(Lr,"DataConnectionErrorType",()=>kp);Ir(Lr,"SerializationType",()=>fh);Ir(Lr,"SocketEventType",()=>$s);Ir(Lr,"ServerMessageType",()=>wn);var Ys=(function(n){return n.Data="data",n.Media="media",n})({}),Qt=(function(n){return n.BrowserIncompatible="browser-incompatible",n.Disconnected="disconnected",n.InvalidID="invalid-id",n.InvalidKey="invalid-key",n.Network="network",n.PeerUnavailable="peer-unavailable",n.SslUnavailable="ssl-unavailable",n.ServerError="server-error",n.SocketError="socket-error",n.SocketClosed="socket-closed",n.UnavailableID="unavailable-id",n.WebRTC="webrtc",n})({}),Dp=(function(n){return n.NegotiationFailed="negotiation-failed",n.ConnectionClosed="connection-closed",n})({}),kp=(function(n){return n.NotOpenYet="not-open-yet",n.MessageToBig="message-too-big",n})({}),fh=(function(n){return n.Binary="binary",n.BinaryUTF8="binary-utf8",n.JSON="json",n.None="raw",n})({}),$s=(function(n){return n.Message="message",n.Disconnected="disconnected",n.Error="error",n.Close="close",n})({}),wn=(function(n){return n.Heartbeat="HEARTBEAT",n.Candidate="CANDIDATE",n.Offer="OFFER",n.Answer="ANSWER",n.Open="OPEN",n.Error="ERROR",n.IdTaken="ID-TAKEN",n.InvalidKey="INVALID-KEY",n.Leave="LEAVE",n.Expire="EXPIRE",n})({}),s_="1.5.5",Np=class extends zp.EventEmitter{constructor(e,t,i,s,r,a=5e3){super(),this.pingInterval=a,this._disconnected=!0,this._messagesQueue=[];let c=e?"wss://":"ws://";this._baseUrl=c+t+":"+i+s+"peerjs?key="+r}start(e,t){this._id=e;let i=`${this._baseUrl}&id=${e}&token=${t}`;this._socket||!this._disconnected||(this._socket=new WebSocket(i+"&version="+s_),this._disconnected=!1,this._socket.onmessage=s=>{let r;try{r=JSON.parse(s.data),Pe.log("Server message received:",r)}catch{Pe.log("Invalid server message",s.data);return}this.emit($s.Message,r)},this._socket.onclose=s=>{this._disconnected||(Pe.log("Socket closed.",s),this._cleanup(),this._disconnected=!0,this.emit($s.Disconnected))},this._socket.onopen=()=>{this._disconnected||(this._sendQueuedMessages(),Pe.log("Socket open"),this._scheduleHeartbeat())})}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){Pe.log("Cannot send heartbeat, because socket closed");return}let e=JSON.stringify({type:wn.Heartbeat});this._socket.send(e),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){let e=[...this._messagesQueue];this._messagesQueue=[];for(let t of e)this.send(t)}send(e){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(e);return}if(!e.type){this.emit($s.Error,"Invalid message");return}if(!this._wsOpen())return;let t=JSON.stringify(e);this._socket.send(t)}close(){this._disconnected||(this._cleanup(),this._disconnected=!0)}_cleanup(){this._socket&&(this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),this._socket=void 0),clearTimeout(this._wsPingTimer)}},ah=class{constructor(e){this.connection=e}startConnection(e){let t=this._startPeerConnection();if(this.connection.peerConnection=t,this.connection.type===Ys.Media&&e._stream&&this._addTracksToConnection(e._stream,t),e.originator){let i=this.connection,s={ordered:!!e.reliable},r=t.createDataChannel(i.label,s);i._initializeDataChannel(r),this._makeOffer()}else this.handleSDP("OFFER",e.sdp)}_startPeerConnection(){Pe.log("Creating RTCPeerConnection.");let e=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(e),e}_setupListeners(e){let t=this.connection.peer,i=this.connection.connectionId,s=this.connection.type,r=this.connection.provider;Pe.log("Listening for ICE candidates."),e.onicecandidate=a=>{!a.candidate||!a.candidate.candidate||(Pe.log(`Received ICE candidates for ${t}:`,a.candidate),r.socket.send({type:wn.Candidate,payload:{candidate:a.candidate,type:s,connectionId:i},dst:t}))},e.oniceconnectionstatechange=()=>{switch(e.iceConnectionState){case"failed":Pe.log("iceConnectionState is failed, closing connections to "+t),this.connection.emitError(Dp.NegotiationFailed,"Negotiation of connection to "+t+" failed."),this.connection.close();break;case"closed":Pe.log("iceConnectionState is closed, closing connections to "+t),this.connection.emitError(Dp.ConnectionClosed,"Connection to "+t+" closed."),this.connection.close();break;case"disconnected":Pe.log("iceConnectionState changed to disconnected on the connection with "+t);break;case"completed":e.onicecandidate=()=>{};break}this.connection.emit("iceStateChanged",e.iceConnectionState)},Pe.log("Listening for data channel"),e.ondatachannel=a=>{Pe.log("Received data channel");let c=a.channel;r.getConnection(t,i)._initializeDataChannel(c)},Pe.log("Listening for remote stream"),e.ontrack=a=>{Pe.log("Received remote stream");let c=a.streams[0],o=r.getConnection(t,i);if(o.type===Ys.Media){let l=o;this._addStreamToMediaConnection(c,l)}}}cleanup(){Pe.log("Cleaning up PeerConnection to "+this.connection.peer);let e=this.connection.peerConnection;if(!e)return;this.connection.peerConnection=null,e.onicecandidate=e.oniceconnectionstatechange=e.ondatachannel=e.ontrack=()=>{};let t=e.signalingState!=="closed",i=!1,s=this.connection.dataChannel;s&&(i=!!s.readyState&&s.readyState!=="closed"),(t||i)&&e.close()}async _makeOffer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let i=await e.createOffer(this.connection.options.constraints);Pe.log("Created offer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(i.sdp=this.connection.options.sdpTransform(i.sdp)||i.sdp);try{await e.setLocalDescription(i),Pe.log("Set localDescription:",i,`for:${this.connection.peer}`);let s={sdp:i,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===Ys.Data){let r=this.connection;s={...s,label:r.label,reliable:r.reliable,serialization:r.serialization}}t.socket.send({type:wn.Offer,payload:s,dst:this.connection.peer})}catch(s){s!="OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer"&&(t.emitError(Qt.WebRTC,s),Pe.log("Failed to setLocalDescription, ",s))}}catch(i){t.emitError(Qt.WebRTC,i),Pe.log("Failed to createOffer, ",i)}}async _makeAnswer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let i=await e.createAnswer();Pe.log("Created answer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(i.sdp=this.connection.options.sdpTransform(i.sdp)||i.sdp);try{await e.setLocalDescription(i),Pe.log("Set localDescription:",i,`for:${this.connection.peer}`),t.socket.send({type:wn.Answer,payload:{sdp:i,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(s){t.emitError(Qt.WebRTC,s),Pe.log("Failed to setLocalDescription, ",s)}}catch(i){t.emitError(Qt.WebRTC,i),Pe.log("Failed to create answer, ",i)}}async handleSDP(e,t){t=new RTCSessionDescription(t);let i=this.connection.peerConnection,s=this.connection.provider;Pe.log("Setting remote description",t);let r=this;try{await i.setRemoteDescription(t),Pe.log(`Set remoteDescription:${e} for:${this.connection.peer}`),e==="OFFER"&&await r._makeAnswer()}catch(a){s.emitError(Qt.WebRTC,a),Pe.log("Failed to setRemoteDescription, ",a)}}async handleCandidate(e){Pe.log("handleCandidate:",e);try{await this.connection.peerConnection.addIceCandidate(e),Pe.log(`Added ICE candidate for:${this.connection.peer}`)}catch(t){this.connection.provider.emitError(Qt.WebRTC,t),Pe.log("Failed to handleCandidate, ",t)}}_addTracksToConnection(e,t){if(Pe.log(`add tracks from stream ${e.id} to peer connection`),!t.addTrack)return Pe.error("Your browser does't support RTCPeerConnection#addTrack. Ignored.");e.getTracks().forEach(i=>{t.addTrack(i,e)})}_addStreamToMediaConnection(e,t){Pe.log(`add stream ${e.id} to media connection ${t.connectionId}`),t.addStream(e)}},oh=class extends zp.EventEmitter{emitError(e,t){Pe.error("Error:",t),this.emit("error",new Up(`${e}`,t))}},Up=class extends Error{constructor(e,t){typeof t=="string"?super(t):(super(),Object.assign(this,t)),this.type=e}},ch=class extends oh{get open(){return this._open}constructor(e,t,i){super(),this.peer=e,this.provider=t,this.options=i,this._open=!1,this.metadata=i.metadata}},lh=class n extends ch{static#e=this.ID_PREFIX="mc_";get type(){return Ys.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(e,t,i){super(e,t,i),this._localStream=this.options._stream,this.connectionId=this.options.connectionId||n.ID_PREFIX+Wn.randomToken(),this._negotiator=new ah(this),this._localStream&&this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{Pe.log(`DC#${this.connectionId} dc connection success`),this.emit("willCloseOnRemote")},this.dataChannel.onclose=()=>{Pe.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(e){Pe.log("Receiving stream",e),this._remoteStream=e,super.emit("stream",e)}handleMessage(e){let t=e.type,i=e.payload;switch(e.type){case wn.Answer:this._negotiator.handleSDP(t,i.sdp),this._open=!0;break;case wn.Candidate:this._negotiator.handleCandidate(i.candidate);break;default:Pe.warn(`Unrecognized message type:${t} from peer:${this.peer}`);break}}answer(e,t={}){if(this._localStream){Pe.warn("Local stream already exists on this MediaConnection. Are you answering a call twice?");return}this._localStream=e,t&&t.sdpTransform&&(this.options.sdpTransform=t.sdpTransform),this._negotiator.startConnection({...this.options._payload,_stream:e});let i=this.provider._getMessages(this.connectionId);for(let s of i)this.handleMessage(s);this._open=!0}close(){this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this._localStream=null,this._remoteStream=null,this.provider&&(this.provider._removeConnection(this),this.provider=null),this.options&&this.options._stream&&(this.options._stream=null),this.open&&(this._open=!1,super.emit("close"))}},Op=class{constructor(e){this._options=e}_buildRequest(e){let t=this._options.secure?"https":"http",{host:i,port:s,path:r,key:a}=this._options,c=new URL(`${t}://${i}:${s}${r}${a}/${e}`);return c.searchParams.set("ts",`${Date.now()}${Math.random()}`),c.searchParams.set("version",s_),fetch(c.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{let e=await this._buildRequest("id");if(e.status!==200)throw new Error(`Error. Status:${e.status}`);return e.text()}catch(e){Pe.error("Error retrieving ID",e);let t="";throw this._options.path==="/"&&this._options.host!==Wn.CLOUD_HOST&&(t=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),new Error("Could not get an ID from the server."+t)}}async listAllPeers(){try{let e=await this._buildRequest("peers");if(e.status!==200){if(e.status===401){let t="";throw this._options.host===Wn.CLOUD_HOST?t="It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.":t="You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.",new Error("It doesn't look like you have permission to list peers IDs. "+t)}throw new Error(`Error. Status:${e.status}`)}return e.json()}catch(e){throw Pe.error("Error retrieving list peers",e),new Error("Could not get list peers from the server."+e)}}},uh=class n extends ch{static#e=this.ID_PREFIX="dc_";static#t=this.MAX_BUFFERED_AMOUNT=8388608;get type(){return Ys.Data}constructor(e,t,i){super(e,t,i),this.connectionId=this.options.connectionId||n.ID_PREFIX+n_(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new ah(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{Pe.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit("open")},this.dataChannel.onmessage=t=>{Pe.log(`DC#${this.connectionId} dc onmessage:`,t.data)},this.dataChannel.onclose=()=>{Pe.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this.provider&&(this.provider._removeConnection(this),this.provider=null),this.dataChannel&&(this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,this.dataChannel=null),this.open&&(this._open=!1,super.emit("close"))}send(e,t=!1){if(!this.open){this.emitError(kp.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");return}return this._send(e,t)}async handleMessage(e){let t=e.payload;switch(e.type){case wn.Answer:await this._negotiator.handleSDP(e.type,t.sdp);break;case wn.Candidate:await this._negotiator.handleCandidate(t.candidate);break;default:Pe.warn("Unrecognized message type:",e.type,"from peer:",this.peer);break}}},lc=class extends uh{get bufferSize(){return this._bufferSize}_initializeDataChannel(e){super._initializeDataChannel(e),this.dataChannel.binaryType="arraybuffer",this.dataChannel.addEventListener("message",t=>this._handleDataMessage(t))}_bufferedSend(e){(this._buffering||!this._trySend(e))&&(this._buffer.push(e),this._bufferSize=this._buffer.length)}_trySend(e){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>uh.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(e)}catch(t){return Pe.error(`DC#:${this.connectionId} Error when sending:`,t),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open||this._buffer.length===0)return;let e=this._buffer[0];this._trySend(e)&&(this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer())}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._buffer=[],this._bufferSize=0,super.close()}constructor(...e){super(...e),this._buffer=[],this._bufferSize=0,this._buffering=!1}},oc=class extends lc{close(e){super.close(e),this._chunkedData={}}constructor(e,t,i){super(e,t,i),this.chunker=new rh,this.serialization=fh.Binary,this._chunkedData={}}_handleDataMessage({data:e}){let t=Jd(e),i=t.__peerData;if(i){if(i.type==="close"){this.close();return}this._handleChunk(t);return}this.emit("data",t)}_handleChunk(e){let t=e.__peerData,i=this._chunkedData[t]||{data:[],count:0,total:e.total};if(i.data[e.n]=new Uint8Array(e.data),i.count++,this._chunkedData[t]=i,i.total===i.count){delete this._chunkedData[t];let s=IS(i.data);this._handleDataMessage({data:s})}}_send(e,t){let i=Kd(e);if(i instanceof Promise)return this._send_blob(i);if(!t&&i.byteLength>this.chunker.chunkedMTU){this._sendChunks(i);return}this._bufferedSend(i)}async _send_blob(e){let t=await e;if(t.byteLength>this.chunker.chunkedMTU){this._sendChunks(t);return}this._bufferedSend(t)}_sendChunks(e){let t=this.chunker.chunk(e);Pe.log(`DC#${this.connectionId} Try to send ${t.length} chunks...`);for(let i of t)this.send(i,!0)}},Fp=class extends lc{_handleDataMessage({data:e}){super.emit("data",e)}_send(e,t){this._bufferedSend(e)}constructor(...e){super(...e),this.serialization=fh.None}},Bp=class extends lc{_handleDataMessage({data:e}){let t=this.parse(this.decoder.decode(e)),i=t.__peerData;if(i&&i.type==="close"){this.close();return}this.emit("data",t)}_send(e,t){let i=this.encoder.encode(this.stringify(e));if(i.byteLength>=Wn.chunkedMTU){this.emitError(kp.MessageToBig,"Message too big for JSON channel");return}this._bufferedSend(i)}constructor(...e){super(...e),this.serialization=fh.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}};var hh=class n extends oh{static#e=this.DEFAULT_KEY="peerjs";get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){let e=Object.create(null);for(let[t,i]of this._connections)e[t]=i;return e}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(e,t){super(),this._serializers={raw:Fp,json:Bp,binary:oc,"binary-utf8":oc,default:oc},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let i;if(e&&e.constructor==Object?t=e:e&&(i=e.toString()),t={debug:0,host:Wn.CLOUD_HOST,port:Wn.CLOUD_PORT,path:"/",key:n.DEFAULT_KEY,token:Wn.randomToken(),config:Wn.defaultConfig,referrerPolicy:"strict-origin-when-cross-origin",serializers:{},...t},this._options=t,this._serializers={...this._serializers,...this.options.serializers},this._options.host==="/"&&(this._options.host=window.location.hostname),this._options.path&&(this._options.path[0]!=="/"&&(this._options.path="/"+this._options.path),this._options.path[this._options.path.length-1]!=="/"&&(this._options.path+="/")),this._options.secure===void 0&&this._options.host!==Wn.CLOUD_HOST?this._options.secure=Wn.isSecure():this._options.host==Wn.CLOUD_HOST&&(this._options.secure=!0),this._options.logFunction&&Pe.setLogFunction(this._options.logFunction),Pe.logLevel=this._options.debug||0,this._api=new Op(t),this._socket=this._createServerConnection(),!Wn.supports.audioVideo&&!Wn.supports.data){this._delayedAbort(Qt.BrowserIncompatible,"The current browser does not support WebRTC");return}if(i&&!Wn.validateId(i)){this._delayedAbort(Qt.InvalidID,`ID "${i}" is invalid`);return}i?this._initialize(i):this._api.retrieveId().then(s=>this._initialize(s)).catch(s=>this._abort(Qt.ServerError,s))}_createServerConnection(){let e=new Np(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return e.on($s.Message,t=>{this._handleMessage(t)}),e.on($s.Error,t=>{this._abort(Qt.SocketError,t)}),e.on($s.Disconnected,()=>{this.disconnected||(this.emitError(Qt.Network,"Lost connection to server."),this.disconnect())}),e.on($s.Close,()=>{this.disconnected||this._abort(Qt.SocketClosed,"Underlying socket is already closed.")}),e}_initialize(e){this._id=e,this.socket.start(e,this._options.token)}_handleMessage(e){let t=e.type,i=e.payload,s=e.src;switch(t){case wn.Open:this._lastServerId=this.id,this._open=!0,this.emit("open",this.id);break;case wn.Error:this._abort(Qt.ServerError,i.msg);break;case wn.IdTaken:this._abort(Qt.UnavailableID,`ID "${this.id}" is taken`);break;case wn.InvalidKey:this._abort(Qt.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case wn.Leave:Pe.log(`Received leave message from ${s}`),this._cleanupPeer(s),this._connections.delete(s);break;case wn.Expire:this.emitError(Qt.PeerUnavailable,`Could not connect to peer ${s}`);break;case wn.Offer:{let r=i.connectionId,a=this.getConnection(s,r);if(a&&(a.close(),Pe.warn(`Offer received for existing Connection ID:${r}`)),i.type===Ys.Media){let o=new lh(s,this,{connectionId:r,_payload:i,metadata:i.metadata});a=o,this._addConnection(s,a),this.emit("call",o)}else if(i.type===Ys.Data){let o=new this._serializers[i.serialization](s,this,{connectionId:r,_payload:i,metadata:i.metadata,label:i.label,serialization:i.serialization,reliable:i.reliable});a=o,this._addConnection(s,a),this.emit("connection",o)}else{Pe.warn(`Received malformed connection type:${i.type}`);return}let c=this._getMessages(r);for(let o of c)a.handleMessage(o);break}default:{if(!i){Pe.warn(`You received a malformed message from ${s} of type ${t}`);return}let r=i.connectionId,a=this.getConnection(s,r);a&&a.peerConnection?a.handleMessage(e):r?this._storeMessage(r,e):Pe.warn("You received an unrecognized message:",e);break}}}_storeMessage(e,t){this._lostMessages.has(e)||this._lostMessages.set(e,[]),this._lostMessages.get(e).push(t)}_getMessages(e){let t=this._lostMessages.get(e);return t?(this._lostMessages.delete(e),t):[]}connect(e,t={}){if(t={serialization:"default",...t},this.disconnected){Pe.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available."),this.emitError(Qt.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}let i=new this._serializers[t.serialization](e,this,t);return this._addConnection(e,i),i}call(e,t,i={}){if(this.disconnected){Pe.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect."),this.emitError(Qt.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}if(!t){Pe.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}let s=new lh(e,this,{...i,_stream:t});return this._addConnection(e,s),s}_addConnection(e,t){Pe.log(`add connection ${t.type}:${t.connectionId} to peerId:${e}`),this._connections.has(e)||this._connections.set(e,[]),this._connections.get(e).push(t)}_removeConnection(e){let t=this._connections.get(e.peer);if(t){let i=t.indexOf(e);i!==-1&&t.splice(i,1)}this._lostMessages.delete(e.connectionId)}getConnection(e,t){let i=this._connections.get(e);if(!i)return null;for(let s of i)if(s.connectionId===t)return s;return null}_delayedAbort(e,t){setTimeout(()=>{this._abort(e,t)},0)}_abort(e,t){Pe.error("Aborting!"),this.emitError(e,t),this._lastServerId?this.disconnect():this.destroy()}destroy(){this.destroyed||(Pe.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit("close"))}_cleanup(){for(let e of this._connections.keys())this._cleanupPeer(e),this._connections.delete(e);this.socket.removeAllListeners()}_cleanupPeer(e){let t=this._connections.get(e);if(t)for(let i of t)i.close()}disconnect(){if(this.disconnected)return;let e=this.id;Pe.log(`Disconnect peer with ID:${e}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=e,this._id=null,this.emit("disconnected",e)}reconnect(){if(this.disconnected&&!this.destroyed)Pe.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else{if(this.destroyed)throw new Error("This peer cannot reconnect to the server. It has already been destroyed.");if(!this.disconnected&&!this.open)Pe.error("In a hurry? We're still trying to make the initial connection!");else throw new Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}}listAllPeers(e=t=>{}){this._api.listAllPeers().then(t=>e(t)).catch(t=>this._abort(Qt.ServerError,t))}};var r_="ABCDEFGHJKMNPQRSTUVWXYZ23456789",a_="isla-candil-v1-",o_=()=>Array.from(crypto.getRandomValues(new Uint8Array(6)),n=>r_[n%r_.length]).join("");function c_({codigo:n,recibe:e,cambia:t}){let i=null,s=null,r=null,a=0,c=!1,o=0,l=[],u=[],f=location.hostname==="localhost"&&new URLSearchParams(location.search).get("peer"),h=f?{host:"localhost",port:+f,path:"/",config:{iceServers:[]}}:{},d={estado:"solo",error:"",get dentro(){return d.estado==="juntos"}},m=(E,T="")=>{d.estado=E,d.error=T,t?.(d)},x=()=>{let E=l.splice(0);u.length=0,E.forEach(T=>T.no(Error("sin conexi\xF3n")))};function g(E){if(s&&s!==E&&s.open){E.on("open",()=>{E.send({t:"lleno"}),setTimeout(()=>E.close(),300)});return}s=E,o=Date.now(),E.on("open",()=>{s===E&&(a=0,o=Date.now(),m("juntos"),e({t:"conectado"}))}),E.on("data",A=>{if(!(s!==E||!A||typeof A!="object"||typeof A.t!="string")){if(o=Date.now(),A.t==="lleno"){r=null,m("fallo","Ya hay otra persona en esa isla.");return}if(A.t!=="q"){if(/^x-/.test(A.t)){let S=l.findIndex(_=>_.t.includes(A.t));S>=0?l.splice(S,1)[0].si(A):u.length<40&&u.push(A);return}e(A)}}});let T=()=>{s===E&&(s=null,x(),e({t:"adios"}),r&&c?(m("buscando"),setTimeout(p,2500)):m(i?.open?"espera":"solo"))};E.on("close",T),E.on("error",T)}function p(){if(!c||!r||s?.open)return;if(a++>25){m("fallo","No he podido encontrar el otro m\xF3vil.");return}if(!i?.open){i?.disconnected&&!i.destroyed&&i.reconnect(),setTimeout(p,2500);return}let E=i.connect(a_+r,{reliable:!0,serialization:"json"});g(E),setTimeout(()=>{if(s===E&&!E.open){s=null;try{E.close()}catch{}p()}},9e3)}function y(){if(c=!0,i&&!i.destroyed){i.disconnected&&i.reconnect();return}m("abriendo"),i=new hh(a_+n,h),i.on("open",()=>{s?.open||m(r?"buscando":"espera"),r&&p()}),i.on("connection",g),i.on("disconnected",()=>{c&&!i.destroyed&&setTimeout(()=>{try{i.disconnected&&i.reconnect()}catch{}},3e3)}),i.on("error",E=>{E.type==="peer-unavailable"?(s=null,a>3&&m("buscando","Todav\xEDa no lo encuentro. \xBFTiene el otro m\xF3vil abierta la isla para jugar a dos?"),setTimeout(p,3e3)):s?.open||(m("fallo",E.type==="unavailable-id"?"Tu c\xF3digo est\xE1 abierto en otra ventana. Ci\xE9rrala y prueba otra vez.":"No hay conexi\xF3n con el servicio que une los m\xF3viles. Revisa Internet."),["unavailable-id","network","server-error","socket-error","browser-incompatible"].includes(E.type)&&(i.destroy(),i=null))})}return d.abre=()=>{r=null,y()},d.une=E=>{r=E,a=0;let T=i?.open;y(),T&&(m("buscando"),p())},d.cierra=()=>{c=!1,r=null;let E=s;s=null;try{E?.close()}catch{}x();try{i?.destroy()}catch{}i=null,e({t:"adios"}),m("solo")},d.manda=E=>{if(s?.open)try{s.send(E)}catch{}},d.espera=(...E)=>{let T=u.findIndex(A=>E.includes(A.t));return T>=0?Promise.resolve(u.splice(T,1)[0]):d.dentro?new Promise((A,S)=>l.push({t:E,si:A,no:S})):Promise.reject(Error("sin conexi\xF3n"))},d.limpia=()=>{u.length=0},setInterval(()=>{if(s?.open&&(d.manda({t:"q"}),Date.now()-o>14e3))try{s.close()}catch{}},3e3),document.addEventListener("visibilitychange",()=>{!document.hidden&&c&&(o=Date.now(),i?.disconnected&&!i.destroyed&&i.reconnect(),r&&!s&&(a=0,p()))}),d}var dh=(n,e=0,t=0)=>[ke[n][0]+e,ke[n][1]+t],l_={chivasca:"narvito",narvito:"musgopo",musgopo:"chivasca"},di={candela:{n:"Candela",look:{p:2,pelo:"#d8d3dc",ropa:"#e8553f",pan:"#5b4a5e",piel:"#eebf98",bata:1},en:dh("pueblo",3.2,3)},alba:{n:"Alba",look:{p:1,pelo:"#c9653a",ropa:"#ff8fa8",ropa2:"#fff",pan:"#fff"},en:[-12.6,41.8]},tobias:{n:"Tob\xEDas",look:{p:0,pelo:"#3a2a2a",ropa:"#3f8fd0",piel:"#c98d62",barba:1},en:[5.6,40.9]},cosme:{n:"Cosme",look:{p:0,pelo:"#e6e1e8",ropa:"#6aa84f",gorro:"#8a6d3b"},ruta:[[-12,52],[-4,54],[4,50],[-3,40]],habla:["Las hierbas no muerden, pero lo que vive dentro s\xED.","F\xEDjate en los tipos: el agua apaga el fuego, el fuego quema las plantas y las plantas se beben el agua.","De noche la isla cambia. Yo a esa hora prefiero mi sill\xF3n.","Un brumo dormido o paralizado se captura mucho mejor. Me lo ense\xF1\xF3 mi abuela."]},lila:{n:"Lila",look:{p:3,pelo:"#2c2230",ropa:"#9a74c9",piel:"#8f5f42"},en:[-19,52],habla:["Estoy haciendo un cuaderno con todos los brumos de la isla.","Si consigues ocho distintos, ven a verme y te doy algo que brilla."]},vera:{n:"Vera",look:{p:4,pelo:"#e0568a",ropa:"#4b3a8a",ropa2:"#ffc83d",pan:"#2a2140"},en:[-5.4,25]},nel:{n:"Nel",tr:1,look:{p:0,pelo:"#d9a441",ropa:"#3fa446",gorro:"#3fa446"},ruta:[[-14,14],[-4,12],[8,16],[-2,20]],eq:[["plumeta",4],["guijo",4]],a:"\xA1Eh, t\xFA! \xA1Mis brumos y yo llevamos toda la ma\xF1ana entrenando!",b:"Vaya paliza. \xBFMe ense\xF1as ese truco?"},iria:{n:"Iria",tr:1,look:{p:1,pelo:"#7a3b22",ropa:"#ff9f3a",pan:"#5b3a78"},ruta:[[-18,-2],[-8,-6],[0,-2],[-10,6]],eq:[["zumbix",5],["plumeta",5]],a:"Zumbix ha notado electricidad en el aire. \xA1Eres t\xFA!",b:"Se nos han fundido los plomos."},marcos:{n:"Marcos",tr:1,look:{p:3,pelo:"#40261a",ropa:"#4ab8ff",piel:"#a86f4a",pan:"#f0e2c0"},ruta:[[8,78],[16,72],[6,66],[-4,74]],eq:[["medulina",6],["narvito",6]],a:"La marea est\xE1 perfecta para un combate.",b:"Me has dejado seco."},gus:{n:"Gus",tr:1,look:{p:0,pelo:"#a0522d",ropa:"#8a6d3b",gorro:"#5b7a3a",barba:1},ruta:[[-40,-10],[-46,-18],[-38,-22],[-34,-12]],eq:[["musgopo",7],["cascarin",7]],a:"En este bosque mando yo. Bueno, yo y Musgopo.",b:"Los \xE1rboles no van a hablar de otra cosa."},tina:{n:"Tina",tr:1,look:{p:2,pelo:"#30203a",ropa:"#5fc2b0"},ruta:[[-58,-10],[-66,-16],[-60,-26],[-52,-18]],eq:[["zumbix",8],["plumeta",8],["musgopo",8]],a:"\xA1Chsss! Vas a asustar a los brumos. Mejor luchamos.",b:"Tu equipo sabe moverse sin hacer ruido."},noa:{n:"Noa",tr:1,look:{p:1,pelo:"#1f2a4a",ropa:"#2a8fe0",piel:"#d9a57c"},ruta:[[34,20],[32,32],[36,42],[30,26]],eq:[["narvito",10],["medulina",10]],a:"El lago refleja a quien va a perder. \xBFTe asomas?",b:"Pues s\xED que me reflejaba a m\xED."},hugo:{n:"Hugo",tr:1,look:{p:4,pelo:"#e8553f",ropa:"#3a3a48",ropa2:"#ff7a1a"},ruta:[[20,-22],[28,-26],[22,-30],[14,-24]],eq:[["tiznito",12],["guijo",12]],a:"Aqu\xED arriba solo sube quien aguanta el calor.",b:"Me has bajado los humos."},sara:{n:"Sara",tr:1,look:{p:2,pelo:"#f0d9a0",ropa:"#a83a5a"},ruta:[[52,-30],[60,-38],[66,-48],[56,-36]],eq:[["draguin",13],["mordonte",13]],a:"Busco dragones. T\xFA me sirves para calentar.",b:"Con esa fuerza, a lo mejor el drag\xF3n eres t\xFA."},olmo:{n:"Olmo",gu:1,look:{p:2,pelo:"#e6e1d0",ropa:"#3f8f45",ropa2:"#d9b493",barba:1,bata:1},en:dh("gBosque",0,-2.4),eq:[["cascarin",8],["musgopo",9],["musgopo",10]],a:"La chispa verde es del bosque. Demu\xE9strame que se la vas a devolver a la isla y no a tu bolsillo.",b:"El bosque se f\xEDa de ti. Toma la chispa verde."},marina:{n:"Marina",gu:1,look:{p:1,pelo:"#2a6fc0",ropa:"#dff0ff",ropa2:"#2a8fe0",pan:"#2a6fc0",piel:"#c98d62"},en:dh("gLago",0,-2.4),eq:[["narvito",11],["medulina",12],["zumbix",12]],a:"La chispa azul no se compra ni se pide. Se gana.",b:"Fluyes bien. La chispa azul es tuya."},ceniza:{n:"Ceniza",gu:1,look:{p:4,pelo:"#d9d4e6",ropa:"#5a1f2a",ropa2:"#ff7a1a",pan:"#2a1a24",piel:"#8f5f42"},en:dh("gVolcan",0,-2.4),eq:[["tiznito",14],["guijo",15],["cabrascua",16]],a:"Muchos llegan hasta aqu\xED. Casi todos bajan rodando.",b:"T\xFA no ruedas. Ll\xE9vate la chispa roja, y corre antes de que me arrepienta."}},ph=[["Un faro apagado","Habla con Candela, junto a la fuente.",()=>di.candela.en],["La primera rival","Vera te espera en la salida norte del pueblo.",()=>di.vera.en],["Tu primer candil","Ac\xE9rcate a un brumo en la pradera, debil\xEDtalo y l\xE1nzale un candil.",()=>[-6,6]],["Un equipo de verdad","Re\xFAne 3 brumos y gana a 2 entrenadores.",()=>[-4,14]],["La chispa verde","Gana a Olmo en el Bosque Musgoso. Mejor con nivel 10.",()=>di.olmo.en],["La chispa azul","Gana a Marina en el Lago Espejo. Mejor con nivel 13.",()=>di.marina.en],["Vera ha mejorado","Vera te corta el paso camino del monte.",()=>[8,-17]],["La chispa roja","Gana a Ceniza en el Monte Rescoldo. Mejor con nivel 16.",()=>di.ceniza.en],["Encender el faro","Lleva las tres chispas a Candela, al pie del faro.",()=>[22,69]],["El primer farol","Una luz brilla en la cima del Monte Rescoldo.",()=>ke.cima],["Cap\xEDtulo 1 completado","Sigue explorando: evoluciones, criaturas raras, revanchas y duelos.",()=>null]],u_=[[-26,40],[18,50],[-34,70],[36,72],[-20,20],[14,0],[20,26],[-30,8],[-44,-30],[-72,-20],[-60,-44],[-50,-4],[-30,-30],[0,-30],[-10,-46],[44,48],[70,42],[76,22],[30,-8],[54,2],[40,-26],[62,-30],[76,-52],[50,-76],[30,-66],[47,-60],[-70,10],[-50,40],[-10,84],[4,26]];var Vp=[{p:0,pelo:"#5b3324",ropa:"#ff5a4e"},{p:4,pelo:"#e8b13a",ropa:"#2a8fe0",piel:"#f2c09a",ro:1},{p:1,pelo:"#a3442a",ropa:"#3fa446",fa:1,ro:3},{p:3,pelo:"#2a1c1a",ropa:"#ffc83d",piel:"#9a6844",ro:5},{p:2,pelo:"#2c2440",ropa:"#7a5bd0",piel:"#e2ad84",pt:2,ga:1},{p:0,pelo:"#22202a",ropa:"#2fa39a",go:1,gc:"#ff5a4e",piel:"#d59c70",ro:2}],Dr={piel:"#f2c09a",oj:"#2a2140",ce:0,fa:0,p:0,pelo:"#5b3324",cu:0,al:1,ro:0,ropa:"#ff5a4e",ropa2:"#ffffff",pt:0,pan:"#3a4a78",zc:"#ff5a4e",go:0,gc:"#2a8fe0",ga:0,es:0,ec:"#7a4632"},Ga=["#ff5a4e","#ff8a3d","#ffc83d","#8fcf4a","#3fa446","#2fa39a","#4ab8ff","#2a6fd0","#7a5bd0","#c95fc0","#ff8fb8","#fffdf6","#a9a3b5","#5b4a5e","#2a2433","#8a5a34"],Gp=[["Cara",[["piel","Piel",["#ffe0c7","#f8cfa8","#f2c09a","#e2ad84","#d59c70","#bd8256","#9a6844","#7a4e32","#57361f"]],["oj","Color de ojos",["#2a2140","#6b3f22","#a5702a","#2f8a3a","#2a7fd0","#38b0b0","#7a5bd0","#8d8a96"]],["ce","Cejas",["Normales","Serias","Alzadas","Sin cejas"]],["fa","Rasgos",["Nada","Pecas","Barba","Bigote","Perilla","Tirita","Pinturas"]]]],["Pelo",[["p","Peinado",["Corto","Coleta","Largo","Rizado","De punta","Rapado","Mo\xF1o","Dos coletas","Cresta","Media melena","Trenzas","Sin pelo"]],["pelo","Color",["#22202a","#3a241c","#5b3324","#8a5a34","#a3442a","#d9743a","#e8b13a","#f5dc8a","#d8d3dc","#ff6fa8","#8f5fe0","#3a8fe8","#2fb8a0","#5fc24a"]]]],["Cuerpo",[["al","Altura",["Baja","Media","Alta"]],["cu","Complexi\xF3n",["Normal","Delgada","Fuerte","Redonda"]]]],["Ropa",[["ro","Parte de arriba",["Camiseta","Sudadera","Chaqueta","Peto","T\xFAnica","Rayas"]],["ropa","Color",Ga],["ropa2","Color de detalle",Ga],["pt","Parte de abajo",["Pantal\xF3n largo","Pantal\xF3n corto","Falda"]],["pan","Color",Ga],["zc","Zapatillas",Ga]]],["Extras",[["go","En la cabeza",["Nada","Gorra","Gorro de lana","Sombrero de paja","Cinta","Corona de hojas","Capucha de dino","Orejas de gato"]],["gc","Color",Ga],["ga","Gafas",["Sin gafas","Redondas","De sol","De explorador"]],["es","En la espalda",["Mochila","Capa","Bufanda","Nada"]],["ec","Color",Ga]]]],bs=Object.fromEntries(Gp.flatMap(([,n])=>n.map(([e,,t])=>[e,t])));function Nr(n){typeof n=="number"&&(n=Vp[n]);let e={...Dr,zc:n?.ropa||Dr.zc};if(n&&typeof n=="object")for(let t in bs){let i=n[t];i!==void 0&&(typeof Dr[t]=="number"?Number.isInteger(i)&&i>=0&&i<bs[t].length&&(e[t]=i):bs[t].includes(i)&&(e[t]=i))}return bs.zc.includes(e.zc)||(e.zc=Dr.zc),e}var OS=()=>{let n={};for(let e in bs)n[e]=typeof Dr[e]=="number"?Math.random()*bs[e].length|0:bs[e][Math.random()*bs[e].length|0];return Math.random()<.5&&(n.go=0),Math.random()<.5&&(n.ga=0),n.p===11&&(n.p=0),n};function Hp(n,e){return new Promise(t=>{let i=Nr(n),s=0,r=.35,a=null,c=!0,o=null,l=we("#cre");l.hidden=!1,l.innerHTML=`<div class="ve"><canvas></canvas><button data-z>Al azar</button>${e?'<button data-v aria-label="Volver">\xD7</button>':""}</div><div class="pn"><nav>${Gp.map(([M],I)=>`<button data-t="${I}">${M}</button>`).join("")}</nav><div class="li"></div><button class="pr" data-ok>Listo</button></div>`;let u=l.querySelector("canvas"),f=new ps({canvas:u,antialias:!0,alpha:!0});f.setPixelRatio(Math.min(2,devicePixelRatio));let h=new Ei,d=new Zt(24,1,.1,50);h.add(new Ai("#fff","#a98",1.9));let m=new wi("#fff3dd",2.2);m.position.set(-3,5,6),h.add(m);let x=new nt(new Wi(.62,.7,.1,40),new hs({color:"#8fd06a"}));x.position.y=-.06,h.add(x);let g=M=>M.traverse(I=>I.geometry?.dispose()),p=()=>{o&&(h.remove(o),g(o)),o=gs(i),h.add(o)},y={y:.72,d:5.4},E=()=>{let M=l.querySelector(".li"),I=M.dataset.t==s?M.scrollTop:0;M.dataset.t=s,l.querySelectorAll("nav button").forEach((C,z)=>C.classList.toggle("v",z===s)),M.innerHTML=Gp[s][1].map(([C,z,H])=>{let N=typeof Dr[C]=="string";return`<h3>${z}</h3><div class="${N?"co":"op2"}">${H.map((W,U)=>{let k=N?W:U;return`<button data-k="${C}" data-i="${U}" class="${i[C]===k?"v":""}" ${N?`style="background:${W}" aria-label="${z} ${U+1}"`:""}>${N?"":W}</button>`}).join("")}</div>`}).join(""),M.scrollTop=I},T=performance.now(),A=T,S=M=>{if(!c)return;requestAnimationFrame(S);let I=u.clientWidth,C=u.clientHeight;(u.width!==Math.round(I*f.getPixelRatio())||u.height!==Math.round(C*f.getPixelRatio()))&&(f.setSize(I,C,!1),d.aspect=I/C,d.updateProjectionMatrix());let z=Math.min(.05,(M-A)/1e3);A=M;let H=s<2?{y:1.12,d:2.9}:{y:.74,d:4.7};y.y+=(H.y-y.y)*z*6,y.d+=(H.d-y.d)*z*6;let N=y.d*Math.max(1,.8/d.aspect);d.position.set(0,y.y+N*.1,N),d.lookAt(0,y.y,0),o.rotation.y+=(r-o.rotation.y)*Math.min(1,z*12),gr(o,(M-T)/1e3,0),f.render(h,d)};u.onpointerdown=M=>{a=M.clientX,u.setPointerCapture(M.pointerId)},u.onpointermove=M=>{a!==null&&(r+=(M.clientX-a)*.012,a=M.clientX)},u.onpointerup=u.onpointercancel=()=>{a=null};let _=M=>{c=!1,g(o),f.dispose(),f.forceContextLoss?.(),l.hidden=!0,l.innerHTML="",t(M)};l.onclick=M=>{let I=M.target.closest("button");if(I)if(Ie("toque"),I.dataset.t)s=+I.dataset.t,E();else if(I.dataset.k){let C=I.dataset.k,z=+I.dataset.i;i[C]=typeof Dr[C]=="string"?bs[C][z]:z,p(),E()}else"z"in I.dataset?(i=Nr(OS()),p(),E()):"ok"in I.dataset?_(i):"v"in I.dataset&&_(null)},p(),E(),requestAnimationFrame(S)})}var Kp="isla-candil-1",zr=new ps({canvas:we("#c"),antialias:!0,powerPreference:"high-performance"});zr.shadowMap.enabled=!0;zr.shadowMap.type=or;var hc=Math.min(devicePixelRatio,2);zr.setPixelRatio(hc);var gn=new Zt(55,1,.1,500),Qp=()=>{zr.setSize(innerWidth,innerHeight,!1),gn.aspect=innerWidth/innerHeight,gn.fov=gn.aspect<1?62:48,gn.updateProjectionMatrix()};addEventListener("resize",Qp);Qp();var R=null,St=null,Sh=0,ft=0,Be=!0,v_=0,ni=()=>Date.now()/1e3+Sh,FS=()=>ni()/780%1,y_=()=>({v:1,nom:"",look:0,eq:[],caja:[],bolsa:{candil:0,baya:0},din:200,paso:0,vistos:{},tengo:{},venc:{},cof:{},pos:[-4,51.5],rum:Math.PI,cod:o_(),amigo:"",cebo:0,son:1,rap:0,ch:0,regalo:0,mat:{madera:0,piedra:0,hoja:0,cristal:0},tal:{},obra:[],casa:null}),BS=()=>{try{let n=JSON.parse(localStorage.getItem(Kp));return n?.v===1?{...y_(),...n}:null}catch{return null}},xn=()=>{if(v_=0,!!R?.nom){R.pos=[+B.p.x.toFixed(1),+B.p.z.toFixed(1)];try{localStorage.setItem(Kp,JSON.stringify(R))}catch{}}},B={p:new F(-4,0,51.5),rum:Math.PI,v:0,vy:0,aire:0,g:null,sig:null,sp:new F,sv:0,sk:""},Q={dentro:!1,p:new F,q:null,g:null,sig:null,sp:new F,nom:"",rum:0,v:0},ln=Math.PI,yh=.34,b_=7.2,M_=()=>ts().find(n=>n.id===B.act&&n.ps>0)||ts().find(n=>n.ps>0)||R.eq[0],_n=(n,e=1)=>{R.bolsa[n]=(R.bolsa[n]||0)+e},em=n=>{R.vistos[n]=1},Br=n=>{em(n.e),R.tengo[n.e]=1},h_=(n,e)=>{let t=n.indexOf(e);t>=0&&n.splice(t,1)},zn=n=>{n?.parent?.remove(n)},Ha=(n,e)=>{let t=cd(e);return t.position.y=1.95,n.add(t),t},fc=[],ti=new Map,Fr=new Map,zS=()=>{let n={pradera:22,bosque:15,lago:10,playa:12,volcan:14},e=Ru(5);for(let t in n){let i=n[t],s=0;for(;i&&s++<9e3;){let r=(e()-.5)*200,a=(e()-.5)*200,c=vt(r,a);Bs(r,a)!==t||c<.35||c>17||xr(r,a)<1.5||!yr(r,a,1.4)||fc.some(o=>Math.hypot(o.x-r,o.z-a)<8)||["gBosque","gLago","gVolcan"].some(o=>Math.hypot(ke[o][0]-r,ke[o][1]-a)<9)||(fc.push({x:r,z:a,zo:t,i:fc.length}),i--)}}},kS=(n,e,t)=>{let i=Ru(n.i*7919+e*104729),s=br[n.zo],r=i(),a=i(),c=r<(t?.32:.06)&&s.ra?s.ra:s.sp[Math.floor(a*s.sp.length)],o=s.nv[0]+Math.floor(i()*(s.nv[1]-s.nv[0]+1))+(c===s.ra?1:0);return{b:Di(c,o,i,i()<1/45),f:i()*9,br:i()<.45}},Yp=n=>{for(let e of O.E)if(e.k===n)return e;return null};function GS(n){let e=ni(),t=Math.max(R.cebo,Q.dentro&&Q.cebo||0)>e,i=!Be&&!O.pelea&&!O.duelo&&R.eq.some(s=>s.ps>0);for(let s of fc){let r=Math.hypot(s.x-B.p.x,s.z-B.p.z),a=Math.floor((e+s.i*37)/300),c=s.i+":"+a,o=ti.get(s.i),l=o?.en&&(o.en.lu||o.en.rem||o.en.fin);if(o&&!l&&(o.k!==c||r>62||Fr.get(c))){if(o.k!==c&&r<25&&!Fr.get(o.k))continue;S_(o),o=null}if(!o&&(r>55||Fr.get(c)||R.paso<1))continue;if(!o){let A=kS(s,a,t);o={...A,k:c,h:s,g:Ji(A.b.e,A.b.raro),x:s.x,z:s.z,sus:0},St.e.add(o.g),ti.set(s.i,o),o.en=Ws(o.b,o.x,o.z,1,o.g),o.en.k=c,o.en.s=o,o.en.listo=.55+Math.min(.5,o.b.nv*.025),Xs(o.en)}let u=o.en;if(l){o.x=u.x,o.z=u.z;let A=Math.hypot(u.x-s.x,u.z-s.z);u.lu&&!u.rem&&!u.fin&&(u.sin>5||A>30||R.eq.every(S=>S.ps<=0))&&(u.lu=0,u.sin=0,u.b.ps=u.max,u.b.est=null,u.toco=0,o.no=e+14);continue}let f=e*.16+o.f,h=Math.sin(f*1.7)>.35,d=s.x+Math.sin(f)*3.6,m=s.z+Math.cos(f*.83)*3.6,x=1.6,g=Math.hypot(o.x-B.p.x,o.z-B.p.z);if(i&&(o.br||o.caza)&&g<(o.caza?26:7)&&e>(o.no||0)&&Bs(B.p.x,B.p.z)!=="pueblo"){if(!o.sus){o.sus=1,Ie("alerta"),o.ex=Ha(o.g,"!"),o.ex.position.y=o.g.userData.alt+.7+o.g.userData.vuela;let A=o.ex;setTimeout(()=>zn(A),1100)}if(d=B.p.x,m=B.p.z,x=4,g<5){u.x=o.x,u.z=o.z,u.lu=1,o.caza=0,tm(u),Fa(u);continue}}else g>12&&(o.sus=0);vt(d,m)<.2&&(d=s.x,m=s.z);let p=d-o.x,y=m-o.z,E=Math.hypot(p,y),T=E>.25&&!(h&&x<2);if(T){let A=Math.min(E,x*n);o.x+=p/E*A,o.z+=y/E*A;let S=Math.atan2(p,y);o.g.rotation.y+=Math.atan2(Math.sin(S-o.g.rotation.y),Math.cos(S-o.g.rotation.y))*Math.min(1,n*7),u.ru=o.g.rotation.y}u.x=o.x,u.z=o.z,u.y=pn(o.x,o.z,60),o.g.position.set(o.x,u.y,o.z),r<40&&ms(o.g,ft,T?x/3:0),o.g.visible=r<52}}var S_=n=>{ei(n.en),zn(n.g),ti.get(n.h.i)===n&&ti.delete(n.h.i)};function tm(n){if(!n.s)return;let e=0;for(let t of ti.values())e<2&&t.en!==n&&!t.en.lu&&!t.en.rem&&Math.hypot(t.x-n.x,t.z-n.z)<9&&(t.b.e===n.b.e||t.br)&&Math.random()<.5&&(t.en.lu=1,e++)}var Wp=45;function VS(n){if((Wp-=n)>0)return;if(Wp=70+Math.random()*90,Be||O.modo||R.paso<3||!R.eq.some(i=>i.ps>0)||Bs(B.p.x,B.p.z)==="pueblo"){Wp=20;return}let e=Object.keys(hn).filter(i=>hn[i].q.tr&&hn[i].d<30&&w_(i)).sort((i,s)=>hn[i].d-hn[s].d)[0];if(e&&Math.random()<.5){Be=!0,hn[e].reta=1,hn[e].pro=1,Ie("alerta"),Ge(`\xA1${di[e].n} viene a por ti!`);let i=Ha(hn[e].g,"!");i.position.y=2.6,setTimeout(()=>zn(i),1200);return}let t=[...ti.values()].filter(i=>!i.en.lu&&!i.en.rem&&Math.hypot(i.x-B.p.x,i.z-B.p.z)<24);t.length&&(t[Math.random()*t.length|0].caza=1,Ge("Algo se acerca\u2026"))}var xh=[],Va=(n,e)=>xh.push({f:n,a:ft+e/1e3}),HS=()=>{for(let n=xh.length;n--;)xh[n].a<=ft&&xh.splice(n,1)[0].f()},T_={G:()=>R,cam:gn,yoP:()=>B.p,get red(){return He},alerta:n=>tm(n),captura:n=>{n.s&&(Fr.set(n.k,1),He.manda({t:"quita",k:n.k}),ti.get(n.s.h.i)===n.s&&ti.delete(n.s.h.i)),ei(n);let e=zs(n.b);O.tareas.push({q:"captura",b:e}),Qo(R.eq,n.b,jp()),O.pelea?.libre&&O.pelea.fin({g:0,captura:e})},vuelve:()=>{B.sp.set(O.yo.x,0,O.yo.z),nm()},perdido:n=>{n.rem=null,n.s?(n.lu=0,n.s.no=ni()+5):ei(n)},cae:n=>{if(n===O.yo)return Va(()=>WS(),850);if(n===O.ap){O.ap=null,Va(()=>{R&&ei(n)},720);return}if(n.bando!==1||n.am)return;let e=n.pers&&!n.libre;if(em(n.b.e),Qo(R.eq,n.b,jp(),e?1.4:1),n.am2&&He.manda({t:"exp",e:n.b.e,nv:n.b.nv}),n.s){Fr.set(n.k,1),He.manda({t:"quita",k:n.k});let t=n.s;Va(()=>{ti.get(t.h.i)===t&&ti.delete(t.h.i)},750),R.din+=4+n.b.nv*3}else He.manda({t:"quita",k:n.k});O.pelea?.baja(n),Pn()}},jp=()=>new Set([O.yo?.b.id,O.ap?.b.id].filter(Boolean)),nm=()=>{O.ap&&(ei(O.ap),O.ap=null)};function Th(){if(O.ap||O.duelo||!O.modo||!O.yo)return;let n=R.eq.find(t=>t.ps>0&&t.id!==O.yo.b.id);if(!n)return;let e=Ji(n.e,n.raro);St.e.add(e),O.ap=Xs(Ws(n,O.yo.x+1.6,O.yo.z+1,0,e)),O.ap.y=O.yo.y}function Eh(n,e,t){O.yo&&ei(O.yo),zn(B.sig),B.act=n.id,B.sig=Ji(n.e,n.raro),St.e.add(B.sig),B.sk=n.e+n.raro+n.id,O.yo=Xs(Ws(n,e,t,0,B.sig)),O.yo.y=pn(e,t,B.p.y+1),O.ap?.b===n&&nm(),Rr()}function WS(){if(!O.yo||O.yo.b.ps>0)return;let n=ts().find(i=>i.ps>0),{x:e,z:t}=O.yo;if(n){Eh(n,e,t),O.yo.inv=1e9;let i=O.yo;Va(()=>{i.inv=0},900),O.modo&&Th(),Pn();return}if(O.duelo)return He.manda({t:"fin"}),Ah(1);if(O.pelea)return O.pelea.fin({g:1});for(let i of O.E)i.lu&&(i.lu=0,i.s&&(i.s.no=ni()+20));qs(),_c({g:1})}var qS=0;function XS({eq:n,x:e,z:t,listo:i=1,libre:s,aLaVez:r=1,tam:a}){return new Promise(c=>{let o=n.slice(),l=new Set,u={tr:!s,libre:s,x:e,z:t,fin(h){if(O.pelea===u){O.pelea=null;for(let d of l)He.manda({t:"quita",k:d.k}),ei(d);qs(),c(h)}},baja(h){l.delete(h),o.length?Va(()=>O.pelea===u&&f(),900):l.size||Va(()=>u.fin({g:0}),900)}},f=()=>{let h=o.shift();if(!h)return;let d=Ji(h.e,h.raro),m=Math.atan2(B.p.x-e,B.p.z-t)+(l.size?.9:0),x=Ws(h,e+Math.sin(m)*2.6,t+Math.cos(m)*2.6,1,d);x.pers=1,x.libre=s,x.listo=i,x.k=`T${R.cod}${qS++}`,s&&(x.max*=a||1,x.b.ps=x.max,x.jefe=1),x.g.position.set(x.x,x.y,x.z),St.e.add(d),Xs(x),l.add(x),em(h.e),mn(x.x,x.y+.6,x.z,["#ffe27a","#ffffff"],16,2.4,2),Fa(x),(O.obj?.fin||!O.obj)&&(O.obj=x),Th()};O.pelea=u;for(let h=0;h<r;h++)f()})}var im=async n=>(Be=!1,qt.x=qt.y=0,XS(n)),qp=!1;async function $S(){if(!(qp||Be||O.modo||!O.tareas.length)){for(qp=Be=!0;O.tareas.length;){let n=O.tareas.shift(),e=n.b;if(n.q==="captura"&&await YS(e),n.q==="evo"&&Ye[e.e].evo&&e.nv>=Ye[e.e].evo[1]&&(await Fu(e,Ye[e.e].evo[0]),Br(e),B.sk=""),n.q==="aprende"&&!e.m.some(t=>t.m===n.k)){let t=Ke[n.k],i=await at(`${Bt(e)} quiere aprender ${t.n}`,[...e.m.map(s=>({t:Ke[s.m].n,s:`${Ke[s.m].t} \xB7 potencia ${Ke[s.m].p||"\u2014"} \xB7 ${Ke[s.m].d}`})),{t:`No aprender ${t.n}`}],{txt:`${t.t}, potencia ${t.p||"\u2014"}. ${t.d} \xBFQu\xE9 olvida a cambio?`});i>=0&&i<e.m.length&&(e.m[i]={m:n.k,u:t.u},Ge(`${Bt(e)} ha aprendido ${t.n}.`))}}qp=!1,await _c(null)}}async function YS(n){let e=!R.tengo[n.e];Br(n),R.eq.length<6?R.eq.push(n):(R.caja.push(n),Ge(`${Bt(n)} espera en la caja: tu equipo est\xE1 lleno.`)),e&&await at(`Nuevo en el brumario: ${Ye[n.e].n}`,[{html:`<div style="text-align:center"><img style="width:180px;height:180px" src="${Er(n.e,n.raro)}" alt=""><p>${Tr(Ye[n.e].t)}</p><p style="margin:8px 0">${Ye[n.e].d}</p></div>`},{t:"\xA1Bien!",pr:1}])}var E_=0;async function _c(n){n?.g===1&&(Be=!0,E_++),R.eq.forEach(Br),n?.g===1&&(await Wo(()=>{R.eq.forEach(zs);let e=Math.floor(R.din*.1);R.din-=e,R.casa?bh(R.casa[0],R.casa[1],void 0,R.casa[2]):bh(-12,43.5)}),await zt(R.casa?"":"Alba",R.casa?"Despiertas en tu cama. Tu equipo ya est\xE1 como nuevo.":"Te han tra\xEDdo hasta aqu\xED. Tu equipo ya est\xE1 como nuevo.","Prueba a entrenar un poco m\xE1s, o cambia de brumo cuando el tipo no te convenga.")),R.paso===2&&R.eq.length+R.caja.length>=2&&(xc(),await zt("","\xA1Tu primer brumo salvaje! Cuantos m\xE1s tipos distintos tengas, mejor.")),jS(),Pn(),xn(),Be=!1}var jS=()=>{R.paso===3&&R.eq.length+R.caja.length>=3&&Object.keys(R.venc).filter(n=>di[n]?.tr).length>=2&&(xc(),Ie("nivel"))},xc=()=>{R.paso++,Pn(),we("#mis").animate?.([{transform:"scale(1.12)"},{transform:"none"}],500),Ie("cosa")},bh=(n,e,t,i)=>{B.p.set(n,pn(n,e,i??60),e),B.sp.set(n+1,0,e+1),t!=null&&(B.rum=t)},hn={};function ZS(){for(let n in di){let e=di[n],t=gs(e.look),i=Ha(t,e.n),s=e.en||e.ruta[0];i.visible=!1,t.position.set(s[0],0,s[1]),St.e.add(t),hn[n]={k:n,q:e,g:t,s:i,v:0,no:0}}}var JS=n=>{let e=di[n];if(n==="candela"&&R.paso>=8)return[22,69];if(n==="vera")return R.paso<2?e.en:R.paso===6?[8,-17]:R.paso>6?[2,51.5]:[-28,-7];if(e.en)return e.en;let t=e.ruta,i=ni()*.55+n.length*31,s=t.map((a,c)=>Math.hypot(a[0]-t[(c+1)%t.length][0],a[1]-t[(c+1)%t.length][1])+4),r=i%s.reduce((a,c)=>a+c);for(let a=0;a<t.length;a++){if(r<s[a]){let c=Math.min(1,r/(s[a]-4)),o=t[a],l=t[(a+1)%t.length];return[o[0]+(l[0]-o[0])*c,o[1]+(l[1]-o[1])*c]}r-=s[a]}},A_=n=>{let e=R.venc[n]?.n||0;return Math.min(40,e*3)},w_=n=>{let e=R.venc[n];return!e||Date.now()-e.t>6e5};function KS(n){for(let e in hn){let t=hn[e],i=t.g.position,s=Math.hypot(i.x-B.p.x,i.z-B.p.z),r=t.reta,[a,c]=r?[B.p.x,B.p.z]:JS(e),o=a-i.x,l=c-i.z,u=Math.hypot(o,l);t.d=s,t.g.visible=s<60,u>30&&(i.x=a,i.z=c);let f=r?1.7:.1,h=Be&&!r&&s<6,d=0;u>f&&!h&&(d=Math.min(u/n,r?4.5:u>2.5?3:1.1),i.x+=o/u*d*n,i.z+=l/u*d*n,vr(i,.3));let m=d?Math.atan2(o,l):s<4.5?Math.atan2(B.p.x-i.x,B.p.z-i.z):t.g.rotation.y;if(t.g.rotation.y+=Math.atan2(Math.sin(m-t.g.rotation.y),Math.cos(m-t.g.rotation.y))*Math.min(1,n*8),i.y=vt(i.x,i.z),s<45&&gr(t.g,ft,d/5),t.s.visible=s<9,r&&u<=f+.15&&!t.va&&(t.va=1,sm(e)),!Be&&!O.modo&&t.q.tr&&!R.venc[e]&&R.paso>=3&&s<5.2&&ni()>t.no&&R.eq.some(x=>x.ps>0)){Be=!0,t.reta=1,Ie("alerta");let x=Ha(t.g,"!");x.position.y=2.6,setTimeout(()=>zn(x),900)}}}async function sm(n){let e=hn[n],t=e.q,i=R.venc[n];Be=!0,await zt(t.n,e.pro?"\xA1Te pill\xE9! \xA1Defi\xE9ndete!":i?"\xBFLa revancha? He estado entrenando desde la \xFAltima vez.":t.a);let s=t.eq.map(([a,c])=>{c+=A_(n);let o=a;for(;Ye[o].evo&&c>=Ye[o].evo[1];)o=Ye[o].evo[0];return Di(o,c)}),r=await im({eq:s,x:e.g.position.x,z:e.g.position.z,listo:t.gu?1.25:.9,aLaVez:t.gu?2:1});if(e.reta=e.va=e.pro=0,r.g===2){Ge(`Te alejas del combate con ${t.n}.`),Pn(),Be=!1;return}if(e.no=ni()+25,r.g===0){let a=s.reduce((c,o)=>c+o.nv,0)*(t.gu?14:7);if(R.din+=a,R.venc[n]={n:(i?.n||0)+1,t:Date.now()},await zt(t.n,t.b),Ge(`Ganas ${a} monedas.`),!i&&t.gu){Ie("captura");let c={olmo:"trebol",marina:"perla",ceniza:"colmillo"}[n];_n(c),_n("candilon",3),R.ch++,await zt("",`Consigues una chispa del faro (${R.ch} de 3), 3 grandes candiles y un objeto: ${yt[c].n}.`),xc()}}await _c(r)}async function QS(){let n=R.paso===1,e=l_[R.ini]||"narvito",t=n?[Di(e,3,Math.random,!1)]:[Di("zumbix",12),Di("plumeta",12),Di(e,13,Math.random,!1)];n||(t[1]=Di("vendavala",12)),Be=!0,await zt("Vera",...n?[`\xBFAs\xED que Candela tambi\xE9n te ha dado un brumo, ${R.nom}? Pues yo eleg\xED primero.`,"Vamos a ver qui\xE9n encuentra antes las tres chispas. Pero antes, \xA1un combate!"]:["\xA1Dos chispas! Yo llevo una y media. La media es que casi gano a Marina.","\xA1No vas a subir al monte sin pasar por m\xED!"]);let i=await im({eq:t,x:hn.vera.g.position.x,z:hn.vera.g.position.z,listo:n?.5:1.1});i.g===0&&(R.eq.forEach(zs),n?(_n("candil",10),_n("baya",4),await zt("Vera","Vale, vale. Suerte de principiante.","Toma, me sobran candiles. Debilita primero al brumo y luego l\xE1nzale uno."),Ge("Recibes 10 candiles y 4 bayas dulces.")):(_n("tonico"),R.din+=300,await zt("Vera","\xA1Otra vez! Est\xE1 bien. T\xFA ve a por Ceniza. Yo vigilo que nadie te siga.","Ll\xE9vate este t\xF3nico. Y que conste que no te estoy ayudando."),Ge("Recibes un t\xF3nico y 300 monedas.")),xc()),await _c(i)}async function e2(n){let e=hn[n],t=e.q;Be=!0;try{if(n==="candela")return await t2();if(n==="vera")return R.paso===0?await zt("Vera","Candela te est\xE1 buscando. Est\xE1 junto a la fuente."):R.paso===1||R.paso===6?await QS():await zt("Vera",R.paso>9?"\xBFHas visto a Faroli\xF3n? \xA1Cu\xE9ntamelo todo! Despacio. Con dibujos.":"No me sigas. Bueno, s\xEDgueme, pero de lejos.");if(n==="alba"){if(!R.eq.length)return await zt("Alba","Curo a los brumos cansados. Vuelve cuando tengas uno.");R.eq.forEach(zs),Ie("cura"),await zt("Alba","\xA1Listo! Todo tu equipo est\xE1 como nuevo.");return}if(n==="tobias")return await n2();if(n==="lila"&&!R.regalo&&Object.keys(R.tengo).length>=8)return R.regalo=1,_n("perla"),Ie("cosa"),await zt("Lila","\xA1Ocho brumos distintos! Mi cuaderno est\xE1 precioso.","Toma, una perla de luna. A Medulina le encantan.");if(t.tr||t.gu){if(t.gu&&!R.venc[n]){let i={olmo:4,marina:5,ceniza:7}[n];if(R.paso<i)return await zt(t.n,"Todav\xEDa no es tu momento. Vuelve cuando la isla te traiga hasta aqu\xED.")}return R.eq.some(i=>i.ps>0)?w_(n)?t.tr&&R.paso<2?await zt(t.n,"Cuando tengas algo m\xE1s de equipo, hablamos."):await at(t.n,[{t:"\xA1Luchamos!",pr:1},{t:"Ahora no"}],{txt:`${t.eq.length} brumos, nivel ${Math.max(...t.eq.map(i=>i[1]))+A_(n)}`})===0?await sm(n):void 0:await zt(t.n,t.b,"Dame unos minutos para entrenar y te pido la revancha."):await zt(t.n,"Tu equipo no se tiene en pie. Pasa antes por la casa de curas.")}await zt(t.n,t.habla[Math.floor(Math.random()*t.habla.length)])}finally{Be=!1,Pn(),xn()}}async function t2(){let n=(...e)=>zt("Candela",...e);if(R.paso===0){await n(`\xA1${R.nom}! Menos mal. El faro se apag\xF3 anoche y la bruma ha cubierto la isla.`,"De la bruma salen criaturas. Las llamamos brumos. No son malas, pero sin la luz del faro se pierden.","La llama se parti\xF3 en tres chispas: una en el bosque, otra en el lago y otra en el monte. Necesito que las encuentres.","No ir\xE1s sin compa\xF1\xEDa. Elige a uno de estos tres.");let e;for(;;){let s=await at("Elige tu primer brumo",hd.map(r=>({img:Pa(r),t:Ye[r].n,s:Tr(Ye[r].t)})),{cls:"tres",fijo:!0});if(e=hd[s],await at(Ye[e].n,[{t:`Me quedo con ${Ye[e].n}`,pr:1},{t:"Quiero ver a los otros"}],{txt:Ye[e].d,fijo:!0})===0)break}let t=Di(e,5,Math.random,!1);t.iv=t.iv.map(s=>Math.max(s,12)),t.ps=It(t).ps,R.ini=e,R.eq.push(t),Br(t),Ie("captura");let i=await Ho(`\xBFLe pones un mote a ${Ye[e].n}?`,"","Puedes dejarlo en blanco.");i&&(t.mote=i),xc(),await n(`${Bt(t)} y t\xFA vais a hacer buen equipo.`,"Vera ya ha salido hacia el norte. Alc\xE1nzala, y ten cuidado: siempre quiere pelea.");return}if(R.paso===8){await n("\xA1Las tres chispas! Ap\xE1rtate un poco, que esto calienta."),await Wo(()=>{R.paso=9,St.faro(!0)}),Ie("captura"),await n("\xA1El faro vuelve a alumbrar la isla!","\xBFHas visto eso? Algo ha contestado desde la cima del Monte Rescoldo.","Mi abuela contaba que Faroli\xF3n encendi\xF3 el primer farol. Toma, por si es verdad."),_n("candilon",5),_n("bayon",3),Ge("Recibes 5 grandes candiles y 3 bayas doradas."),Pn();return}await n(R.paso>9?"Has devuelto la luz a la isla. Pero la bruma viene de m\xE1s lejos\u2026 Eso ser\xE1 otra historia.":["","Vera est\xE1 en la salida norte.","En la pradera hay brumos tranquilos para empezar.","Un equipo de tres aguanta mucho mejor. Y los entrenadores de la pradera te har\xE1n fuerte.","Olmo guarda la chispa verde. El fuego y el viento le dan miedo.","Marina guarda la chispa azul. Al agua le sientan mal las plantas y la electricidad.","Vera anda cerca del monte. Ten\xEDa cara de tramar algo.","Ceniza guarda la chispa roja. Lleva agua. Mucha agua.","","Sube a la cima del monte. Con el equipo curado, por favor."][R.paso])}async function n2(){let n=await at("Tienda de Tob\xEDas",[{t:"Comprar objetos",pr:1},{t:"Vender materiales"},{t:"Comprar materiales"}],{txt:`Tienes ${R.din} monedas.`});if(!(n<0)){if(n>0)for(;;){let e=Object.keys(Ui),t=await at(n===1?"Vender de 10 en 10":"Comprar de 10 en 10",e.map(s=>({t:Ui[s][0],s:`Tienes ${R.mat[s]||0}`,d:`${Ui[s][n]*10} m.`,no:n===1?(R.mat[s]||0)<10:R.din<Ui[s][2]*10})),{txt:`Tienes ${R.din} monedas.`});if(t<0)return;let i=e[t];n===1?(R.mat[i]-=10,R.din+=Ui[i][1]*10):(R.din-=Ui[i][2]*10,om(i,10)),Ie("cosa"),xn()}for(;;){let e=["candil","candilon","baya","bayon","cebo","tonico","colmillo","escama","pluma","trebol"],t=await at("Tienda de Tob\xEDas",e.map(c=>({t:yt[c].n,s:`${yt[c].d} Tienes ${R.bolsa[c]||0}.`,d:`${yt[c].c} m.`,no:R.din<yt[c].c})),{txt:`Tienes ${R.din} monedas.`});if(t<0)return;let i=e[t],s=yt[i].c,r=[1,5,10].filter(c=>c*s<=R.din),a=r.length>1?await at(yt[i].n,r.map(c=>({t:`Comprar ${c}`,d:`${c*s} m.`}))):0;a<0||(R.din-=r[a]*s,_n(i,r[a]),Ie("cosa"),Ge(`Compras ${r[a]} \xD7 ${yt[i].n}.`),xn())}}}var pi=null;function Mh(n){let e=R.paso===9&&!O.pelea?.libre;if(e&&!pi&&(pi=Ji("farolion"),St.e.add(pi)),!e&&pi&&(zn(pi),pi=null),!pi)return;let[t,i]=ke.cima;pi.position.set(t,vt(t,i),i),ms(pi,ft),pi.rotation.y=Math.atan2(B.p.x-t,B.p.z-i),!Be&&!O.modo&&Math.hypot(B.p.x-t,B.p.z-i)<3.4&&ni()>(Mh.no||0)&&R.eq.some(s=>s.ps>0)&&C_()}async function C_(){Be=!0,await zt("","Una criatura dorada te mira. El farol de su cola late al mismo ritmo que el faro.","Faroli\xF3n quiere saber si mereces la luz."),zn(pi),pi=null,Mh.no=ni()+1e6;let n=await im({eq:[Di("farolion",20,Math.random,!1)],x:ke.cima[0],z:ke.cima[1],listo:1.2,libre:1,tam:2});Mh.no=ni()+15,n.g===0&&(Be=!0,n.captura||(await zt("","Faroli\xF3n inclina la cabeza, deja una luz en tus manos y se marcha."),_n("perla"),_n("trebol")),R.paso=10,Ie("captura"),await at("Fin del cap\xEDtulo 1",[{t:"Seguir explorando",pr:1}],{txt:"Has encendido el faro. Quedan brumos por encontrar, evoluciones por ver y revanchas por ganar."})),await _c(n)}var rm=[];function i2(){let n=Pt([["b","#a8683a",0,.2,0,.62,.4,.42],["b","#8a5230",0,.45,0,.66,.16,.46],["b","#ffc83d",0,.36,.22,.14,.18,.06]]);u_.forEach(([e,t],i)=>{let s=new nt(n,Qn),r=0;for(;(vt(e,t)<.3||!yr(e,t,.6))&&r++<80;)e+=(r%3-1)*.9-e*.01,t+=(r*7%3-1)*.9-t*.01;s.position.set(e,vt(e,t),t),s.rotation.y=i,s.castShadow=!0,St.e.add(s),rm.push(s)})}var am=()=>rm.forEach((n,e)=>{let t=R.cof[e];n.visible=!t||Date.now()-t>9e5});async function s2(n){R.cof[n]=Date.now(),am(),Ie("cosa");let e=Math.random(),[t,i]=e<.34?["candil",3]:e<.56?["baya",2]:e<.68?["bayon",1]:e<.79?["candilon",1]:e<.87?["cebo",1]:e<.92?["tonico",1]:e<.95?["perla",1]:[["colmillo","escama","pluma"][n%3],1];_n(t,i),Ge(`Encuentras ${i>1?i+" \xD7 ":""}${yt[t].n}.`),xn()}var He,bt=(n,e,t)=>Number.isFinite(+n)?Math.max(e,Math.min(t,+n)):0,Ur=(n,e)=>String(n??"").slice(0,e),r2=()=>He.manda({t:"hola",nom:R.nom,look:R.look,cod:R.cod,r:Date.now()/1e3});function a2(){Q.dentro&&Ge(`${Q.nom} ha salido de la isla.`),Q.dentro=!1,Sh=0,zn(Q.g),zn(Q.sig),Q.g=Q.sig=null,Q.sk="",Q.e&&ei(Q.e,!1),Q.e=null;for(let n of[...O.E])n.rem&&T_.perdido(n);O.duelo&&(Ge("Se ha cortado la conexi\xF3n. El duelo no cuenta."),Ah(-1)),Pn()}async function o2(n){if(n.t==="conectado")return r2();if(n.t==="adios")return a2();if(n.t==="hola"){Q.nom=Ur(n.nom,12)||"Alguien",Q.cod=Ur(n.cod,6),Q.look=Nr(n.look),Ur(n.cod,6)<R.cod&&Math.abs(bt(n.r,0,1e11)-Date.now()/1e3)<86400&&(Sh=bt(n.r,0,1e11)-Date.now()/1e3),zn(Q.g),Q.g=gs(Q.look),Ha(Q.g,Q.nom),St.e.add(Q.g),Q.dentro=!0,Q.q=null,R.amigo=He.destino||R.amigo,Ie("captura"),Ge(`${Q.nom} est\xE1 en la isla.`),Pn(),M2();return}if(Q.dentro){if(n.t==="p"){Q.q=[bt(n.x,-150,150),bt(n.y,-5,60),bt(n.z,-150,150),bt(n.r,-99,99),bt(n.v,0,1),!!n.a],Q.oc=!!n.o,Q.cebo=bt(n.c,0,1e11),Q.g.userData.ya||(Q.g.userData.ya=1,Q.p.set(Q.q[0],Q.q[1],Q.q[2]));let e=Object.hasOwn(Ye,n.e)?n.e+(n.s?"*":""):"";if(Q.modo=!!n.q,e!==Q.sk&&(zn(Q.sig),Q.sig=e?Ji(n.e,!!n.s):null,Q.sig&&St.e.add(Q.sig),Q.sk=e,Q.sp.copy(Q.p),Q.e&&ei(Q.e,!1),Q.e=null,e&&(Q.e=Xs(Ws({e:n.e,nv:1,iv:[0,0,0,0],ps:1,m:[],id:"o"},Q.p.x,Q.p.z,O.duelo?1:2,Q.sig)),Q.e.am=1,Q.e.pers=O.duelo?1:0)),Q.e){let t=Q.e;t.b.nv=Math.floor(bt(n.nv,1,99)),t.max=bt(n.mx,1,9999),t.b.ps=Math.min(t.max,bt(n.ps,0,9999)),t.px=bt(n.cx,-150,150),t.pz=bt(n.cz,-150,150),t.pr=bt(n.cr,-99,99),t.b.ps>0&&(t.fin=0)}return}if(n.t==="quita"){let e=Ur(n.k,30);Fr.set(e,1);let t=Yp(e);t&&!t.am&&t!==O.yo&&(t.s?S_(t.s):ei(t));return}if(n.t==="ropa"){Q.look=Nr(n.look);let e=gs(Q.look);e.position.copy(Q.g.position),e.rotation.copy(Q.g.rotation),zn(Q.g),Q.g=e,Ha(e,Q.nom),St.e.add(e);return}if(n.t==="exp"){Object.hasOwn(Ye,n.e)&&Qo(R.eq,{e:n.e,nv:Math.floor(bt(n.nv,1,60))},jp());return}if(n.t==="a"){Bd({m:n.m,x:bt(n.x,-150,150),z:bt(n.z,-150,150),tx:bt(n.tx,-150,150),tz:bt(n.tz,-150,150),tu:!!n.tu,v:bt(n.v,0,400),i:n.i?1:0},n.mio?Q.e:Yp(Ur(n.k,30)));return}if(n.t==="g"){zd(Ur(n.k,30),bt(n.v,0,400),n.m);return}if(n.t==="fin"){O.duelo&&Ah(0);return}if(n.t==="e"){for(let e of(Array.isArray(n.l)?n.l:[]).slice(0,12))c2(e);return}if(n.t==="tala"){let e=Li[n.i];e&&(R.tal[e.i]=Date.now(),zo(e,!1));return}if(n.t==="obra"){Vu((Array.isArray(n.l)?n.l:[]).slice(0,400))&&($o(St.e),V_());return}if(n.t==="saluda"){Q.sal=ft+2,Ge(`${Q.nom} te saluda.`),Ie("toque");return}if(n.t==="reto"){if(Be||O.modo||!R.eq.length)return He.manda({t:"x-reto",no:1});if(Be=!0,Ie("alerta"),((Array.isArray(n.eq)?n.eq:[]).slice(0,6).map(Ca).filter(Boolean).length?await at(`${Q.nom} te reta`,[{t:"\xA1Acepto el duelo!",pr:1},{t:"Ahora no"}],{txt:n.ig?"Duelo igualado: todos luchan con nivel 20.":"Cada uno con sus niveles de verdad."}):1)!==0||!Q.dentro){He.manda({t:"x-reto",no:1}),Be=!1;return}let i=P_(n.ig);He.limpia(),He.manda({t:"x-reto",eq:i}),I_(i.map(R_));return}if(n.t==="trato"){let e=Ca(n.b);if(Be||!e||!R.eq.length)return He.manda({t:"x-trato",no:1});Be=!0,Ie("alerta");let t=await at(`${Q.nom} te ofrece ${Bt(e)}`,[...R.eq.map(i=>ks(i)),{t:"No quiero cambiar"}],{txt:`Nivel ${e.nv}, tipo ${Ye[e.e].t}${e.raro?", de color raro":""}. \xBFQu\xE9 le das a cambio?`});if(t<0||t>=R.eq.length||!Q.dentro){He.manda({t:"x-trato",no:1}),Be=!1;return}He.manda({t:"x-trato",b:R.eq[t]});try{(await He.espera("x-trato2")).si?await L_(t,e):Ge(`${Q.nom} ha dicho que no.`)}catch{Ge("Se ha cortado la conexi\xF3n. Nadie ha cambiado nada.")}Be=!1}}}var R_=n=>Ca(n),P_=n=>R.eq.map(e=>({e:e.e,nv:n?20:e.nv,iv:e.iv,raro:e.raro,mote:e.mote,ob:e.ob,m:e.m}));async function I_(n){O.duelo={eq:n},Q.e&&(Q.e.bando=1,Q.e.pers=1),qs(),Be=!1,Eh(n[0],B.p.x+Math.sin(B.rum),B.p.z+Math.cos(B.rum)),O.modo=0,Q.e&&(Q.e.b.ps<=0&&(Q.e.b.ps=1),Fa(Q.e)),Rr(),Ge(`\xA1Duelo contra ${Q.nom}!`)}function Ah(n){O.duelo&&(O.duelo=null,Q.e&&(Q.e.bando=2,Q.e.pers=0),qs(),B.sk="",B.act=null,n>=0&&(R.din+=n?20:50,(R.due||=[0,0])[n]++,Ie(n?"cae":"captura"),Ge(n?`${Q.nom} gana el duelo.`:`\xA1Has ganado a ${Q.nom}!`),Ge(`Duelos: ${R.due[0]} ganados, ${R.due[1]} perdidos.`)),Pn(),xn())}function c2(n){if(!n||!Object.hasOwn(Ye,n.e))return;let e=Ur(n.k,30);if(Fr.get(e))return;let t=Yp(e);if(!(t&&!t.rem&&(t.lu||t.pers)&&R.cod<(Q.cod||"~"))){if(!t){let i=Ji(n.e,!!n.ra);St.e.add(i),t=Xs(Ws({e:n.e,nv:Math.floor(bt(n.nv,1,99)),iv:[0,0,0,0],ps:1,m:[],id:e,raro:!!n.ra},bt(n.x,-150,150),bt(n.z,-150,150),1,i)),t.k=e,t.pers=n.p?1:0}t.max=bt(n.mx,1,9999),t.b.ps=bt(n.ps,0,9999),t.rem={x:bt(n.x,-150,150),z:bt(n.z,-150,150),r:bt(n.r,-99,99),t:Od()+1}}}var l2=()=>{if(!He?.dentro)return;let n=[];for(let e of O.E)e.bando===1&&!e.rem&&!e.am&&!e.fin&&(e.lu||e.pers)&&n.push({k:e.k,e:e.b.e,nv:e.b.nv,ra:e.b.raro?1:0,x:+e.x.toFixed(2),z:+e.z.toFixed(2),r:+e.ru.toFixed(2),ps:e.b.ps,mx:e.max,p:e.pers&&!e.libre?1:0});n.length&&He.manda({t:"e",l:n})};async function L_(n,e){let t=R.eq[n];R.eq[n]=e,Br(e),Ie("captura"),Ge(`${Bt(t)} se va con ${Q.nom} y llega ${Bt(e)}.`),xn(),Pn(),await at(`\xA1Bienvenido, ${Bt(e)}!`,[{html:`<div style="text-align:center"><img style="width:180px;height:180px" src="${Er(e.e,e.raro)}" alt=""></div>`},{t:"Seguir",pr:1}])}async function u2(){Be=!0;let n=Q.nom,e=await at(n,[{t:"Duelo",s:"Cada uno con sus niveles",pr:1,no:!R.eq.length},{t:"Duelo igualado",s:"Todos a nivel 20",no:!R.eq.length},{t:"Intercambiar un brumo",no:!R.eq.length},{t:"Saludar"}]);try{if(e===3&&(He.manda({t:"saluda"}),B.sal=ft+2),e===0||e===1){let t=P_(e===1);He.limpia(),He.manda({t:"reto",ig:e,eq:t}),Ge(`Esperando a que ${n} acepte\u2026`);let i=await He.espera("x-reto"),s=(Array.isArray(i.eq)?i.eq:[]).slice(0,6).map(Ca).filter(Boolean);if(i.no||!s.length)Ge(`${n} no puede luchar ahora.`);else return I_(t.map(R_))}if(e===2){let t=await at("\xBFQu\xE9 brumo ofreces?",R.eq.map(i=>ks(i)));if(t>=0){He.limpia(),He.manda({t:"trato",b:R.eq[t]}),Ge(`Esperando a ${n}\u2026`);let i=await He.espera("x-trato"),s=i.no?null:Ca(i.b);if(!s)Ge(`${n} no quiere cambiar ahora.`);else{let r=await at(`\xBF${Bt(R.eq[t])} por ${Bt(s)}?`,[{...ks(s)},{t:"Acepto el cambio",pr:1},{t:"No"}],{fijo:!0});He.manda({t:"x-trato2",si:r===1}),r===1&&await L_(t,s)}}}}catch{Ge("Se ha cortado la conexi\xF3n.")}Be=!1}async function Or(){if(!window.RTCPeerConnection||window.SIN_RED)return at("Jugar a dos",[{t:"Entendido",pr:1}],{txt:"Aqu\xED no se pueden conectar dos m\xF3viles. Funciona en la versi\xF3n que se abre desde su propia p\xE1gina web."});for(;;){let n={solo:"Los dos m\xF3viles, con Internet y en la misma wifi. Uno abre su isla y el otro escribe el c\xF3digo.",abriendo:"Abriendo tu isla\u2026",espera:"Tu isla est\xE1 abierta. Dale tu c\xF3digo al otro jugador.",buscando:"Buscando el otro m\xF3vil\u2026",juntos:`Est\xE1s jugando con ${Q.nom}.`,fallo:""}[He.estado]+(He.error?" "+He.error:""),e=!["solo","fallo"].includes(He.estado),t=[{html:`<div style="text-align:center;font-weight:800;font-size:40px;letter-spacing:.12em;line-height:1.2">${R.cod}<small style="letter-spacing:0">Tu c\xF3digo (siempre es el mismo)</small></div>`}];e?t.push({t:He.estado==="juntos"?"Dejar de jugar juntos":"Cancelar",k:"x"}):(t.push({t:"Abrir mi isla",s:"El otro escribe tu c\xF3digo",pr:1,k:"a"}),R.amigo&&t.push({t:`Volver a la isla ${Ki(R.amigo)}`,k:"v"}),t.push({t:"Entrar con un c\xF3digo",k:"e"})),Or.ab=1,Or.cam=0;let i=await at("Jugar a dos",t,{txt:n}),s=t[i]?.k;if(Or.ab=0,Or.cam){if(He.estado==="juntos")return;continue}if(i<0)return;if(s==="x")return He.cierra();if(s==="a"){He.abre();continue}if(s==="v"){He.une(He.destino=R.amigo);continue}if(s==="e"){let r=(await Ho("C\xF3digo del otro m\xF3vil","","Seis letras o n\xFAmeros.",6,1)||"").toUpperCase().replace(/[^A-Z0-9]/g,"");if(r.length!==6||r===R.cod)return Ge(r===R.cod?"Ese es tu propio c\xF3digo.":"El c\xF3digo tiene seis letras o n\xFAmeros.");He.une(He.destino=r);continue}}}async function h2(){for(Be=!0;;){let n=await at("Men\xFA",[{t:"Equipo",s:`${R.eq.length} de 6`,no:!R.eq.length},{t:"Mochila",s:`${R.din} monedas \xB7 ${R.mat.madera||0} de madera \xB7 ${R.mat.piedra||0} de piedra`},{t:"Brumario",s:`${Object.keys(R.tengo).length} de ${ko.length} capturados`},{t:"Jugar a dos",s:He.estado==="juntos"?`Con ${Ki(Q.nom)}`:"Dos m\xF3viles en la misma isla",pr:1},{t:"C\xF3mo se juega"},{t:"Ajustes"},{t:"Cambiar mi aspecto"}]);if(n<0)break;if(n===0&&await D_(),n===1&&await m2(),n===2&&await g2(),n===3){await Or();break}if(n===4&&await zt("","Mueve la palanca de la izquierda para andar y correr. Arrastra el dedo por el resto de la pantalla para girar la c\xE1mara.","Al luchar mueves a tu brumo. El suelo brilla donde va a caer un ataque: sal de ah\xED o pulsa Esquivar.","Cubrir frena casi todo el da\xF1o. Si lo pulsas justo antes del golpe, paras el ataque y dejas aturdido al rival.","Tu segundo brumo sale a ayudarte solo. Toca el nombre de un enemigo para cambiar de objetivo.","Para capturar, baja la vida del brumo y pulsa Candil.","Tala \xE1rboles, pica rocas y toca el martillo para construir. En una cama se cura todo el equipo.","Tipos: el agua gana al fuego y a la roca, el fuego a las plantas, las plantas al agua y a la roca, la chispa al agua y al viento, la roca al fuego, al viento y a la chispa, y el viento a las plantas.","Algunos brumos evolucionan por nivel, otros con un objeto y otros nunca."),n===5&&await f2(),n===6){let e=await Hp(R.look,!0);e&&(R.look=e,zn(B.g),B.g=gs(e),St.e.add(B.g),He.dentro&&He.manda({t:"ropa",look:e}))}}Be=!1,Pn(),xn()}async function f2(){for(;;){let n=await at("Ajustes",[{t:"Sonido",d:R.son?"S\xED":"No"},{t:"Borrar la partida",s:"Empezar de cero"}]);if(n<0)return;n===0&&(R.son^=1,pd(!R.son)),n===1&&await at("\xBFBorrar toda la partida?",[{t:"No, seguir",pr:1},{t:"S\xED, borrarla"}],{txt:"Perder\xE1s tu equipo y tu historia. No se puede recuperar."})===1&&(localStorage.removeItem(Kp),R=null,location.reload(),await new Promise(()=>{}))}}async function D_(){for(;;){let n=R.eq.length,e=await at("Equipo",[...R.eq.map((s,r)=>ks(s)),{t:"Caja",s:`${R.caja.length} brumos guardados`,no:!R.caja.length}]);if(e<0)return;if(e<n){await d2(R.eq[e]);continue}let t=await at("Caja",R.caja.map(s=>ks(s)),{txt:R.eq.length<6?"Toca uno para llevarlo contigo.":"Tu equipo est\xE1 lleno. Al sacar uno, elegir\xE1s a cu\xE1l guardas."});if(t<0)continue;let i=R.caja[t];if(R.eq.length>=6){let s=await at("\xBFA qui\xE9n guardas?",R.eq.map(r=>ks(r)));if(s<0)continue;R.caja[t]=zs(R.eq[s]),R.eq[s]=i}else R.caja.splice(t,1),R.eq.push(i)}}async function d2(n){for(;;){let e=It(n),t=Ye[n.e],i=n.nv<60?Mr(n.nv+1)-n.exp:0,s=await at(Bt(n),[{html:`<div style="display:flex;gap:14px;align-items:center"><img style="width:130px;height:130px" src="${Er(n.e,n.raro)}" alt=""><div style="font-size:15px">${Tr(t.t)} Nivel ${n.nv}<br>Vida ${n.ps}/${e.ps} \xB7 Ataque ${e.atq}<br>Defensa ${e.def} \xB7 Velocidad ${e.vel}<br>${i?`Faltan ${i} de experiencia<br>`:""}Amuleto: ${n.ob?yt[n.ob].n:"ninguno"}</div></div>`},{html:n.m.map(r=>`<div class="op" style="display:block;border-radius:14px;margin-bottom:6px"><b>${Ke[r.m].n}</b> ${Tr(Ke[r.m].t)}<small style="display:block">${Ke[r.m].p?"Potencia "+Ke[r.m].p+" \xB7 ":""}${r.u}/${Ke[r.m].u} usos \xB7 ${Ke[r.m].d}</small></div>`).join("")},{t:"Poner el primero",s:"Sale primero y te acompa\xF1a",no:R.eq[0]===n,pr:1},{t:"Usar un objeto"},{t:"Cambiar el mote"},{t:"Guardar en la caja",no:R.eq.length<2}],{txt:`${t.n}. ${t.d}`});if(s<0)return;if(s===2){h_(R.eq,n),R.eq.unshift(n);return}if(s===3&&await p2(n),s===4){let r=await Ho("Mote",n.mote||"","D\xE9jalo en blanco para usar su nombre.");r!=null&&(r?n.mote=r:delete n.mote)}if(s===5){h_(R.eq,n),R.caja.push(zs(n));return}}}var N_=(n,e)=>{let t=yt[n];return t.v?e.ps>0&&(e.ps<It(e).ps||t.e&&e.est):t.evo?Ye[e.e].evoCon?.[0]===n:t.nivel?e.nv<60:!!t.am};async function p2(n){let e=Object.keys(yt).filter(i=>R.bolsa[i]>0&&!yt[i].f&&!yt[i].cebo);if(!e.length)return Ge("No llevas objetos para darle.");let t=await at(`\xBFQu\xE9 usas con ${Bt(n)}?`,e.map(i=>({t:yt[i].n,s:yt[i].d,d:"\xD7"+R.bolsa[i],no:!N_(i,n)})));t>=0&&await U_(e[t],n)}async function U_(n,e){let t=yt[n];if(R.bolsa[n]--,Ie("cura"),t.v&&(e.ps=Math.min(It(e).ps,e.ps+t.v),t.e&&(e.est=null)),t.am&&(e.ob&&_n(e.ob),e.ob=n,Ge(`${Bt(e)} lleva ${t.n}.`)),t.evo&&(await Fu(e,Ye[e.e].evoCon[1]),Br(e)),t.nivel){let i=It(e).ps;e.nv++,e.exp=Mr(e.nv),e.ps>0&&(e.ps+=It(e).ps-i),Ie("nivel"),Ge(`${Bt(e)} sube al nivel ${e.nv}.`);for(let[r,a]of Ye[e.e].m)if(r===e.nv&&!e.m.some(c=>c.m===a)){let c={m:a,u:Ke[a].u};if(e.m.length<4)e.m.push(c),Ge(`Aprende ${Ke[a].n}.`);else{let o=await at(`${Bt(e)} quiere aprender ${Ke[a].n}`,[...e.m.map(l=>({t:Ke[l.m].n,s:Ke[l.m].d})),{t:"No aprenderlo"}],{txt:"\xBFQu\xE9 olvida a cambio?"});o>=0&&o<e.m.length&&(e.m[o]=c)}}let s=Ye[e.e].evo;s&&e.nv>=s[1]&&(await Fu(e,s[0]),Br(e))}xn()}async function m2(){for(;;){let n=Object.keys(yt).filter(r=>R.bolsa[r]>0);if(!n.length)return Ge("La mochila est\xE1 vac\xEDa.");let e=await at("Mochila",n.map(r=>({t:yt[r].n,s:yt[r].d,d:"\xD7"+R.bolsa[r]})),{txt:`Tienes ${R.din} monedas.`});if(e<0)return;let t=n[e],i=yt[t];if(i.f){Ge("Los candiles se lanzan en combate.");continue}if(i.cebo){if(R.cebo>ni()){Ge("Ya hay un cebo puesto.");continue}R.bolsa[t]--,R.cebo=ni()+i.cebo;for(let[r,a]of ti)Math.hypot(a.x-B.p.x,a.z-B.p.z)>9&&(zn(a.g),ti.delete(r));Ge("El cebo huele de maravilla. Durante tres minutos saldr\xE1n m\xE1s raros.");return}if(!R.eq.length)continue;let s=await at(i.n,R.eq.map(r=>ks(r,{no:!N_(t,r)})));s>=0&&await U_(t,R.eq[s])}}async function g2(){for(;;){let n=await at("Brumario",ko.map(s=>({img:Pa(s,0,R.vistos[s]?"":"som"),t:R.vistos[s]?Ye[s].n:"???",s:R.tengo[s]?"Capturado":R.vistos[s]?"Visto":""})),{cls:"g",txt:`Vistos ${Object.keys(R.vistos).length}, capturados ${Object.keys(R.tengo).length} de ${ko.length}.`});if(n<0)return;let e=ko[n],t=Ye[e];if(!R.vistos[e]){Ge("Todav\xEDa no lo has visto.");continue}let i=Object.keys(br).filter(s=>br[s].sp?.includes(e)||br[s].ra===e).map(s=>br[s].n);await at(t.n,[{html:`<div style="text-align:center"><img style="width:200px;height:200px" src="${Er(e)}" alt=""><br>${Tr(t.t)}</div>`}],{txt:`${t.d} ${i.length?"Vive en: "+i.join(", ")+".":"No se deja ver en libertad."} ${t.evo?`Evoluciona en el nivel ${t.evo[1]}.`:t.evoCon?`Evoluciona con una ${yt[t.evoCon[0]].n.toLowerCase()}.`:"No evoluciona m\xE1s."}`})}}var O_=null;function Pn(){if(!R)return;let n=ph[R.paso];we("#mis").innerHTML=`<b>${n[0]}</b>${n[1]}${R.paso===3?` (${Math.min(3,R.eq.length+R.caja.length)}/3 y ${Math.min(2,Object.keys(R.venc).filter(e=>di[e]?.tr).length)}/2)`:""}`,we("#eq0").innerHTML=R.eq.map(e=>{let t=e.ps/It(e).ps;return`<i class="${t<=0?"z":t<.22?"b":t<.5?"m":""}" style="background-image:url(${Er(e.e,e.raro)})"></i>`}).join("")}function _2(){let n=document.createElement("canvas");n.width=n.height=240;let e=n.getContext("2d"),t=e.createImageData(240,240),i={pueblo:[240,220,180],playa:[243,221,163],pradera:[130,200,90],bosque:[60,140,70],lago:[110,190,110],volcan:[140,115,105]};for(let s=0;s<57600;s++){let r=s%240-120,a=Math.floor(s/240)-120,c=vt(r,a),o=c<0?[70,180,210]:i[Bs(r,a)];c>0&&xr(r,a)<1.8&&(o=[235,210,160]);let l=c>0?.9+Math.min(.2,c*.02):1;t.data.set([o[0]*l,o[1]*l,o[2]*l,255],s*4)}return e.putImageData(t,0,0),n}function F_(n,e){let t=n.getContext("2d"),i=n.width,s=i/e/2,r=(h,d)=>[i/2+(h-(e>100?0:B.p.x))*s,i/2+(d-(e>100?0:B.p.z))*s];t.fillStyle="#46b4d2",t.fillRect(0,0,i,i);let[a,c]=r(-120,-120);t.drawImage(O_,a,c,240*s,240*s);let o=(h,d,m,x)=>{let[g,p]=r(h,d);t.beginPath(),t.arc(g,p,x,0,7),t.fillStyle=m,t.fill(),t.lineWidth=3,t.strokeStyle="#2a2140",t.stroke()};o(...ke.cura,"#ff6f8a",7),o(...ke.tienda,"#3f8fd0",7);let l=ph[R.paso][2]();if(l){let[h,d]=l;if(e<100){let m=h-B.p.x,x=d-B.p.z,g=Math.hypot(m,x),p=e*.84;g>p&&(h=B.p.x+m/g*p,d=B.p.z+x/g*p)}o(h,d,"#ffc83d",11)}if(Q.dentro){let{x:h,z:d}=Q.p;if(e<100){let m=h-B.p.x,x=d-B.p.z,g=Math.hypot(m,x),p=e*.84;g>p&&(h=B.p.x+m/g*p,d=B.p.z+x/g*p)}o(h,d,"#b07aff",10)}let[u,f]=r(B.p.x,B.p.z);t.save(),t.translate(u,f),t.rotate(-B.rum),t.beginPath(),t.moveTo(0,14),t.lineTo(10,-9),t.lineTo(-10,-9),t.closePath(),t.fillStyle="#ff5a4e",t.fill(),t.strokeStyle="#fff",t.lineWidth=4,t.stroke(),t.restore()}async function x2(){Be=!0;let n=at("Isla Candil",[{html:'<canvas id="mg" width="720" height="720" style="width:100%;border-radius:18px;display:block"></canvas>'}],{txt:"Amarillo: tu misi\xF3n. Rosa: casa de curas. Azul: tienda."+(Q.dentro?` Morado: ${Q.nom}.`:"")});F_(we("#mg"),118);let e=we("#mg").getContext("2d");e.font='700 27px "Baloo 2",sans-serif',e.textAlign="center";for(let[t,i,s]of[["Villa Candil",-4,60],["Bosque Musgoso",-54,-6],["Lago Espejo",62,44],["Monte Rescoldo",46,-78],["Pradera del Soplo",-14,-22],["Faro",38,76]]){let r=(i+118)/236*720,a=(s+118)/236*720;e.lineWidth=7,e.strokeStyle="#2a2140",e.strokeText(t,r,a),e.fillStyle="#fff",e.fillText(t,r,a)}await n,Be=!1}var qt={x:0,y:0,id:null},Rn={id:null},mi={},mc=we("#c"),B_=n=>{let e=we("#joy").getBoundingClientRect(),t=qt.cx??e.left+e.width/2,i=qt.cy??e.top+e.height/2,s=(n.clientX-t)/48,r=(n.clientY-i)/48,a=Math.hypot(s,r);a>1&&(s/=a,r/=a),qt.x=s,qt.y=r,we("#joy i").style.transform=`translate(${s*40}px,${r*40}px)`};mc.addEventListener("pointerdown",n=>{if(Ou(),n.clientX<innerWidth*.45&&n.clientY>innerHeight*.5&&qt.id===null){qt.id=n.pointerId;let e=we("#joy").getBoundingClientRect();Math.hypot(n.clientX-e.left-62,n.clientY-e.top-62)>75&&(qt.cx=n.clientX,qt.cy=n.clientY),B_(n)}else Rn.id===null&&(Rn.id=n.pointerId,Rn.x=n.clientX,Rn.y=n.clientY);try{mc.setPointerCapture(n.pointerId)}catch{}});mc.addEventListener("pointermove",n=>{n.pointerId===qt.id?B_(n):n.pointerId===Rn.id&&(ln-=(n.clientX-Rn.x)*.0065,yh=Math.max(.02,Math.min(1.15,yh+(n.clientY-Rn.y)*.005)),Rn.x=n.clientX,Rn.y=n.clientY,Rn.t=ft)});var z_=n=>{n.pointerId===qt.id&&(qt.id=null,qt.x=qt.y=0,qt.cx=qt.cy=void 0,we("#joy i").style.transform=""),n.pointerId===Rn.id&&(Rn.id=null)};mc.addEventListener("pointerup",z_);mc.addEventListener("pointercancel",z_);addEventListener("keydown",n=>{n.target.tagName!=="INPUT"&&(mi[n.code]=1,n.code==="Space"&&(n.preventDefault(),we("#dia").hidden?k_():we("#dia").click()),(n.code==="KeyE"||n.code==="Enter")&&!Be&&we("#acc").click())});addEventListener("keyup",n=>{mi[n.code]=0});addEventListener("blur",()=>{for(let n in mi)mi[n]=0});document.addEventListener("gesturestart",n=>n.preventDefault());document.addEventListener("contextmenu",n=>n.preventDefault());addEventListener("pointerdown",Ou,!0);var k_=()=>{!Be&&!B.aire&&(B.vy=6.4,B.aire=1,Ie("salto"))},Zs=null;we("#sal").onpointerdown=k_;we("#acc").onclick=()=>{!Be&&Zs&&(Ie("toque"),Zs.f())};we("#men").onclick=()=>{Be||h2()};we("#mapa").onclick=we("#mis").onclick=()=>{Be||x2()};we("#eq0").onclick=async()=>{Be||!R.eq.length||(Be=!0,await D_(),Be=!1,Pn(),xn())};var v2=()=>{let n=null,e=(s,r,a,c)=>{s<r&&(!n||s<n.d)&&(n={d:s,t:a,f:c})};for(let s in hn)e(hn[s].d,2.9,"Hablar",()=>e2(s));for(let s of O.E)s.bando===1&&!s.am&&!s.fin&&R.eq.some(r=>r.ps>0)&&e(Math.hypot(s.x-B.p.x,s.z-B.p.z)-2.6,3,"Luchar",()=>{!s.rem&&!s.pers&&(s.lu=1,tm(s)),Fa(s)});let t=y2();t&&e(t.d,2.6,t.q.k==="roca"?"Picar":t.q.k==="arb"||t.q.k==="seta"?"Recoger":"Talar",()=>G_(t.q));let i=wd(B.p.x,B.p.z,B.p.y);return i&&e(i.d-.4,1.8,{puerta:Gs.has(i.p.c)?"Cerrar":"Abrir",cama:"Dormir",hoguera:"Cocinar"}[i.p.k],()=>E2(i.p)),rm.forEach((s,r)=>{s.visible&&e(Math.hypot(s.position.x-B.p.x,s.position.z-B.p.z),1.9,"Abrir",()=>s2(r))}),Q.dentro&&e(Math.hypot(Q.p.x-B.p.x,Q.p.z-B.p.z)+.5,4,Q.nom,u2),n},Ui={madera:["Madera",3,8],piedra:["Piedra",4,10],hoja:["Hojas",2,5],cristal:["Cristal",14,35]},om=(n,e)=>{R.mat[n]=(R.mat[n]||0)+e},y2=()=>{let n=null,e=2.1;for(let t of Li){if(t.fuera)continue;let i=Math.hypot(t.x-B.p.x,t.z-B.p.z)-t.r*.5;i<e&&(e=i,n=t)}return n&&{q:n,d:e}},f_=0,Zp=new Map;function G_(n){if(ft<f_)return;f_=ft+.38,B.pega=ft+.34;let e=n.k==="roca",t=n.k==="arb"||n.k==="seta",i=O.yo&&Ye[O.yo.b.e].t,s=e?i==="Roca":i==="Brote"||i==="Viento";if(n.v+=s?2:1,Ie("golpe"),Zp.set(n,ft),mn(n.x,vt(n.x,n.z)+1,n.z,e?["#c9b49a","#8d857e"]:t?["#5fb955"]:["#b9814e","#5fb955"],7,2),n.v<(t?1:4))return;n.v=0,zo(n,!1),R.tal[n.i]=Date.now(),He.manda({t:"tala",i:n.i});let r=[],a=(o,l)=>{l>0&&(om(o,l),r.push(`${l} de ${Ui[o][0].toLowerCase()}`))},c=5+Math.floor(n.s*3);e?(a("piedra",c),Math.random()<(Bs(n.x,n.z)==="volcan"?.4:.14)&&a("cristal",1)):t?(a("hoja",3),Math.random()<.35&&(_n("baya"),r.push("una baya dulce"))):(a("madera",c),a("hoja",2)),Ie("cosa"),Ge(`Consigues ${r.join(" y ")}.`),!R.viMad&&!t&&(R.viMad=1,Ge("Toca el martillo para construir."))}var d_=0;function b2(n){for(let[e,t]of Zp){let i=(ft-t)/.3;e.fuera||i>1?(Zp.delete(e),e.fuera||ld(e,0)):ld(e,Math.sin(i*14)*.07*(1-i))}if(!((d_+=n)<5)){d_=0;for(let e in R.tal)if(Date.now()-R.tal[e]>72e4){let t=Li[e];if(t){let i=Math.round(t.x/mt),s=Math.round(t.z/mt);if([...Hn.values()].some(r=>!r.q&&Math.abs(r.x-i)<2&&Math.abs(r.z-s)<2)||Math.hypot(t.x-B.p.x,t.z-B.p.z)<6)continue;zo(t,!0)}delete R.tal[e]}}}var it=null,V_=()=>{R.obra=[...Hn.values()].map(jo)},M2=()=>{let n=[...Hn.values()].map(jo);for(let e=0;e<n.length;e+=300)He.manda({t:"obra",l:n.slice(e,e+300)})},gc=n=>Object.entries($t[n].p),cm=n=>gc(n).every(([e,t])=>(R.mat[e]||0)>=t);function vc(){let n=we("#con");n.hidden=!it,we("#sal").hidden=!!it,we("#pal").hidden=!it,we("#obr").classList.toggle("v",!!it),it&&(we("#pal").innerHTML=`<p>${Object.keys(Ui).map(e=>`${Ui[e][0]} <b>${R.mat[e]||0}</b>`).join(" \xB7 ")}</p><div>${Sd.map(e=>`<button data-p="${e}" class="${e===it.k?"v":""} ${cm(e)?"":"no"}">${$t[e].n}<small>${gc(e).map(([t,i])=>`${i} ${Ui[t][0].toLowerCase()}`).join(", ")}</small></button>`).join("")}</div>`,n.innerHTML=`<button data-o="sube">Piso +</button><button data-o="gira">Girar</button><button data-o="baja" ${it.n?"":"disabled"}>Piso \u2212</button><button data-o="quita">Quitar</button><button data-o="pon" class="pr">Poner</button><small>Piso ${it.n}</small>`)}function H_(){Be||O.modo||(it=it?null:{k:"suelo",n:0,r:0},it||Yo(St.e,null),vc(),it&&!R.viCon&&(R.viCon=1,Ge("Empieza por suelos. Las paredes van encima de ellos."),Ge("El tejado se pone en el piso 1.")))}function S2(){if(!it)return;if(O.modo){it=null,Yo(St.e,null),vc();return}let n=((Math.round(B.rum/(Math.PI/2))+it.r)%4+4)%4,e=$t[it.k].t==="borde"?1.3:2.5,t=Math.round((B.p.x+Math.sin(B.rum)*e)/mt),i=Math.round((B.p.z+Math.cos(B.rum)*e)/mt),s={k:it.k,x:t,z:i,n:it.n,r:n,y:Td(t,i),t:Date.now(),q:0};it.p=s,it.no=Ed(s),Yo(St.e,s,!it.no&&cm(it.k))}function W_(){if(!it?.p)return;let n=it.p;if(it.no)return Ie("fallo"),Ge(it.no+".");if(!cm(n.k))return Ie("fallo"),Ge("Te falta material: "+gc(n.k).filter(([e,t])=>(R.mat[e]||0)<t).map(([e,t])=>`${t-(R.mat[e]||0)} de ${Ui[e][0].toLowerCase()}`).join(" y ")+".");gc(n.k).forEach(([e,t])=>R.mat[e]-=t),q_({...n,t:Date.now()}),Ie("golpe"),mn(n.x*mt,n.y+n.n*Lt+.3,n.z*mt,["#e8d8b0","#ffffff"],10,2)}function q_(n){Hn.set(La(n),n),$o(St.e),V_(),He.manda({t:"obra",l:[jo(n)]}),xn(),vc()}function T2(){let n=Cd(B.p.x+Math.sin(B.rum)*1.8,B.p.z+Math.cos(B.rum)*1.8,it.n);if(!n)return Ge(`No hay nada delante en el piso ${it.n}.`);gc(n.k).forEach(([e,t])=>om(e,t)),q_({...n,q:1,t:Date.now()}),Ie("cae")}async function E2(n){if(n.k==="puerta"){Gs.has(n.c)?Gs.delete(n.c):Gs.add(n.c),Ie("tic");return}if(n.k==="cama"){Be=!0,await Wo(()=>{R.eq.forEach(zs),R.casa=[+(n.x*mt+1.3).toFixed(1),+(n.z*mt).toFixed(1),+(n.y+n.n*Lt+.5).toFixed(1)],Ie("cura")}),Ge("Tu equipo ha descansado. Ahora despertar\xE1s aqu\xED."),Be=!1,Pn(),xn();return}for(Be=!0;;){let e=R.bolsa.baya||0,t=R.mat.hoja||0,i=await at("Hoguera",[{t:"Guiso de la isla",s:`2 bayas dulces y 3 hojas. Recupera 70 de vida. Tienes ${R.bolsa.guiso||0}.`,no:e<2||t<3},{t:"Baya dorada",s:`4 bayas dulces y 1 cristal. Tienes ${R.bolsa.bayon||0}.`,no:e<4||!(R.mat.cristal>0)},{t:"Candil",s:`4 de madera y 1 cristal. Tienes ${R.bolsa.candil||0}.`,no:(R.mat.madera||0)<4||!(R.mat.cristal>0)}],{txt:`Tienes ${e} bayas dulces, ${t} hojas y ${R.mat.cristal||0} cristales.`});if(i<0)break;i===0&&(R.bolsa.baya-=2,R.mat.hoja-=3,_n("guiso")),i===1&&(R.bolsa.baya-=4,R.mat.cristal--,_n("bayon")),i===2&&(R.mat.madera-=4,R.mat.cristal--,_n("candil")),Ie("cosa")}Be=!1,xn()}we("#obr").onclick=H_;we("#pal").onclick=n=>{let e=n.target.closest("[data-p]");if(e){it.k=e.dataset.p;let t=$t[it.k];(t.t==="techo"||t.alto)&&(it.n=Math.max(1,it.n)),Ie("toque");let i=we("#pal div").scrollLeft;vc(),we("#pal div").scrollLeft=i}};we("#con").onclick=n=>{let e=n.target.closest("[data-o]")?.dataset.o;if(!(!e||!it)){if(e==="pon")return W_();if(e==="quita")return T2();Ie("toque"),e==="sube"&&(it.n=Math.min(6,it.n+1)),e==="baja"&&(it.n=Math.max(0,it.n-1)),e==="gira"&&it.r++,vc()}};we("#com").addEventListener("pointerdown",async n=>{let e=n.target.closest("button");if(!e||e.disabled||!O.yo||Be)return;n.preventDefault();let t=O.yo;if(e.dataset.a){let s=t.b.m[e.dataset.a];s&&$u(t,s.m,O.obj);return}let i=e.dataset.c;if(i==="esquiva")return Gd(pc.x,pc.z);if(i==="cubre")return Vd();if(i==="candil"){let s=R.bolsa.candilon>0&&(!(R.bolsa.candil>0)||O.obj&&Ye[O.obj.b.e].r<.2)?"candilon":R.bolsa.candil>0?"candil":null;if(!s)return Ge("No te quedan candiles.");qd(s)?(R.bolsa[s]--,Rr()):Ge("A este no puedes capturarlo ahora.");return}if(i==="cambia"){if(!ts().filter(o=>o.ps>0&&o!==t.b)[0]||ft<(B.cT||0))return;B.cT=ft+3;let a=ts().indexOf(t.b),c=[...ts().slice(a+1),...ts().slice(0,a)].find(o=>o.ps>0);O.ap?.b===c&&nm(),Eh(c,t.x,t.z),Ie("salto"),mn(t.x,t.y+.5,t.z,["#ffe27a","#ffffff"],12,2),Th();return}if(i==="fuera"){if(O.duelo)return He.manda({t:"fin"}),Ah(1);if(O.pelea){O.pelea.fin({g:2});return}for(let s of O.E)s.lu&&(s.lu=0,s.s&&(s.s.no=ni()+9));qs(),Ge("Te alejas del combate.")}});we("#ene").addEventListener("pointerdown",()=>Fd());var dc=new Jt;{let n=new nt(Pt([["c","#ffc83d",0,0,0,.34,.7,.34,Math.PI]]),Ii);dc.add(n)}var pc={x:0,z:0},p_="",uc=0,vh=new F,Ms=new F,A2=new F,m_=(n,e)=>A2.set(n.x+Math.cos(e)*1.5,n.y,n.z-Math.sin(e)*1.5);function g_(n,e,t,i){let s=Math.hypot(t.x-e.x,t.z-e.z),r=.5+n.userData.alt*.3,a=0;if(s>14)e.copy(t),e.x+=1;else if(s>r){a=Math.min((s-r)*4.5,8),e.x+=(t.x-e.x)/s*a*i,e.z+=(t.z-e.z)/s*a*i,vr(e,.25),Ar(e,.25,t.y);let c=Math.atan2(t.x-e.x,t.z-e.z);n.rotation.y+=Math.atan2(Math.sin(c-n.rotation.y),Math.cos(c-n.rotation.y))*Math.min(1,i*9)}n.position.set(e.x,pn(e.x,e.z,t.y+.5),e.z),ms(n,ft,Math.min(1,a/5))}function Jp(n){b2(n);let e=qt.x+(mi.KeyD||mi.ArrowRight?1:0)-(mi.KeyA||mi.ArrowLeft?1:0),t=qt.y+(mi.KeyS||mi.ArrowDown?1:0)-(mi.KeyW||mi.ArrowUp?1:0),i=Math.hypot(e,t);i>1&&(e/=i,t/=i,i=1),(Be||i<.12)&&(i=0);let s=O.modo&&O.yo;if(s){let f=Math.atan2(e,t)+ln;pc.x=i?Math.sin(f)*i:0,pc.z=i?Math.cos(f)*i:0,qt.id!==null&&Rn.id===null&&!O.obj&&(ln+=-e*n*.8);let h=O.yo,d=Math.sin(ln),m=Math.cos(ln),x=h.x+d*1.2-m*3-B.p.x,g=h.z+m*1.2+d*3-B.p.z,p=Math.hypot(x,g);if(B.v=0,p>1.1){let E=Math.min(p*2.6,8);pn(B.p.x+x/p*E*n,B.p.z+g/p*E*n,B.p.y)>-.55&&(B.p.x+=x/p*E*n,B.p.z+=g/p*E*n),vr(B.p,.32),Ar(B.p,.32,B.p.y),B.v=Math.min(1,E/6.6)}let y=Math.atan2(h.x-B.p.x,h.z-B.p.z);B.rum+=Math.atan2(Math.sin(y-B.rum),Math.cos(y-B.rum))*Math.min(1,n*8),i=0}if(i){let f=Math.atan2(e,t)+ln,h=vt(B.p.x,B.p.z),d=(i>.85?6.6:3.4*i+.4)*(h<.05?.6:1),m=B.p.x+Math.sin(f)*d*n,x=B.p.z+Math.cos(f)*d*n,g=(p,y)=>vt(p,y)>-.55;g(m,x)?(B.p.x=m,B.p.z=x):g(m,B.p.z)?B.p.x=m:g(B.p.x,x)&&(B.p.z=x),vr(B.p,.32),Ar(B.p,.32,B.p.y),B.rum+=Math.atan2(Math.sin(f-B.rum),Math.cos(f-B.rum))*Math.min(1,n*12),B.v=d/6.6,qt.id!==null&&Rn.id===null&&ft-(Rn.t||0)>1.2&&(ln+=Math.atan2(Math.sin(f+Math.PI-ln),Math.cos(f+Math.PI-ln))*-Math.sin(Math.atan2(e,t))*0+-e*n*.85)}else s||(B.v=0);let r=pn(B.p.x,B.p.z,B.p.y);B.aire?(B.vy-=17*n,B.p.y+=B.vy*n,B.p.y<=r&&(B.p.y=r,B.aire=0,B.vy=0)):B.p.y-r>.7?(B.aire=1,B.vy=0):B.p.y+=(r-B.p.y)*Math.min(1,n*18),B.g.position.copy(B.p),B.g.rotation.y=B.rum,gr(B.g,ft,B.v,B.aire,(B.sal||0)>ft),(B.pega||0)>ft&&B.g.userData.P.brD.rotation.set(-2.6+(1-(B.pega-ft)/.34)*2.4,0,-.1);let a=R.eq.length?M_():null,c=a?a.e+a.raro+a.id:"";if(c!==B.sk&&!O.modo&&(a?Eh(a,B.p.x+Math.cos(B.rum)*1.4,B.p.z-Math.sin(B.rum)*1.4):(zn(B.sig),B.sig=null),B.sk=c,a&&B.sp.set(O.yo.x,0,O.yo.z)),O.yo&&!O.modo&&(O.yo.max=It(O.yo.b).ps,B.sig&&!B.monta&&g_(B.sig,B.sp,m_(B.p,B.rum),n),O.yo.x=B.sp.x,O.yo.z=B.sp.z,O.yo.y=B.sig.position.y,O.yo.st=null),O.modo&&Th(),Q.dentro&&Q.q){let f=Math.min(1,n*9),h=Q.q;if(Q.p.x+=(h[0]-Q.p.x)*f,Q.p.y+=(h[1]-Q.p.y)*f,Q.p.z+=(h[2]-Q.p.z)*f,Q.g.position.copy(Q.p),Q.g.rotation.y+=Math.atan2(Math.sin(h[3]-Q.g.rotation.y),Math.cos(h[3]-Q.g.rotation.y))*f,gr(Q.g,ft,h[4],h[5],(Q.sal||0)>ft),Q.sig){let d=Q.e;if((Q.modo||O.duelo)&&d?.px!=null){let m=Math.min(1,n*11),x=d.px-Q.sp.x,g=d.pz-Q.sp.z;Q.sp.x+=x*m,Q.sp.z+=g*m,Q.sig.position.set(Q.sp.x,pn(Q.sp.x,Q.sp.z,Q.p.y+1),Q.sp.z),Q.sig.rotation.y=d.pr,ms(Q.sig,ft,Math.min(1,Math.hypot(x,g)*2))}else g_(Q.sig,Q.sp,m_(Q.p,Q.g.rotation.y),n);d&&(d.x=Q.sp.x,d.z=Q.sp.z,d.y=Q.sig.position.y)}}KS(n),GS(n),Mh(n),VS(n),Hd(n,pc),Xd(n),Ad(n),HS(),S2(),$S(),O.pelea&&Math.hypot(B.p.x-O.pelea.x,B.p.z-O.pelea.z)>34&&O.pelea.fin({g:2});let o=ph[R.paso][2]();dc.visible=!!o,o&&(dc.position.set(o[0],vt(o[0],o[1])+3.1+Math.sin(ft*3)*.2,o[1]),dc.rotation.y=ft*2),Zs=Be||O.modo||it?null:v2();let l=we("#acc");l.hidden===!!Zs&&(l.hidden=!Zs),Zs&&l.textContent!==Zs.t&&(l.textContent=Zs.t);let u=Bs(B.p.x,B.p.z);if(u!==p_){if(uc===0&&(uc=ft),ft-uc>.7){p_=u,uc=0;let f=we("#zon");f.textContent=br[u].n,f.classList.add("v"),clearTimeout(Jp.z),Jp.z=setTimeout(()=>f.classList.remove("v"),2200)}}else uc=0}function w2(n){let e=O.modo&&O.yo,t=e&&O.obj;if(e){let o=t?.32:0;if(vh.set(e.x+(t?(t.x-e.x)*o:0),e.y+1,e.z+(t?(t.z-e.z)*o:0)),t&&ft-(Rn.t||-9)>1.4){let l=Math.atan2(e.x-t.x,e.z-t.z)+.35;ln+=Math.atan2(Math.sin(l-ln),Math.cos(l-ln))*Math.min(1,n*1.6)}}else vh.set(B.p.x,B.p.y+1.25,B.p.z);Ms.lerp(vh,Math.min(1,n*(e?6:14))),mh+=((e?1.42:it?1.25:C2()?.5:1)-mh)*Math.min(1,n*4);let i=b_*mh*(gn.aspect<1?1:.85),s=Math.min(1.2,yh+(mh>1.2&&e?.2:0)),r=Math.cos(s);{let o=Math.sin(ln),l=Math.cos(ln),u=i;for(let f of Li){if(f.fuera||f.k!=="roble"&&f.k!=="pino")continue;let h=f.x-Ms.x,d=f.z-Ms.z,m=h*o+d*l;m<1.2||m>i*r+2||Math.abs(h*l-d*o)>1.5*(f.s||1)||Ms.y+Math.sin(s)*m/r>vt(f.x,f.z)+5*(f.s||1)||(u=Math.min(u,Math.max(2.4,(m-1.6*(f.s||1))/r)))}gh+=(Math.min(1,u/i)-gh)*Math.min(1,n*(u/i<gh?12:2.5)),i*=gh}gn.position.set(Ms.x+Math.sin(ln)*i*r,Ms.y+Math.sin(s)*i,Ms.z+Math.cos(ln)*i*r);let a=Math.max(vt(gn.position.x,gn.position.z),0)+.45;gn.position.y<a&&(gn.position.y=a);let c=Wd(n);c&&(gn.position.x+=Math.sin(ft*70)*c*.5,gn.position.y+=Math.cos(ft*83)*c*.4),gn.lookAt(Ms)}var mh=1,gh=1,C2=()=>{if(!Hn.size)return!1;let n=Math.round(B.p.x/mt),e=Math.round(B.p.z/mt);for(let t of[1,2,3])for(let i of["s","t"]){let s=Hn.get(`${i}${n},${e},${t}`);if(s&&!s.q&&s.y+t*Lt>B.p.y+1)return!0}return!1},Xp=0,$p=0,_h=0;function X_(n){if(ft+=n,!!St){if(B.g)Jp(n),w2(n),Xp+=n,Xp>(O.modo?.066:.09)&&(Xp=0,R2(),l2()),$p+=n,$p>.2&&($p=0,F_(we("#mapa canvas"),42)),(v_+=n)>12&&(xn(),am()),St.act(ft,B.p,FS());else{let e=ft*.06+2.6;gn.position.set(-4+Math.sin(e)*34,15,46+Math.cos(e)*34),gn.lookAt(0,5,48),St.act(ft,vh.set(0,3,50),.2)}zr.render(St.e,gn)}}var R2=()=>{if(!He?.dentro)return;let n=R.eq.length?M_():null;He.manda({t:"p",x:+B.p.x.toFixed(2),y:+B.p.y.toFixed(2),z:+B.p.z.toFixed(2),r:+B.rum.toFixed(2),v:+B.v.toFixed(2),a:B.aire,e:n?.e,s:n?.raro?1:0,o:Be?1:0,c:R.cebo,q:O.modo?1:0,...O.yo&&n?{cx:+O.yo.x.toFixed(2),cz:+O.yo.z.toFixed(2),cr:+O.yo.ru.toFixed(2),ps:O.yo.b.ps,mx:O.yo.max,nv:O.yo.b.nv}:{}})},__=0,$_=n=>{requestAnimationFrame($_);let e=(n-__)/1e3;__=n,!window.QUIETO&&(e>.024&&e<.2?++_h>150&&hc>1&&(hc=Math.max(1,hc-.25),zr.setPixelRatio(hc),Qp(),_h=0):_h>0&&(_h-=.5),X_(Math.min(.05,e||.016)))};async function x_(n){if(Ie("toque"),n){R=y_();let e="";for(;!e;)e=await Ho("\xBFC\xF3mo te llamas?","","Puede ser un apodo. Lo ver\xE1 quien juegue contigo.")||"";R.nom=e;let t=await at("Elige tu aspecto",Vp.map((i,s)=>({img:`<img src="${P2(i)}" alt="Aspecto ${s+1}">`,t:""})),{cls:"tres",fijo:!0,txt:"Es solo el punto de partida: ahora lo cambias a tu gusto."});R.look=await Hp(Math.max(0,t))}we("#ini").hidden=!0,await Wo(()=>{R.look=Nr(R.look),B.g=gs(R.look),St.e.add(B.g,dc),bh(...R.pos,R.rum),ln=0,Ms.copy(B.p),He=c_({codigo:R.cod,recibe:o2,cambia:e=>{Or.ab&&(Or.cam=1,Ig())}}),(R.obra||[]).length&&Vu(R.obra),$o(St.e);for(let e in R.tal)Li[e]&&zo(Li[e],!1);Ud(Object.assign(Object.create(T_,{red:{get:()=>He}}),{e:St.e})),ZS(),i2(),am(),St.faro(R.paso>=9),pd(!R.son),we("#hud").hidden=!1,Pn(),Vo("mundo")}),n&&await zt("",`Despiertas en Villa Candil. Hay bruma por todas partes, ${R.nom}.`,"Mueve la palanca de la izquierda para andar. Arrastra por la derecha para mirar alrededor.","Sigue la flecha amarilla: Candela te espera junto a la fuente."),Be=!1,xn();try{navigator.wakeLock?.request("screen").catch(()=>{})}catch{}}var js;function P2(n){if(!js){let t=new ps({antialias:!0,alpha:!0,preserveDrawingBuffer:!0});t.setSize(200,260);let i=new Ei,s=new Zt(22,200/260,.1,50);i.add(new Ai("#fff","#a98",1.9));let r=new wi("#fff3dd",2.2);r.position.set(-3,5,6),i.add(r),s.position.set(0,1.1,4.6),s.lookAt(0,.75,0),js={q:t,s:i,c:s}}let e=gs(Nr(n));return e.rotation.y=.4,gr(e,0),js.s.add(e),js.q.render(js.s,js.c),js.s.remove(e),js.q.domElement.toDataURL()}document.addEventListener("visibilitychange",()=>{document.hidden?xn():(Ou(),navigator.wakeLock?.request("screen").catch(()=>{}))});addEventListener("pagehide",xn);setTimeout(async()=>{try{await Promise.race([document.fonts?.load('700 44px "Baloo 2"'),new Promise(e=>setTimeout(e,1500))])}catch{}St=Ag(),zS(),O_=_2();let n=BS();we("#inib").innerHTML=n?'<button class="pr" id="b-c">Continuar</button><button id="b-n">Nueva historia</button>':'<button class="pr" id="b-n">Empezar la historia</button>',n&&(we("#b-c").onclick=()=>{R=n,x_()}),we("#b-n").onclick=async()=>{n&&await at("\xBFEmpezar de cero?",[{t:"No, continuar la que tengo",pr:1},{t:"S\xED, borrar y empezar"}],{txt:"Se perder\xE1 la partida guardada."})!==1||x_(!0)},requestAnimationFrame($_)},60);window.PWA&&"serviceWorker"in navigator&&navigator.serviceWorker.register("sw.js").catch(()=>{});location.hostname==="localhost"&&(window.__camR=()=>ln,window.__j={FORMA:_s,get DES(){return E_},get G(){return R},set G(n){R=n},yo:B,ot:Q,gente:hn,sal:ti,HUECOS:fc,paso:X_,ponme:bh,contra:sm,V:O,W:$d,O:Rd,RES:Li,joy:qt,recoge:G_,construir:H_,get con(){return it},ponPieza:W_,get t(){return ft},r:zr,get ocupado(){return Be},set ocupado(n){Be=n},get M(){return St},get red(){return He},crea:Di,cam:(n,e,t)=>{ln=n,yh=e,t&&(b_=t)},jefe:C_,pinta:Pn,off:n=>{Sh=n},L:ke});})();
