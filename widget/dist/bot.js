(function(){"use strict";var I,b,ce,E,ae,ue,pe,Y,D,A,fe,X,Z,ee,U={},R=[],Ue=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,z=Array.isArray;function C(t,e){for(var n in e)t[n]=e[n];return t}function te(t){t&&t.parentNode&&t.parentNode.removeChild(t)}function Re(t,e,n){var o,i,r,s={};for(r in e)r=="key"?o=e[r]:r=="ref"?i=e[r]:s[r]=e[r];if(arguments.length>2&&(s.children=arguments.length>3?I.call(arguments,2):n),typeof t=="function"&&t.defaultProps!=null)for(r in t.defaultProps)s[r]===void 0&&(s[r]=t.defaultProps[r]);return W(t,s,o,i,null)}function W(t,e,n,o,i){var r={type:t,props:e,key:n,ref:o,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:i??++ce,__i:-1,__u:0};return i==null&&b.vnode!=null&&b.vnode(r),r}function L(t){return t.children}function j(t,e){this.props=t,this.context=e}function T(t,e){if(e==null)return t.__?T(t.__,t.__i+1):null;for(var n;e<t.__k.length;e++)if((n=t.__k[e])!=null&&n.__e!=null)return n.__e;return typeof t.type=="function"?T(t):null}function ze(t){if(t.__P&&t.__d){var e=t.__v,n=e.__e,o=[],i=[],r=C({},e);r.__v=e.__v+1,b.vnode&&b.vnode(r),ne(t.__P,r,e,t.__n,t.__P.namespaceURI,32&e.__u?[n]:null,o,n??T(e),!!(32&e.__u),i),r.__v=e.__v,r.__.__k[r.__i]=r,ge(o,r,i),e.__e=e.__=null,r.__e!=n&&de(r)}}function de(t){if((t=t.__)!=null&&t.__c!=null)return t.__e=t.__c.base=null,t.__k.some(function(e){if(e!=null&&e.__e!=null)return t.__e=t.__c.base=e.__e}),de(t)}function he(t){(!t.__d&&(t.__d=!0)&&E.push(t)&&!O.__r++||ae!=b.debounceRendering)&&((ae=b.debounceRendering)||ue)(O)}function O(){try{for(var t,e=1;E.length;)E.length>e&&E.sort(pe),t=E.shift(),e=E.length,ze(t)}finally{E.length=O.__r=0}}function ve(t,e,n,o,i,r,s,c,a,l,p){var _,f,u,w,v,y,d,h=o&&o.__k||R,k=e.length;for(a=We(n,e,h,a,k),_=0;_<k;_++)(u=n.__k[_])!=null&&(f=u.__i!=-1&&h[u.__i]||U,u.__i=_,y=ne(t,u,f,i,r,s,c,a,l,p),w=u.__e,u.ref&&f.ref!=u.ref&&(f.ref&&oe(f.ref,null,u),p.push(u.ref,u.__c||w,u)),v==null&&w!=null&&(v=w),(d=!!(4&u.__u))||f.__k===u.__k?(a=me(u,a,t,d),d&&f.__e&&(f.__e=null)):typeof u.type=="function"&&y!==void 0?a=y:w&&(a=w.nextSibling),u.__u&=-7);return n.__e=v,a}function We(t,e,n,o,i){var r,s,c,a,l,p=n.length,_=p,f=0;for(t.__k=new Array(i),r=0;r<i;r++)(s=e[r])!=null&&typeof s!="boolean"&&typeof s!="function"?(typeof s=="string"||typeof s=="number"||typeof s=="bigint"||s.constructor==String?s=t.__k[r]=W(null,s,null,null,null):z(s)?s=t.__k[r]=W(L,{children:s},null,null,null):s.constructor===void 0&&s.__b>0?s=t.__k[r]=W(s.type,s.props,s.key,s.ref?s.ref:null,s.__v):t.__k[r]=s,a=r+f,s.__=t,s.__b=t.__b+1,c=null,(l=s.__i=je(s,n,a,_))!=-1&&(_--,(c=n[l])&&(c.__u|=2)),c==null||c.__v==null?(l==-1&&(i>p?f--:i<p&&f++),typeof s.type!="function"&&(s.__u|=4)):l!=a&&(l==a-1?f--:l==a+1?f++:(l>a?f--:f++,s.__u|=4))):t.__k[r]=null;if(_)for(r=0;r<p;r++)(c=n[r])!=null&&(2&c.__u)==0&&(c.__e==o&&(o=T(c)),we(c,c));return o}function me(t,e,n,o){var i,r;if(typeof t.type=="function"){for(i=t.__k,r=0;i&&r<i.length;r++)i[r]&&(i[r].__=t,e=me(i[r],e,n,o));return e}t.__e!=e&&(o&&(e&&t.type&&!e.parentNode&&(e=T(t)),n.insertBefore(t.__e,e||null)),e=t.__e);do e=e&&e.nextSibling;while(e!=null&&e.nodeType==8);return e}function je(t,e,n,o){var i,r,s,c=t.key,a=t.type,l=e[n],p=l!=null&&(2&l.__u)==0;if(l===null&&c==null||p&&c==l.key&&a==l.type)return n;if(o>(p?1:0)){for(i=n-1,r=n+1;i>=0||r<e.length;)if((l=e[s=i>=0?i--:r++])!=null&&(2&l.__u)==0&&c==l.key&&a==l.type)return s}return-1}function be(t,e,n){e[0]=="-"?t.setProperty(e,n??""):t[e]=n==null?"":typeof n!="number"||Ue.test(e)?n:n+"px"}function B(t,e,n,o,i){var r,s;e:if(e=="style")if(typeof n=="string")t.style.cssText=n;else{if(typeof o=="string"&&(t.style.cssText=o=""),o)for(e in o)n&&e in n||be(t.style,e,"");if(n)for(e in n)o&&n[e]==o[e]||be(t.style,e,n[e])}else if(e[0]=="o"&&e[1]=="n")r=e!=(e=e.replace(fe,"$1")),s=e.toLowerCase(),e=s in t||e=="onFocusOut"||e=="onFocusIn"?s.slice(2):e.slice(2),t.l||(t.l={}),t.l[e+r]=n,n?o?n[A]=o[A]:(n[A]=X,t.addEventListener(e,r?ee:Z,r)):t.removeEventListener(e,r?ee:Z,r);else{if(i=="http://www.w3.org/2000/svg")e=e.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(e!="width"&&e!="height"&&e!="href"&&e!="list"&&e!="form"&&e!="tabIndex"&&e!="download"&&e!="rowSpan"&&e!="colSpan"&&e!="role"&&e!="popover"&&e in t)try{t[e]=n??"";break e}catch{}typeof n=="function"||(n==null||n===!1&&e[4]!="-"?t.removeAttribute(e):t.setAttribute(e,e=="popover"&&n==1?"":n))}}function ye(t){return function(e){if(this.l){var n=this.l[e.type+t];if(e[D]==null)e[D]=X++;else if(e[D]<n[A])return;return n(b.event?b.event(e):e)}}}function ne(t,e,n,o,i,r,s,c,a,l){var p,_,f,u,w,v,y,d,h,k,$,P,G,J,se,S=e.type;if(e.constructor!==void 0)return null;128&n.__u&&(a=!!(32&n.__u),r=[c=e.__e=n.__e]),(p=b.__b)&&p(e);e:if(typeof S=="function")try{if(d=e.props,h=S.prototype&&S.prototype.render,k=(p=S.contextType)&&o[p.__c],$=p?k?k.props.value:p.__:o,n.__c?y=(_=e.__c=n.__c).__=_.__E:(h?e.__c=_=new S(d,$):(e.__c=_=new j(d,$),_.constructor=S,_.render=Be),k&&k.sub(_),_.state||(_.state={}),_.__n=o,f=_.__d=!0,_.__h=[],_._sb=[]),h&&_.__s==null&&(_.__s=_.state),h&&S.getDerivedStateFromProps!=null&&(_.__s==_.state&&(_.__s=C({},_.__s)),C(_.__s,S.getDerivedStateFromProps(d,_.__s))),u=_.props,w=_.state,_.__v=e,f)h&&S.getDerivedStateFromProps==null&&_.componentWillMount!=null&&_.componentWillMount(),h&&_.componentDidMount!=null&&_.__h.push(_.componentDidMount);else{if(h&&S.getDerivedStateFromProps==null&&d!==u&&_.componentWillReceiveProps!=null&&_.componentWillReceiveProps(d,$),e.__v==n.__v||!_.__e&&_.shouldComponentUpdate!=null&&_.shouldComponentUpdate(d,_.__s,$)===!1){e.__v!=n.__v&&(_.props=d,_.state=_.__s,_.__d=!1),e.__e=n.__e,e.__k=n.__k,e.__k.some(function(q){q&&(q.__=e)}),R.push.apply(_.__h,_._sb),_._sb=[],_.__h.length&&s.push(_);break e}_.componentWillUpdate!=null&&_.componentWillUpdate(d,_.__s,$),h&&_.componentDidUpdate!=null&&_.__h.push(function(){_.componentDidUpdate(u,w,v)})}if(_.context=$,_.props=d,_.__P=t,_.__e=!1,P=b.__r,G=0,h)_.state=_.__s,_.__d=!1,P&&P(e),p=_.render(_.props,_.state,_.context),R.push.apply(_.__h,_._sb),_._sb=[];else do _.__d=!1,P&&P(e),p=_.render(_.props,_.state,_.context),_.state=_.__s;while(_.__d&&++G<25);_.state=_.__s,_.getChildContext!=null&&(o=C(C({},o),_.getChildContext())),h&&!f&&_.getSnapshotBeforeUpdate!=null&&(v=_.getSnapshotBeforeUpdate(u,w)),J=p!=null&&p.type===L&&p.key==null?xe(p.props.children):p,c=ve(t,z(J)?J:[J],e,n,o,i,r,s,c,a,l),_.base=e.__e,e.__u&=-161,_.__h.length&&s.push(_),y&&(_.__E=_.__=null)}catch(q){if(e.__v=null,a||r!=null)if(q.then){for(e.__u|=a?160:128;c&&c.nodeType==8&&c.nextSibling;)c=c.nextSibling;r[r.indexOf(c)]=null,e.__e=c}else{for(se=r.length;se--;)te(r[se]);re(e)}else e.__e=n.__e,e.__k=n.__k,q.then||re(e);b.__e(q,e,n)}else r==null&&e.__v==n.__v?(e.__k=n.__k,e.__e=n.__e):c=e.__e=Oe(n.__e,e,n,o,i,r,s,a,l);return(p=b.diffed)&&p(e),128&e.__u?void 0:c}function re(t){t&&(t.__c&&(t.__c.__e=!0),t.__k&&t.__k.some(re))}function ge(t,e,n){for(var o=0;o<n.length;o++)oe(n[o],n[++o],n[++o]);b.__c&&b.__c(e,t),t.some(function(i){try{t=i.__h,i.__h=[],t.some(function(r){r.call(i)})}catch(r){b.__e(r,i.__v)}})}function xe(t){return typeof t!="object"||t==null||t.__b>0?t:z(t)?t.map(xe):t.constructor!==void 0?null:C({},t)}function Oe(t,e,n,o,i,r,s,c,a){var l,p,_,f,u,w,v,y=n.props||U,d=e.props,h=e.type;if(h=="svg"?i="http://www.w3.org/2000/svg":h=="math"?i="http://www.w3.org/1998/Math/MathML":i||(i="http://www.w3.org/1999/xhtml"),r!=null){for(l=0;l<r.length;l++)if((u=r[l])&&"setAttribute"in u==!!h&&(h?u.localName==h:u.nodeType==3)){t=u,r[l]=null;break}}if(t==null){if(h==null)return document.createTextNode(d);t=document.createElementNS(i,h,d.is&&d),c&&(b.__m&&b.__m(e,r),c=!1),r=null}if(h==null)y===d||c&&t.data==d||(t.data=d);else{if(r=h=="textarea"&&d.defaultValue!=null?null:r&&I.call(t.childNodes),!c&&r!=null)for(y={},l=0;l<t.attributes.length;l++)y[(u=t.attributes[l]).name]=u.value;for(l in y)u=y[l],l=="dangerouslySetInnerHTML"?_=u:l=="children"||l in d||l=="value"&&"defaultValue"in d||l=="checked"&&"defaultChecked"in d||B(t,l,null,u,i);for(l in d)u=d[l],l=="children"?f=u:l=="dangerouslySetInnerHTML"?p=u:l=="value"?w=u:l=="checked"?v=u:c&&typeof u!="function"||y[l]===u||B(t,l,u,y[l],i);if(p)c||_&&(p.__html==_.__html||p.__html==t.innerHTML)||(t.innerHTML=p.__html),e.__k=[];else if(_&&(t.innerHTML=""),ve(e.type=="template"?t.content:t,z(f)?f:[f],e,n,o,h=="foreignObject"?"http://www.w3.org/1999/xhtml":i,r,s,r?r[0]:n.__k&&T(n,0),c,a),r!=null)for(l=r.length;l--;)te(r[l]);c&&h!="textarea"||(l="value",h=="progress"&&w==null?t.removeAttribute("value"):w!=null&&(w!==t[l]||h=="progress"&&!w||h=="option"&&w!=y[l])&&B(t,l,w,y[l],i),l="checked",v!=null&&v!=t[l]&&B(t,l,v,y[l],i))}return t}function oe(t,e,n){try{if(typeof t=="function"){var o=typeof t.__u=="function";o&&t.__u(),o&&e==null||(t.__u=t(e))}else t.current=e}catch(i){b.__e(i,n)}}function we(t,e,n){var o,i;if(b.unmount&&b.unmount(t),(o=t.ref)&&(o.current&&o.current!=t.__e||oe(o,null,e)),(o=t.__c)!=null){if(o.componentWillUnmount)try{o.componentWillUnmount()}catch(r){b.__e(r,e)}o.base=o.__P=null}if(o=t.__k)for(i=0;i<o.length;i++)o[i]&&we(o[i],e,n||typeof t.type!="function");n||te(t.__e),t.__c=t.__=t.__e=void 0}function Be(t,e,n){return this.constructor(t,n)}function Ve(t,e,n){var o,i,r,s;e==document&&(e=document.documentElement),b.__&&b.__(t,e),i=(o=!1)?null:e.__k,r=[],s=[],ne(e,t=e.__k=Re(L,null,[t]),i||U,U,e.namespaceURI,i?null:e.firstChild?I.call(e.childNodes):null,r,i?i.__e:e.firstChild,o,s),ge(r,t,s)}I=R.slice,b={__e:function(t,e,n,o){for(var i,r,s;e=e.__;)if((i=e.__c)&&!i.__)try{if((r=i.constructor)&&r.getDerivedStateFromError!=null&&(i.setState(r.getDerivedStateFromError(t)),s=i.__d),i.componentDidCatch!=null&&(i.componentDidCatch(t,o||{}),s=i.__d),s)return i.__E=i}catch(c){t=c}throw t}},ce=0,j.prototype.setState=function(t,e){var n;n=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=C({},this.state),typeof t=="function"&&(t=t(C({},n),this.props)),t&&C(n,t),t!=null&&this.__v&&(e&&this._sb.push(e),he(this))},j.prototype.forceUpdate=function(t){this.__v&&(this.__e=!0,t&&this.__h.push(t),he(this))},j.prototype.render=L,E=[],ue=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,pe=function(t,e){return t.__v.__b-e.__v.__b},O.__r=0,Y=Math.random().toString(8),D="__d"+Y,A="__a"+Y,fe=/(PointerCapture)$|Capture$/i,X=0,Z=ye(!1),ee=ye(!0);var Ke=0;function m(t,e,n,o,i,r){e||(e={});var s,c,a=e;if("ref"in a)for(c in a={},e)c=="ref"?s=e[c]:a[c]=e[c];var l={type:t,props:a,key:n,ref:s,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:--Ke,__i:-1,__u:0,__source:i,__self:r};if(typeof t=="function"&&(s=t.defaultProps))for(c in s)a[c]===void 0&&(a[c]=s[c]);return b.vnode&&b.vnode(l),l}var M,g,_e,ke,V=0,$e=[],x=b,Pe=x.__b,Se=x.__r,Ce=x.diffed,Ee=x.__c,Te=x.unmount,He=x.__;function ie(t,e){x.__h&&x.__h(g,t,V||e),V=0;var n=g.__H||(g.__H={__:[],__h:[]});return t>=n.__.length&&n.__.push({}),n.__[t]}function F(t){return V=1,Qe(Le,t)}function Qe(t,e,n){var o=ie(M++,2);if(o.t=t,!o.__c&&(o.__=[Le(void 0,e),function(c){var a=o.__N?o.__N[0]:o.__[0],l=o.t(a,c);a!==l&&(o.__N=[l,o.__[1]],o.__c.setState({}))}],o.__c=g,!g.__f)){var i=function(c,a,l){if(!o.__c.__H)return!0;var p=o.__c.__H.__.filter(function(f){return f.__c});if(p.every(function(f){return!f.__N}))return!r||r.call(this,c,a,l);var _=o.__c.props!==c;return p.some(function(f){if(f.__N){var u=f.__[0];f.__=f.__N,f.__N=void 0,u!==f.__[0]&&(_=!0)}}),r&&r.call(this,c,a,l)||_};g.__f=!0;var r=g.shouldComponentUpdate,s=g.componentWillUpdate;g.componentWillUpdate=function(c,a,l){if(this.__e){var p=r;r=void 0,i(c,a,l),r=p}s&&s.call(this,c,a,l)},g.shouldComponentUpdate=i}return o.__N||o.__}function Ne(t,e){var n=ie(M++,3);!x.__s&&Ae(n.__H,e)&&(n.__=t,n.u=e,g.__H.__h.push(n))}function H(t){return V=5,Ge(function(){return{current:t}},[])}function Ge(t,e){var n=ie(M++,7);return Ae(n.__H,e)&&(n.__=t(),n.__H=e,n.__h=t),n.__}function Je(){for(var t;t=$e.shift();){var e=t.__H;if(t.__P&&e)try{e.__h.some(K),e.__h.some(le),e.__h=[]}catch(n){e.__h=[],x.__e(n,t.__v)}}}x.__b=function(t){g=null,Pe&&Pe(t)},x.__=function(t,e){t&&e.__k&&e.__k.__m&&(t.__m=e.__k.__m),He&&He(t,e)},x.__r=function(t){Se&&Se(t),M=0;var e=(g=t.__c).__H;e&&(_e===g?(e.__h=[],g.__h=[],e.__.some(function(n){n.__N&&(n.__=n.__N),n.u=n.__N=void 0})):(e.__h.some(K),e.__h.some(le),e.__h=[],M=0)),_e=g},x.diffed=function(t){Ce&&Ce(t);var e=t.__c;e&&e.__H&&(e.__H.__h.length&&($e.push(e)!==1&&ke===x.requestAnimationFrame||((ke=x.requestAnimationFrame)||Ye)(Je)),e.__H.__.some(function(n){n.u&&(n.__H=n.u),n.u=void 0})),_e=g=null},x.__c=function(t,e){e.some(function(n){try{n.__h.some(K),n.__h=n.__h.filter(function(o){return!o.__||le(o)})}catch(o){e.some(function(i){i.__h&&(i.__h=[])}),e=[],x.__e(o,n.__v)}}),Ee&&Ee(t,e)},x.unmount=function(t){Te&&Te(t);var e,n=t.__c;n&&n.__H&&(n.__H.__.some(function(o){try{K(o)}catch(i){e=i}}),n.__H=void 0,e&&x.__e(e,n.__v))};var qe=typeof requestAnimationFrame=="function";function Ye(t){var e,n=function(){clearTimeout(o),qe&&cancelAnimationFrame(e),setTimeout(t)},o=setTimeout(n,35);qe&&(e=requestAnimationFrame(n))}function K(t){var e=g,n=t.__c;typeof n=="function"&&(t.__c=void 0,n()),g=e}function le(t){var e=g;t.__c=t.__(),g=e}function Ae(t,e){return!t||t.length!==e.length||e.some(function(n,o){return n!==t[o]})}function Le(t,e){return typeof e=="function"?e(t):e}function Xe({pp:t,onTap:e}){return m("div",{class:"rvb-faq-panel",children:[m("p",{class:"rvb-faq-panel-title",children:"Got a question?"}),t.faqs.map(n=>m("button",{class:"rvb-faq-btn",onClick:()=>e(n),children:n.question},n.id))]})}const Me="rvb_session";function Ze(){let t=sessionStorage.getItem(Me);return t||(t=crypto.randomUUID(),sessionStorage.setItem(Me,t)),t}function N(t,e,n,o={}){fetch(`${t}/api/events`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({project_id:Number(e),type:n,session_id:Ze(),...o})}).catch(()=>{})}function Fe({config:t,apiUrl:e,projectId:n}){const o=H(null),i=H(new Set),r=H(null),s=H(null),c=H(!1),[a,l]=F(null),[p,_]=F(null),f=t.pause_points??[];Ne(()=>{const v=o.current;if(!v)return;const y=()=>{const k=v.currentTime,$=r.current;if($&&k>=$.answerEnd){if(N(e,n,"answer_complete",{faq_id:$.faqId}),r.current=null,t.post_answer_behavior==="return_to_pause"){v.pause();const P=f.find(G=>G.id===$.pausePointId)??s.current??null;P&&l(P)}return}if(!$&&!a){for(const P of f)if(!i.current.has(P.id)&&k>=P.timestamp_seconds){i.current.add(P.id),s.current=P,v.pause(),l(P),_(P),N(e,n,"pause_reached");break}}},d=()=>{c.current||(c.current=!0,N(e,n,"view"))},h=()=>{const k=r.current;k&&(N(e,n,"answer_complete",{faq_id:k.faqId}),r.current=null),N(e,n,"video_complete"),i.current.clear(),s.current=null,l(null),_(null)};return v.addEventListener("timeupdate",y),v.addEventListener("canplay",d),v.addEventListener("ended",h),()=>{v.removeEventListener("timeupdate",y),v.removeEventListener("canplay",d),v.removeEventListener("ended",h)}},[a]);function u(v){const y=o.current;if(!y)return;N(e,n,"faq_tap",{faq_id:v.id});let d=v.answer_end_timestamp_seconds??null;if(!d){const k=[...f].sort(($,P)=>$.timestamp_seconds-P.timestamp_seconds).find($=>$.timestamp_seconds>v.answer_timestamp_seconds);d=k?k.timestamp_seconds:1/0}r.current={faqId:v.id,answerEnd:d,pausePointId:(a==null?void 0:a.id)??null},y.currentTime=v.answer_timestamp_seconds,l(null),y.play().catch(()=>{})}function w(){const v=o.current;v&&(l(null),v.play().catch(()=>{}))}return m("div",{class:"rvb-player-container",children:[m("div",{class:"rvb-wrapper",children:[m("video",{ref:o,src:t.video_url,controls:!0,playsinline:!0}),a&&m("button",{class:"rvb-continue-btn",onClick:w,children:"▶ Continue Playing"})]}),p&&m(Xe,{pp:p,onTap:u})]})}const et=()=>m("svg",{viewBox:"0 0 24 24",width:"26",height:"26",fill:"#fff",xmlns:"http://www.w3.org/2000/svg",children:m("path",{d:"M8 5.14v14l11-7-11-7z"})}),Ie=()=>m("svg",{viewBox:"0 0 24 24",width:"18",height:"18",fill:"currentColor",xmlns:"http://www.w3.org/2000/svg",children:m("path",{d:"M18 6L6 18M6 6l12 12",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round",fill:"none"})});function tt({config:t,apiUrl:e,projectId:n}){const[o,i]=F(!1),r=H(0);function s(){r.current+=1,i(!0)}function c(){i(!1)}return m("div",{class:"rvb-chatbot-root",children:[o&&m("div",{class:"rvb-popup",children:[m("div",{class:"rvb-popup-header",children:[m("span",{class:"rvb-popup-title",children:t.title}),m("button",{class:"rvb-popup-close",onClick:c,"aria-label":"Close",children:m(Ie,{})})]}),m("div",{class:"rvb-popup-body",children:m(Fe,{config:t,apiUrl:e,projectId:n},r.current)})]}),m("button",{class:"rvb-launcher",onClick:o?c:s,"aria-label":o?"Close video":"Open video",children:o?m(Ie,{}):m(et,{})})]})}function nt(t){return`
    *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
    :host{display:block;width:100%}

    /* ── Player layout ──────────────────────────────── */
    .rvb-player-container{display:flex;flex-direction:column;width:100%;background:#000}
    .rvb-wrapper{position:relative;width:100%;line-height:0}
    video{width:100%;display:block;max-height:80vh}
    .rvb-loading{width:100%;aspect-ratio:16/9;background:#111}

    /* Continue Playing — top-right overlay on the paused video */
    .rvb-continue-btn{
      position:absolute;top:12px;right:12px;
      background:rgba(0,0,0,0.55);color:#fff;
      border:1px solid rgba(255,255,255,0.4);border-radius:20px;
      padding:7px 14px;font-size:13px;
      font-family:system-ui,sans-serif;
      cursor:pointer;backdrop-filter:blur(4px);
      transition:background .15s,border-color .15s;
      line-height:1
    }
    .rvb-continue-btn:hover{background:rgba(0,0,0,0.75);border-color:rgba(255,255,255,0.7)}
    .rvb-continue-btn:focus-visible{outline:2px solid #fff;outline-offset:2px}

    /* Questions reopen — bottom-right overlay */
    .rvb-reopen-btn{
      position:absolute;bottom:14px;right:14px;
      background:${t};color:#fff;
      border:none;border-radius:6px;
      padding:7px 13px;font-size:13px;
      font-family:system-ui,sans-serif;
      cursor:pointer;opacity:.92;
      transition:opacity .15s
    }
    .rvb-reopen-btn:hover{opacity:1}

    /* ── FAQ panel — below the video ───────────────── */
    .rvb-faq-panel{
      background:#fff;
      border-top:3px solid ${t};
      padding:14px 16px 16px;
      display:flex;flex-direction:column;gap:8px;
      max-height:220px;overflow-y:auto
    }
    .rvb-faq-panel-title{
      color:#444;font-family:system-ui,sans-serif;
      font-size:12px;font-weight:600;
      text-transform:uppercase;letter-spacing:.05em;
      margin-bottom:2px;flex-shrink:0
    }
    .rvb-faq-btn{
      background:${t};color:#fff;
      border:none;border-radius:8px;
      padding:11px 14px;font-size:14px;
      font-family:system-ui,sans-serif;
      cursor:pointer;text-align:left;line-height:1.4;
      transition:opacity .15s;flex-shrink:0
    }
    .rvb-faq-btn:hover{opacity:.88}
    .rvb-faq-btn:focus-visible{outline:3px solid ${t};outline-offset:2px}

    /* ── Chatbot mode ───────────────────────────────── */
    .rvb-chatbot-root{
      position:fixed;bottom:24px;right:24px;
      z-index:2147483647;
      display:flex;flex-direction:column;align-items:flex-end;gap:12px
    }
    .rvb-launcher{
      width:60px;height:60px;
      border-radius:50%;border:none;
      background:${t};
      display:flex;align-items:center;justify-content:center;
      cursor:pointer;
      box-shadow:0 4px 16px rgba(0,0,0,0.28);
      transition:transform .15s,box-shadow .15s;
      flex-shrink:0
    }
    .rvb-launcher:hover{transform:scale(1.06);box-shadow:0 6px 20px rgba(0,0,0,0.34)}
    .rvb-launcher:focus-visible{outline:3px solid #fff;outline-offset:3px}
    .rvb-popup{
      width:360px;max-width:calc(100vw - 32px);
      background:#000;
      border-radius:16px;
      box-shadow:0 8px 32px rgba(0,0,0,0.22);
      overflow:hidden;
      display:flex;flex-direction:column
    }
    .rvb-popup-header{
      display:flex;align-items:center;justify-content:space-between;
      padding:12px 14px 12px 16px;
      background:${t};
      flex-shrink:0
    }
    .rvb-popup-title{
      color:#fff;font-family:system-ui,sans-serif;
      font-size:14px;font-weight:600;
      white-space:nowrap;overflow:hidden;text-overflow:ellipsis;
      margin-right:8px
    }
    .rvb-popup-close{
      background:transparent;border:none;
      color:rgba(255,255,255,0.85);cursor:pointer;
      display:flex;align-items:center;justify-content:center;
      padding:2px;border-radius:4px;flex-shrink:0;
      transition:color .15s
    }
    .rvb-popup-close:hover{color:#fff}
    .rvb-popup-close:focus-visible{outline:2px solid #fff;outline-offset:2px}
    .rvb-popup-body{overflow:hidden}
  `}function rt({projectId:t,apiUrl:e}){const[n,o]=F(null),[i,r]=F(!1);if(Ne(()=>{fetch(`${e}/api/projects/${t}/config`).then(c=>{if(!c.ok)throw new Error("config fetch failed");return c.json()}).then(c=>o(c.data)).catch(()=>r(!0))},[]),i||!n)return null;const s=n.display_mode==="chatbot";return m(L,{children:[m("style",{dangerouslySetInnerHTML:{__html:nt(n.accent_color)}}),s?m(tt,{config:n,apiUrl:e,projectId:t}):m(Fe,{config:n,apiUrl:e,projectId:t})]})}const De=document.querySelectorAll("script[data-project-id]"),Q=De[De.length-1];if(!Q)console.warn('[RewireVideoBot] No <script data-project-id="..."> found.');else{const t=Q.dataset.projectId,e=(Q.dataset.apiUrl||"").replace(/\/$/,""),n=document.createElement("div");Q.insertAdjacentElement("afterend",n);const o=n.attachShadow({mode:"open"}),i=document.createElement("div");o.appendChild(i),Ve(m(rt,{projectId:t,apiUrl:e}),i)}})();
