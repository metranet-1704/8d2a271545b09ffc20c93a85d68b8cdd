(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,5927,(a,b,c)=>{var d=a.r(27142),e={childContextTypes:!0,contextType:!0,contextTypes:!0,defaultProps:!0,displayName:!0,getDefaultProps:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,mixins:!0,propTypes:!0,type:!0},f={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},g={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},h={};function i(a){return d.isMemo(a)?g:h[a.$$typeof]||e}h[d.ForwardRef]={$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},h[d.Memo]=g;var j=Object.defineProperty,k=Object.getOwnPropertyNames,l=Object.getOwnPropertySymbols,m=Object.getOwnPropertyDescriptor,n=Object.getPrototypeOf,o=Object.prototype;b.exports=function a(b,c,d){if("string"!=typeof c){var e=n(c);e&&e!==o&&a(b,e,d);var g=k(c);l&&(g=g.concat(l(c)));for(var h=i(b),p=i(c),q=0;q<g.length;++q){var r=g[q];if(!f[r]&&!(d&&d[r])&&!(p&&p[r])&&!(h&&h[r])){var s=m(c,r);try{j(b,r,s)}catch(a){}}}}return b}},742,(a,b,c)=>{var d="function"==typeof Symbol&&Symbol.for,e=d?Symbol.for("react.element"):60103,f=d?Symbol.for("react.portal"):60106,g=d?Symbol.for("react.fragment"):60107,h=d?Symbol.for("react.strict_mode"):60108,i=d?Symbol.for("react.profiler"):60114,j=d?Symbol.for("react.provider"):60109,k=d?Symbol.for("react.context"):60110,l=d?Symbol.for("react.async_mode"):60111,m=d?Symbol.for("react.concurrent_mode"):60111,n=d?Symbol.for("react.forward_ref"):60112,o=d?Symbol.for("react.suspense"):60113,p=d?Symbol.for("react.suspense_list"):60120,q=d?Symbol.for("react.memo"):60115,r=d?Symbol.for("react.lazy"):60116,s=d?Symbol.for("react.block"):60121,t=d?Symbol.for("react.fundamental"):60117,u=d?Symbol.for("react.responder"):60118,v=d?Symbol.for("react.scope"):60119;function w(a){if("object"==typeof a&&null!==a){var b=a.$$typeof;switch(b){case e:switch(a=a.type){case l:case m:case g:case i:case h:case o:return a;default:switch(a=a&&a.$$typeof){case k:case n:case r:case q:case j:return a;default:return b}}case f:return b}}}function x(a){return w(a)===m}c.AsyncMode=l,c.ConcurrentMode=m,c.ContextConsumer=k,c.ContextProvider=j,c.Element=e,c.ForwardRef=n,c.Fragment=g,c.Lazy=r,c.Memo=q,c.Portal=f,c.Profiler=i,c.StrictMode=h,c.Suspense=o,c.isAsyncMode=function(a){return x(a)||w(a)===l},c.isConcurrentMode=x,c.isContextConsumer=function(a){return w(a)===k},c.isContextProvider=function(a){return w(a)===j},c.isElement=function(a){return"object"==typeof a&&null!==a&&a.$$typeof===e},c.isForwardRef=function(a){return w(a)===n},c.isFragment=function(a){return w(a)===g},c.isLazy=function(a){return w(a)===r},c.isMemo=function(a){return w(a)===q},c.isPortal=function(a){return w(a)===f},c.isProfiler=function(a){return w(a)===i},c.isStrictMode=function(a){return w(a)===h},c.isSuspense=function(a){return w(a)===o},c.isValidElementType=function(a){return"string"==typeof a||"function"==typeof a||a===g||a===m||a===i||a===h||a===o||a===p||"object"==typeof a&&null!==a&&(a.$$typeof===r||a.$$typeof===q||a.$$typeof===j||a.$$typeof===k||a.$$typeof===n||a.$$typeof===t||a.$$typeof===u||a.$$typeof===v||a.$$typeof===s)},c.typeOf=w},27142,(a,b,c)=>{b.exports=a.r(742)},65979,(a,b,c)=>{var d,e=Symbol.for("react.element"),f=Symbol.for("react.portal"),g=Symbol.for("react.fragment"),h=Symbol.for("react.strict_mode"),i=Symbol.for("react.profiler"),j=Symbol.for("react.provider"),k=Symbol.for("react.context"),l=Symbol.for("react.server_context"),m=Symbol.for("react.forward_ref"),n=Symbol.for("react.suspense"),o=Symbol.for("react.suspense_list"),p=Symbol.for("react.memo"),q=Symbol.for("react.lazy"),r=Symbol.for("react.offscreen");function s(a){if("object"==typeof a&&null!==a){var b=a.$$typeof;switch(b){case e:switch(a=a.type){case g:case i:case h:case n:case o:return a;default:switch(a=a&&a.$$typeof){case l:case k:case m:case q:case p:case j:return a;default:return b}}case f:return b}}}d=Symbol.for("react.module.reference"),c.ContextConsumer=k,c.ContextProvider=j,c.Element=e,c.ForwardRef=m,c.Fragment=g,c.Lazy=q,c.Memo=p,c.Portal=f,c.Profiler=i,c.StrictMode=h,c.Suspense=n,c.SuspenseList=o,c.isAsyncMode=function(){return!1},c.isConcurrentMode=function(){return!1},c.isContextConsumer=function(a){return s(a)===k},c.isContextProvider=function(a){return s(a)===j},c.isElement=function(a){return"object"==typeof a&&null!==a&&a.$$typeof===e},c.isForwardRef=function(a){return s(a)===m},c.isFragment=function(a){return s(a)===g},c.isLazy=function(a){return s(a)===q},c.isMemo=function(a){return s(a)===p},c.isPortal=function(a){return s(a)===f},c.isProfiler=function(a){return s(a)===i},c.isStrictMode=function(a){return s(a)===h},c.isSuspense=function(a){return s(a)===n},c.isSuspenseList=function(a){return s(a)===o},c.isValidElementType=function(a){return"string"==typeof a||"function"==typeof a||a===g||a===i||a===h||a===n||a===o||a===r||"object"==typeof a&&null!==a&&(a.$$typeof===q||a.$$typeof===p||a.$$typeof===j||a.$$typeof===k||a.$$typeof===m||a.$$typeof===d||void 0!==a.getModuleId)||!1},c.typeOf=s},87683,(a,b,c)=>{b.exports=a.r(65979)},30729,a=>{var b,c,d,e,f,g=a.i(67558),h=a.i(37145),i=a.i(36054),j=a.i(30198),k=a.i(53893),l=a.i(16986),m=a.i(71754),n=a.i(55388),o=a.i(97354),p=a.i(5124);a.i(29863);var q=a.i(99428),r=a.i(46312),s=a.i(17874);let t=({onClick:a,active:b,index:c})=>(0,g.jsx)("li",{children:b?(0,g.jsx)(s.f,{className:"w-6 h-6 text-white cursor-pointer",onClick:a}):(0,g.jsx)(s.f,{className:"w-6 h-6 text-gray-600 cursor-pointer",onClick:a})}),u=()=>(0,g.jsx)("div",{className:"my-10 bg-black",children:(0,g.jsx)(q.default,{arrows:!1,autoPlay:!0,autoPlaySpeed:3e3,infinite:!0,responsive:{superLargeDesktop:{breakpoint:{max:4e3,min:3e3},items:5,slidesToSlide:5},desktop:{breakpoint:{max:3e3,min:1024},items:5,slidesToSlide:5},tablet:{breakpoint:{max:1024,min:464},items:3,slidesToSlide:3},mobile:{breakpoint:{max:464,min:0},items:2,slidesToSlide:2}},showDots:!0,customDot:(0,g.jsx)(t,{}),dotListClass:"",className:"pb-8",children:[{img:"https://cdn.jsdelivr.net/gh/jyumino/assets@main/uca/images/webp/eno-1-655ef14e98e1c.webp",name:"Trisno Heriyanto",job_title:"Editor In Chief"},{img:"https://cdn.jsdelivr.net/gh/jyumino/assets@main/uca/images/webp/tyo-1-655ef14ea4050.webp",name:"Susetyo Dwi Prihadi",job_title:"Vice Editor In Chief"},{img:"https://cdn.jsdelivr.net/gh/jyumino/assets@main/uca/images/webp/hani-655b14967ee8a.webp",name:"Hani Nur Fajrina",job_title:"Editor"},{img:"https://cdn.jsdelivr.net/gh/jyumino/assets@main/uca/images/webp/faisal-655b149491405.webp",name:"M. Faisal Hadi Putra",job_title:"Editor"},{img:"https://cdn.jsdelivr.net/gh/jyumino/assets@main/uca/images/webp/bagja-655b14922d0d2.webp",name:"Bagja Pratama",job_title:"Editor"},{img:"https://cdn.jsdelivr.net/gh/jyumino/assets@main/uca/images/webp/vina-655b148f5bd57.webp",name:"Vina Insyani",job_title:"Editor"},{img:"https://cdn.jsdelivr.net/gh/jyumino/assets@main/uca/images/webp/brian-1-655ef18214513.webp",name:"Brian Priambudi",job_title:"Editor"}].map(a=>(0,g.jsx)("div",{className:"mx-2 bg-white dark:bg-gray-700 lg:bg-transparent shadow-md lg:shadow-none rounded-xl h-auto lg:h-[300px]",children:(0,g.jsxs)("div",{className:"bg-black",children:[(0,g.jsx)(r.default,{src:a.img,alt:a.name,width:240,height:240,className:"object-cover object-top h-[240px] lg:h-[230px] my-auto rounded-md justify-self-center"}),(0,g.jsx)("h2",{className:"px-3 text-base font-semibold leading-6 text-[#e079b5] dark:text-gray-200",children:a.name}),(0,g.jsx)("h2",{className:"px-3 text-base font-semibold leading-6 text-white dark:text-gray-200",children:a.job_title})]})},a.name))})});var v=a.i(59937),w=function(){function a(a){var b=this;this._insertTag=function(a){var c;c=0===b.tags.length?b.insertionPoint?b.insertionPoint.nextSibling:b.prepend?b.container.firstChild:b.before:b.tags[b.tags.length-1].nextSibling,b.container.insertBefore(a,c),b.tags.push(a)},this.isSpeedy=void 0===a.speedy||a.speedy,this.tags=[],this.ctr=0,this.nonce=a.nonce,this.key=a.key,this.container=a.container,this.prepend=a.prepend,this.insertionPoint=a.insertionPoint,this.before=null}var b=a.prototype;return b.hydrate=function(a){a.forEach(this._insertTag)},b.insert=function(a){this.ctr%(this.isSpeedy?65e3:1)==0&&this._insertTag(((b=document.createElement("style")).setAttribute("data-emotion",this.key),void 0!==this.nonce&&b.setAttribute("nonce",this.nonce),b.appendChild(document.createTextNode("")),b.setAttribute("data-s",""),b));var b,c=this.tags[this.tags.length-1];if(this.isSpeedy){var d=function(a){if(a.sheet)return a.sheet;for(var b=0;b<document.styleSheets.length;b++)if(document.styleSheets[b].ownerNode===a)return document.styleSheets[b]}(c);try{d.insertRule(a,d.cssRules.length)}catch(a){}}else c.appendChild(document.createTextNode(a));this.ctr++},b.flush=function(){this.tags.forEach(function(a){var b;return null==(b=a.parentNode)?void 0:b.removeChild(a)}),this.tags=[],this.ctr=0},a}(),x=Math.abs,y=String.fromCharCode,z=Object.assign;function A(a,b,c){return a.replace(b,c)}function B(a,b){return a.indexOf(b)}function C(a,b){return 0|a.charCodeAt(b)}function D(a,b,c){return a.slice(b,c)}function E(a){return a.length}function F(a,b){return b.push(a),a}var G=1,H=1,I=0,J=0,K=0,L="";function M(a,b,c,d,e,f,g){return{value:a,root:b,parent:c,type:d,props:e,children:f,line:G,column:H,length:g,return:""}}function N(a,b){return z(M("",null,null,"",null,null,0),a,{length:-a.length},b)}function O(){return K=J<I?C(L,J++):0,H++,10===K&&(H=1,G++),K}function P(){return C(L,J)}function Q(a){switch(a){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function R(a){return G=H=1,I=E(L=a),J=0,[]}function S(a){var b,c;return(b=J-1,c=function a(b){for(;O();)switch(K){case b:return J;case 34:case 39:34!==b&&39!==b&&a(K);break;case 40:41===b&&a(b);break;case 92:O()}return J}(91===a?a+2:40===a?a+1:a),D(L,b,c)).trim()}var T="-ms-",U="-moz-",V="-webkit-",W="comm",X="rule",Y="decl",Z="@keyframes";function $(a,b){for(var c="",d=a.length,e=0;e<d;e++)c+=b(a[e],e,a,b)||"";return c}function _(a,b,c,d){switch(a.type){case"@layer":if(a.children.length)break;case"@import":case Y:return a.return=a.return||a.value;case W:return"";case Z:return a.return=a.value+"{"+$(a.children,d)+"}";case X:a.value=a.props.join(",")}return E(c=$(a.children,d))?a.return=a.value+"{"+c+"}":""}function aa(a,b,c,d,e,f,g,h,i,j,k){for(var l=e-1,m=0===e?f:[""],n=m.length,o=0,p=0,q=0;o<d;++o)for(var r=0,s=D(a,l+1,l=x(p=g[o])),t=a;r<n;++r)(t=(p>0?m[r]+" "+s:A(s,/&\f/g,m[r])).trim())&&(i[q++]=t);return M(a,b,c,0===e?X:h,i,j,k)}function ab(a,b,c,d){return M(a,b,c,Y,D(a,0,d),D(a,d+1,-1),d)}var ac=function(a,b,c){for(var d=0,e=0;d=e,e=P(),38===d&&12===e&&(b[c]=1),!Q(e);)O();return D(L,a,J)},ad=function(a,b){var c=-1,d=44;do switch(Q(d)){case 0:38===d&&12===P()&&(b[c]=1),a[c]+=ac(J-1,b,c);break;case 2:a[c]+=S(d);break;case 4:if(44===d){a[++c]=58===P()?"&\f":"",b[c]=a[c].length;break}default:a[c]+=y(d)}while(d=O())return a},ae=function(a,b){var c;return c=ad(R(a),b),L="",c},af=new WeakMap,ag=function(a){if("rule"===a.type&&a.parent&&!(a.length<1)){for(var b=a.value,c=a.parent,d=a.column===c.column&&a.line===c.line;"rule"!==c.type;)if(!(c=c.parent))return;if((1!==a.props.length||58===b.charCodeAt(0)||af.get(c))&&!d){af.set(a,!0);for(var e=[],f=ae(b,e),g=c.props,h=0,i=0;h<f.length;h++)for(var j=0;j<g.length;j++,i++)a.props[i]=e[h]?f[h].replace(/&\f/g,g[j]):g[j]+" "+f[h]}}},ah=function(a){if("decl"===a.type){var b=a.value;108===b.charCodeAt(0)&&98===b.charCodeAt(2)&&(a.return="",a.value="")}},ai=[function(a,b,c,d){if(a.length>-1&&!a.return)switch(a.type){case Y:a.return=function a(b,c){switch(45^C(b,0)?(((c<<2^C(b,0))<<2^C(b,1))<<2^C(b,2))<<2^C(b,3):0){case 5103:return V+"print-"+b+b;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 6391:case 5879:case 5623:case 6135:case 4599:case 4855:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:return V+b+b;case 5349:case 4246:case 4810:case 6968:case 2756:return V+b+U+b+T+b+b;case 6828:case 4268:return V+b+T+b+b;case 6165:return V+b+T+"flex-"+b+b;case 5187:return V+b+A(b,/(\w+).+(:[^]+)/,V+"box-$1$2"+T+"flex-$1$2")+b;case 5443:return V+b+T+"flex-item-"+A(b,/flex-|-self/,"")+b;case 4675:return V+b+T+"flex-line-pack"+A(b,/align-content|flex-|-self/,"")+b;case 5548:return V+b+T+A(b,"shrink","negative")+b;case 5292:return V+b+T+A(b,"basis","preferred-size")+b;case 6060:return V+"box-"+A(b,"-grow","")+V+b+T+A(b,"grow","positive")+b;case 4554:return V+A(b,/([^-])(transform)/g,"$1"+V+"$2")+b;case 6187:return A(A(A(b,/(zoom-|grab)/,V+"$1"),/(image-set)/,V+"$1"),b,"")+b;case 5495:case 3959:return A(b,/(image-set\([^]*)/,V+"$1$`$1");case 4968:return A(A(b,/(.+:)(flex-)?(.*)/,V+"box-pack:$3"+T+"flex-pack:$3"),/s.+-b[^;]+/,"justify")+V+b+b;case 4095:case 3583:case 4068:case 2532:return A(b,/(.+)-inline(.+)/,V+"$1$2")+b;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(E(b)-1-c>6)switch(C(b,c+1)){case 109:if(45!==C(b,c+4))break;case 102:return A(b,/(.+:)(.+)-([^]+)/,"$1"+V+"$2-$3$1"+U+(108==C(b,c+3)?"$3":"$2-$3"))+b;case 115:return~B(b,"stretch")?a(A(b,"stretch","fill-available"),c)+b:b}break;case 4949:if(115!==C(b,c+1))break;case 6444:switch(C(b,E(b)-3-(~B(b,"!important")&&10))){case 107:return A(b,":",":"+V)+b;case 101:return A(b,/(.+:)([^;!]+)(;|!.+)?/,"$1"+V+(45===C(b,14)?"inline-":"")+"box$3$1"+V+"$2$3$1"+T+"$2box$3")+b}break;case 5936:switch(C(b,c+11)){case 114:return V+b+T+A(b,/[svh]\w+-[tblr]{2}/,"tb")+b;case 108:return V+b+T+A(b,/[svh]\w+-[tblr]{2}/,"tb-rl")+b;case 45:return V+b+T+A(b,/[svh]\w+-[tblr]{2}/,"lr")+b}return V+b+T+b+b}return b}(a.value,a.length);break;case Z:return $([N(a,{value:A(a.value,"@","@"+V)})],d);case X:if(a.length){var e,f;return e=a.props,f=function(b){var c;switch(c=b,(c=/(::plac\w+|:read-\w+)/.exec(c))?c[0]:c){case":read-only":case":read-write":return $([N(a,{props:[A(b,/:(read-\w+)/,":"+U+"$1")]})],d);case"::placeholder":return $([N(a,{props:[A(b,/:(plac\w+)/,":"+V+"input-$1")]}),N(a,{props:[A(b,/:(plac\w+)/,":"+U+"$1")]}),N(a,{props:[A(b,/:(plac\w+)/,T+"input-$1")]})],d)}return""},e.map(f).join("")}}}];function aj(a,b,c){var d="";return c.split(" ").forEach(function(c){void 0!==a[c]?b.push(a[c]+";"):c&&(d+=c+" ")}),d}a.i(5927);var ak=function(a,b,c){var d=a.key+"-"+b.name;!1===c&&void 0===a.registered[d]&&(a.registered[d]=b.styles)},al=function(a,b,c){ak(a,b,c);var d=a.key+"-"+b.name;if(void 0===a.inserted[b.name]){var e=b;do a.insert(b===e?"."+d:"",e,a.sheet,!0),e=e.next;while(void 0!==e)}},am={animationIterationCount:1,aspectRatio:1,borderImageOutset:1,borderImageSlice:1,borderImageWidth:1,boxFlex:1,boxFlexGroup:1,boxOrdinalGroup:1,columnCount:1,columns:1,flex:1,flexGrow:1,flexPositive:1,flexShrink:1,flexNegative:1,flexOrder:1,gridRow:1,gridRowEnd:1,gridRowSpan:1,gridRowStart:1,gridColumn:1,gridColumnEnd:1,gridColumnSpan:1,gridColumnStart:1,msGridRow:1,msGridRowSpan:1,msGridColumn:1,msGridColumnSpan:1,fontWeight:1,lineHeight:1,opacity:1,order:1,orphans:1,scale:1,tabSize:1,widows:1,zIndex:1,zoom:1,WebkitLineClamp:1,fillOpacity:1,floodOpacity:1,stopOpacity:1,strokeDasharray:1,strokeDashoffset:1,strokeMiterlimit:1,strokeOpacity:1,strokeWidth:1},an=/[A-Z]|^ms/g,ao=/_EMO_([^_]+?)_([^]*?)_EMO_/g,ap=function(a){return 45===a.charCodeAt(1)},aq=function(a){return null!=a&&"boolean"!=typeof a},ar=(b=function(a){return ap(a)?a:a.replace(an,"-$&").toLowerCase()},c=Object.create(null),function(a){return void 0===c[a]&&(c[a]=b(a)),c[a]}),as=function(a,b){switch(a){case"animation":case"animationName":if("string"==typeof b)return b.replace(ao,function(a,b,c){return f={name:b,styles:c,next:f},b})}return 1===am[a]||ap(a)||"number"!=typeof b||0===b?b:b+"px"};function at(a,b,c){if(null==c)return"";if(void 0!==c.__emotion_styles)return c;switch(typeof c){case"boolean":return"";case"object":if(1===c.anim)return f={name:c.name,styles:c.styles,next:f},c.name;if(void 0!==c.styles){var d=c.next;if(void 0!==d)for(;void 0!==d;)f={name:d.name,styles:d.styles,next:f},d=d.next;return c.styles+";"}return function(a,b,c){var d="";if(Array.isArray(c))for(var e=0;e<c.length;e++)d+=at(a,b,c[e])+";";else for(var f in c){var g=c[f];if("object"!=typeof g)null!=b&&void 0!==b[g]?d+=f+"{"+b[g]+"}":aq(g)&&(d+=ar(f)+":"+as(f,g)+";");else if(Array.isArray(g)&&"string"==typeof g[0]&&(null==b||void 0===b[g[0]]))for(var h=0;h<g.length;h++)aq(g[h])&&(d+=ar(f)+":"+as(f,g[h])+";");else{var i=at(a,b,g);switch(f){case"animation":case"animationName":d+=ar(f)+":"+i+";";break;default:d+=f+"{"+i+"}"}}}return d}(a,b,c);case"function":if(void 0!==a){var e=f,g=c(a);return f=e,at(a,b,g)}}if(null==b)return c;var h=b[c];return void 0!==h?h:c}var au=/label:\s*([^\s;{]+)\s*(;|$)/g;function av(a,b,c){if(1===a.length&&"object"==typeof a[0]&&null!==a[0]&&void 0!==a[0].styles)return a[0];var d,e=!0,g="";f=void 0;var h=a[0];null==h||void 0===h.raw?(e=!1,g+=at(c,b,h)):g+=h[0];for(var i=1;i<a.length;i++)g+=at(c,b,a[i]),e&&(g+=h[i]);au.lastIndex=0;for(var j="";null!==(d=au.exec(g));)j+="-"+d[1];return{name:function(a){for(var b,c=0,d=0,e=a.length;e>=4;++d,e-=4)b=(65535&(b=255&a.charCodeAt(d)|(255&a.charCodeAt(++d))<<8|(255&a.charCodeAt(++d))<<16|(255&a.charCodeAt(++d))<<24))*0x5bd1e995+((b>>>16)*59797<<16),b^=b>>>24,c=(65535&b)*0x5bd1e995+((b>>>16)*59797<<16)^(65535&c)*0x5bd1e995+((c>>>16)*59797<<16);switch(e){case 3:c^=(255&a.charCodeAt(d+2))<<16;case 2:c^=(255&a.charCodeAt(d+1))<<8;case 1:c^=255&a.charCodeAt(d),c=(65535&c)*0x5bd1e995+((c>>>16)*59797<<16)}return c^=c>>>13,(((c=(65535&c)*0x5bd1e995+((c>>>16)*59797<<16))^c>>>15)>>>0).toString(36)}(g)+j,styles:g,next:f}}var aw=!!h.useInsertionEffect&&h.useInsertionEffect,ax=aw||function(a){return a()};aw||h.useLayoutEffect;var ay=h.createContext("u">typeof HTMLElement?function(a){var b,c,d,e,f,g=a.key;if("css"===g){var h=document.querySelectorAll("style[data-emotion]:not([data-s])");Array.prototype.forEach.call(h,function(a){-1!==a.getAttribute("data-emotion").indexOf(" ")&&(document.head.appendChild(a),a.setAttribute("data-s",""))})}var i=a.stylisPlugins||ai,j={},k=[];e=a.container||document.head,Array.prototype.forEach.call(document.querySelectorAll('style[data-emotion^="'+g+' "]'),function(a){for(var b=a.getAttribute("data-emotion").split(" "),c=1;c<b.length;c++)j[b[c]]=!0;k.push(a)});var l=(c=(b=[ag,ah].concat(i,[_,(d=function(a){f.insert(a)},function(a){!a.root&&(a=a.return)&&d(a)})])).length,function(a,d,e,f){for(var g="",h=0;h<c;h++)g+=b[h](a,d,e,f)||"";return g}),m=function(a){var b,c;return $((c=function a(b,c,d,e,f,g,h,i,j){for(var k,l=0,m=0,n=h,o=0,p=0,q=0,r=1,s=1,t=1,u=0,v="",w=f,x=g,z=e,I=v;s;)switch(q=u,u=O()){case 40:if(108!=q&&58==C(I,n-1)){-1!=B(I+=A(S(u),"&","&\f"),"&\f")&&(t=-1);break}case 34:case 39:case 91:I+=S(u);break;case 9:case 10:case 13:case 32:I+=function(a){for(;(K=P())&&K<33;)O();return Q(a)>2||Q(K)>3?"":" "}(q);break;case 92:I+=function(a,b){for(var c;--b&&O()&&!(K<48)&&!(K>102)&&(!(K>57)||!(K<65))&&(!(K>70)||!(K<97)););return c=J+(b<6&&32==P()&&32==O()),D(L,a,c)}(J-1,7);continue;case 47:switch(P()){case 42:case 47:F((k=function(a,b){for(;O()&&a+K!==57&&(a+K!==84||47!==P()););return"/*"+D(L,b,J-1)+"*"+y(47===a?a:O())}(O(),J),M(k,c,d,W,y(K),D(k,2,-2),0)),j);break;default:I+="/"}break;case 123*r:i[l++]=E(I)*t;case 125*r:case 59:case 0:switch(u){case 0:case 125:s=0;case 59+m:-1==t&&(I=A(I,/\f/g,"")),p>0&&E(I)-n&&F(p>32?ab(I+";",e,d,n-1):ab(A(I," ","")+";",e,d,n-2),j);break;case 59:I+=";";default:if(F(z=aa(I,c,d,l,m,f,i,v,w=[],x=[],n),g),123===u)if(0===m)a(I,c,z,z,w,g,n,i,x);else switch(99===o&&110===C(I,3)?100:o){case 100:case 108:case 109:case 115:a(b,z,z,e&&F(aa(b,z,z,0,0,f,i,v,f,w=[],n),x),f,x,n,i,e?w:x);break;default:a(I,z,z,z,[""],x,0,i,x)}}l=m=p=0,r=t=1,v=I="",n=h;break;case 58:n=1+E(I),p=q;default:if(r<1){if(123==u)--r;else if(125==u&&0==r++&&125==(K=J>0?C(L,--J):0,H--,10===K&&(H=1,G--),K))continue}switch(I+=y(u),u*r){case 38:t=m>0?1:(I+="\f",-1);break;case 44:i[l++]=(E(I)-1)*t,t=1;break;case 64:45===P()&&(I+=S(O())),o=P(),m=n=E(v=I+=function(a){for(;!Q(P());)O();return D(L,a,J)}(J)),u++;break;case 45:45===q&&2==E(I)&&(r=0)}}return g}("",null,null,null,[""],b=R(b=a),0,[0],b),L="",c),l)},n={key:g,sheet:new w({key:g,container:e,nonce:a.nonce,speedy:a.speedy,prepend:a.prepend,insertionPoint:a.insertionPoint}),nonce:a.nonce,inserted:j,registered:{},insert:function(a,b,c,d){f=c,m(a?a+"{"+b.styles+"}":b.styles),d&&(n.inserted[b.name]=!0)}};return n.sheet.hydrate(k),n}({key:"css"}):null);ay.Provider;var az=function(a){return(0,h.forwardRef)(function(b,c){return a(b,(0,h.useContext)(ay),c)})},aA=h.createContext({}),aB={}.hasOwnProperty,aC="__EMOTION_TYPE_PLEASE_DO_NOT_USE__",aD=function(a,b){var c={};for(var d in b)aB.call(b,d)&&(c[d]=b[d]);return c[aC]=a,c},aE=function(a){var b=a.cache,c=a.serialized,d=a.isStringTag;return ak(b,c,d),ax(function(){return al(b,c,d)}),null},aF=az(function(a,b,c){var d=a.css;"string"==typeof d&&void 0!==b.registered[d]&&(d=b.registered[d]);var e=a[aC],f=[d],g="";"string"==typeof a.className?g=aj(b.registered,f,a.className):null!=a.className&&(g=a.className+" ");var i=av(f,void 0,h.useContext(aA));g+=b.key+"-"+i.name;var j={};for(var k in a)aB.call(a,k)&&"css"!==k&&k!==aC&&(j[k]=a[k]);return j.className=g,c&&(j.ref=c),h.createElement(h.Fragment,null,h.createElement(aE,{cache:b,serialized:i,isStringTag:"string"==typeof e}),h.createElement(e,j))}),aG=g.Fragment,aH=function(a,b,c){return aB.call(b,"css")?g.jsx(aF,aD(a,b),c):g.jsx(a,b,c)},aI=function(a,b){var c=arguments;if(null==b||!aB.call(b,"css"))return h.createElement.apply(void 0,c);var d=c.length,e=Array(d);e[0]=aF,e[1]=aD(a,b);for(var f=2;f<d;f++)e[f]=c[f];return h.createElement.apply(null,e)};function aJ(){for(var a=arguments.length,b=Array(a),c=0;c<a;c++)b[c]=arguments[c];return av(b)}function aK(){var a=aJ.apply(void 0,arguments),b="animation-"+a.name;return{name:b,styles:"@keyframes "+b+"{"+a.styles+"}",anim:1,toString:function(){return"_EMO_"+this.name+"_"+this.styles+"_EMO_"}}}d=aI||(aI={}),e||(e=d.JSX||(d.JSX={}));var aL=function a(b){for(var c=b.length,d=0,e="";d<c;d++){var f=b[d];if(null!=f){var g=void 0;switch(typeof f){case"boolean":break;case"object":if(Array.isArray(f))g=a(f);else for(var h in g="",f)f[h]&&h&&(g&&(g+=" "),g+=h);break;default:g=f}g&&(e&&(e+=" "),e+=g)}}return e},aM=function(a){var b=a.cache,c=a.serializedArr;return ax(function(){for(var a=0;a<c.length;a++)al(b,c[a],!1)}),null},aN=az(function(a,b){var c=!1,d=[],e=function(){for(var a=arguments.length,c=Array(a),e=0;e<a;e++)c[e]=arguments[e];var f=av(c,b.registered);return d.push(f),ak(b,f,!1),b.key+"-"+f.name},f={css:e,cx:function(){for(var a,c,d,f,g=arguments.length,h=Array(g),i=0;i<g;i++)h[i]=arguments[i];return a=b.registered,f=aj(a,d=[],c=aL(h)),d.length<2?c:f+e(d)},theme:h.useContext(aA)},g=a.children(f);return c=!0,h.createElement(h.Fragment,null,h.createElement(aM,{cache:b,serializedArr:d}),g)}),aO=h,aP=Object.defineProperty,aQ=(a,b,c)=>{let d;return(d="symbol"!=typeof b?b+"":b)in a?aP(a,d,{enumerable:!0,configurable:!0,writable:!0,value:c}):a[d]=c},aR=new Map,aS=new WeakMap,aT=0,aU=void 0;function aV(a,b,c={},d=aU){if(void 0===window.IntersectionObserver&&void 0!==d){let e=a.getBoundingClientRect();return b(d,{isIntersecting:d,target:a,intersectionRatio:"number"==typeof c.threshold?c.threshold:0,time:0,boundingClientRect:e,intersectionRect:e,rootBounds:e}),()=>{}}let{id:e,observer:f,elements:g}=function(a){let b=Object.keys(a).sort().filter(b=>void 0!==a[b]).map(b=>{var c;return`${b}_${"root"===b?!(c=a.root)?"0":(aS.has(c)||(aT+=1,aS.set(c,aT.toString())),aS.get(c)):a[b]}`}).toString(),c=aR.get(b);if(!c){let d,e=new Map,f=new IntersectionObserver(b=>{b.forEach(b=>{var c;let f=b.isIntersecting&&d.some(a=>b.intersectionRatio>=a);a.trackVisibility&&void 0===b.isVisible&&(b.isVisible=f),null==(c=e.get(b.target))||c.forEach(a=>{a(f,b)})})},a);d=f.thresholds||(Array.isArray(a.threshold)?a.threshold:[a.threshold||0]),c={id:b,observer:f,elements:e},aR.set(b,c)}return c}(c),h=g.get(a)||[];return g.has(a)||g.set(a,h),h.push(b),f.observe(a),function(){h.splice(h.indexOf(b),1),0===h.length&&(g.delete(a),f.unobserve(a)),0===g.size&&(f.disconnect(),aR.delete(e))}}var aW=class extends aO.Component{constructor(a){super(a),aQ(this,"node",null),aQ(this,"_unobserveCb",null),aQ(this,"handleNode",a=>{this.node&&(this.unobserve(),a||this.props.triggerOnce||this.props.skip||this.setState({inView:!!this.props.initialInView,entry:void 0})),this.node=a||null,this.observeNode()}),aQ(this,"handleChange",(a,b)=>{a&&this.props.triggerOnce&&this.unobserve(),"function"==typeof this.props.children&&this.setState({inView:a,entry:b}),this.props.onChange&&this.props.onChange(a,b)}),this.state={inView:!!a.initialInView,entry:void 0}}componentDidMount(){this.unobserve(),this.observeNode()}componentDidUpdate(a){(a.rootMargin!==this.props.rootMargin||a.root!==this.props.root||a.threshold!==this.props.threshold||a.skip!==this.props.skip||a.trackVisibility!==this.props.trackVisibility||a.delay!==this.props.delay)&&(this.unobserve(),this.observeNode())}componentWillUnmount(){this.unobserve()}observeNode(){if(!this.node||this.props.skip)return;let{threshold:a,root:b,rootMargin:c,trackVisibility:d,delay:e,fallbackInView:f}=this.props;this._unobserveCb=aV(this.node,this.handleChange,{threshold:a,root:b,rootMargin:c,trackVisibility:d,delay:e},f)}unobserve(){this._unobserveCb&&(this._unobserveCb(),this._unobserveCb=null)}render(){let{children:a}=this.props;if("function"==typeof a){let{inView:b,entry:c}=this.state;return a({inView:b,entry:c,ref:this.handleNode})}let{as:b,triggerOnce:c,threshold:d,root:e,rootMargin:f,onChange:g,skip:h,trackVisibility:i,delay:j,initialInView:k,fallbackInView:l,...m}=this.props;return aO.createElement(b||"div",{ref:this.handleNode,...m},a)}};function aX({threshold:a,delay:b,trackVisibility:c,rootMargin:d,root:e,triggerOnce:f,skip:g,initialInView:h,fallbackInView:i,onChange:j}={}){var k;let[l,m]=aO.useState(null),n=aO.useRef(),[o,p]=aO.useState({inView:!!h,entry:void 0});n.current=j,aO.useEffect(()=>{let h;if(!g&&l)return h=aV(l,(a,b)=>{p({inView:a,entry:b}),n.current&&n.current(a,b),b.isIntersecting&&f&&h&&(h(),h=void 0)},{root:e,rootMargin:d,threshold:a,trackVisibility:c,delay:b},i),()=>{h&&h()}},[Array.isArray(a)?a.toString():a,l,e,d,f,g,c,i,b]);let q=null==(k=o.entry)?void 0:k.target,r=aO.useRef();l||!q||f||g||r.current===q||(r.current=q,p({inView:!!h,entry:void 0}));let s=[m,o.inView,o.entry];return s.ref=s[0],s.inView=s[1],s.entry=s[2],s}var aY=a.i(87683);aK`
  from,
  20%,
  53%,
  to {
    animation-timing-function: cubic-bezier(0.215, 0.61, 0.355, 1);
    transform: translate3d(0, 0, 0);
  }

  40%,
  43% {
    animation-timing-function: cubic-bezier(0.755, 0.05, 0.855, 0.06);
    transform: translate3d(0, -30px, 0) scaleY(1.1);
  }

  70% {
    animation-timing-function: cubic-bezier(0.755, 0.05, 0.855, 0.06);
    transform: translate3d(0, -15px, 0) scaleY(1.05);
  }

  80% {
    transition-timing-function: cubic-bezier(0.215, 0.61, 0.355, 1);
    transform: translate3d(0, 0, 0) scaleY(0.95);
  }

  90% {
    transform: translate3d(0, -4px, 0) scaleY(1.02);
  }
`,aK`
  from,
  50%,
  to {
    opacity: 1;
  }

  25%,
  75% {
    opacity: 0;
  }
`,aK`
  0% {
    transform: translateX(0);
  }

  6.5% {
    transform: translateX(-6px) rotateY(-9deg);
  }

  18.5% {
    transform: translateX(5px) rotateY(7deg);
  }

  31.5% {
    transform: translateX(-3px) rotateY(-5deg);
  }

  43.5% {
    transform: translateX(2px) rotateY(3deg);
  }

  50% {
    transform: translateX(0);
  }
`,aK`
  0% {
    transform: scale(1);
  }

  14% {
    transform: scale(1.3);
  }

  28% {
    transform: scale(1);
  }

  42% {
    transform: scale(1.3);
  }

  70% {
    transform: scale(1);
  }
`,aK`
  from,
  11.1%,
  to {
    transform: translate3d(0, 0, 0);
  }

  22.2% {
    transform: skewX(-12.5deg) skewY(-12.5deg);
  }

  33.3% {
    transform: skewX(6.25deg) skewY(6.25deg);
  }

  44.4% {
    transform: skewX(-3.125deg) skewY(-3.125deg);
  }

  55.5% {
    transform: skewX(1.5625deg) skewY(1.5625deg);
  }

  66.6% {
    transform: skewX(-0.78125deg) skewY(-0.78125deg);
  }

  77.7% {
    transform: skewX(0.390625deg) skewY(0.390625deg);
  }

  88.8% {
    transform: skewX(-0.1953125deg) skewY(-0.1953125deg);
  }
`,aK`
  from {
    transform: scale3d(1, 1, 1);
  }

  50% {
    transform: scale3d(1.05, 1.05, 1.05);
  }

  to {
    transform: scale3d(1, 1, 1);
  }
`,aK`
  from {
    transform: scale3d(1, 1, 1);
  }

  30% {
    transform: scale3d(1.25, 0.75, 1);
  }

  40% {
    transform: scale3d(0.75, 1.25, 1);
  }

  50% {
    transform: scale3d(1.15, 0.85, 1);
  }

  65% {
    transform: scale3d(0.95, 1.05, 1);
  }

  75% {
    transform: scale3d(1.05, 0.95, 1);
  }

  to {
    transform: scale3d(1, 1, 1);
  }
`,aK`
  from,
  to {
    transform: translate3d(0, 0, 0);
  }

  10%,
  30%,
  50%,
  70%,
  90% {
    transform: translate3d(-10px, 0, 0);
  }

  20%,
  40%,
  60%,
  80% {
    transform: translate3d(10px, 0, 0);
  }
`,aK`
  from,
  to {
    transform: translate3d(0, 0, 0);
  }

  10%,
  30%,
  50%,
  70%,
  90% {
    transform: translate3d(-10px, 0, 0);
  }

  20%,
  40%,
  60%,
  80% {
    transform: translate3d(10px, 0, 0);
  }
`,aK`
  from,
  to {
    transform: translate3d(0, 0, 0);
  }

  10%,
  30%,
  50%,
  70%,
  90% {
    transform: translate3d(0, -10px, 0);
  }

  20%,
  40%,
  60%,
  80% {
    transform: translate3d(0, 10px, 0);
  }
`,aK`
  20% {
    transform: rotate3d(0, 0, 1, 15deg);
  }

  40% {
    transform: rotate3d(0, 0, 1, -10deg);
  }

  60% {
    transform: rotate3d(0, 0, 1, 5deg);
  }

  80% {
    transform: rotate3d(0, 0, 1, -5deg);
  }

  to {
    transform: rotate3d(0, 0, 1, 0deg);
  }
`,aK`
  from {
    transform: scale3d(1, 1, 1);
  }

  10%,
  20% {
    transform: scale3d(0.9, 0.9, 0.9) rotate3d(0, 0, 1, -3deg);
  }

  30%,
  50%,
  70%,
  90% {
    transform: scale3d(1.1, 1.1, 1.1) rotate3d(0, 0, 1, 3deg);
  }

  40%,
  60%,
  80% {
    transform: scale3d(1.1, 1.1, 1.1) rotate3d(0, 0, 1, -3deg);
  }

  to {
    transform: scale3d(1, 1, 1);
  }
`,aK`
  from {
    transform: translate3d(0, 0, 0);
  }

  15% {
    transform: translate3d(-25%, 0, 0) rotate3d(0, 0, 1, -5deg);
  }

  30% {
    transform: translate3d(20%, 0, 0) rotate3d(0, 0, 1, 3deg);
  }

  45% {
    transform: translate3d(-15%, 0, 0) rotate3d(0, 0, 1, -3deg);
  }

  60% {
    transform: translate3d(10%, 0, 0) rotate3d(0, 0, 1, 2deg);
  }

  75% {
    transform: translate3d(-5%, 0, 0) rotate3d(0, 0, 1, -1deg);
  }

  to {
    transform: translate3d(0, 0, 0);
  }
`;let aZ=aK`
  from {
    opacity: 0;
  }

  to {
    opacity: 1;
  }
`,a$=aK`
  from {
    opacity: 0;
    transform: translate3d(-100%, 100%, 0);
  }

  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
`,a_=aK`
  from {
    opacity: 0;
    transform: translate3d(100%, 100%, 0);
  }

  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
`,a0=aK`
  from {
    opacity: 0;
    transform: translate3d(0, -100%, 0);
  }

  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
`,a1=aK`
  from {
    opacity: 0;
    transform: translate3d(0, -2000px, 0);
  }

  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
`,a2=aK`
  from {
    opacity: 0;
    transform: translate3d(-100%, 0, 0);
  }

  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
`,a3=aK`
  from {
    opacity: 0;
    transform: translate3d(-2000px, 0, 0);
  }

  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
`,a4=aK`
  from {
    opacity: 0;
    transform: translate3d(100%, 0, 0);
  }

  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
`,a5=aK`
  from {
    opacity: 0;
    transform: translate3d(2000px, 0, 0);
  }

  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
`,a6=aK`
  from {
    opacity: 0;
    transform: translate3d(-100%, -100%, 0);
  }

  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
`,a7=aK`
  from {
    opacity: 0;
    transform: translate3d(100%, -100%, 0);
  }

  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
`,a8=aK`
  from {
    opacity: 0;
    transform: translate3d(0, 100%, 0);
  }

  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
`,a9=aK`
  from {
    opacity: 0;
    transform: translate3d(0, 2000px, 0);
  }

  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
`;function ba(a){var b;return b=()=>null,c=>c?a():b()}function bb(a){return ba(()=>({opacity:0}))(a)}let bc=a=>{let{cascade:b=!1,damping:c=.5,delay:d=0,duration:e=1e3,fraction:f=0,keyframes:g=a2,triggerOnce:i=!1,className:j,style:k,childClassName:l,childStyle:m,children:n,onVisibilityChange:o}=a,p=(0,h.useMemo)(()=>(function({duration:a=1e3,delay:b=0,timingFunction:c="ease",keyframes:d=a2,iterationCount:e=1}){return aJ`
    animation-duration: ${a}ms;
    animation-timing-function: ${c};
    animation-delay: ${b}ms;
    animation-name: ${d};
    animation-direction: normal;
    animation-fill-mode: both;
    animation-iteration-count: ${e};

    @media (prefers-reduced-motion: reduce) {
      animation: none;
    }
  `})({keyframes:g,duration:e}),[e,g]);return void 0==n?null:"string"==typeof n||"number"==typeof n||"boolean"==typeof n?aH(be,{...a,animationStyles:p,children:String(n)}):(0,aY.isFragment)(n)?aH(bf,{...a,animationStyles:p}):aH(aG,{children:h.Children.map(n,(g,n)=>{if(!(0,h.isValidElement)(g))return null;let q=d+(b?n*e*c:0);switch(g.type){case"ol":case"ul":return aH(aN,{children:({cx:b})=>aH(g.type,{...g.props,className:b(j,g.props.className),style:Object.assign({},k,g.props.style),children:aH(bc,{...a,children:g.props.children})})});case"li":return aH(aW,{threshold:f,triggerOnce:i,onChange:o,children:({inView:a,ref:b})=>aH(aN,{children:({cx:c})=>aH(g.type,{...g.props,ref:b,className:c(l,g.props.className),css:ba(()=>p)(a),style:Object.assign({},m,g.props.style,bb(!a),{animationDelay:q+"ms"})})})});default:return aH(aW,{threshold:f,triggerOnce:i,onChange:o,children:({inView:a,ref:b})=>aH("div",{ref:b,className:j,css:ba(()=>p)(a),style:Object.assign({},k,bb(!a),{animationDelay:q+"ms"}),children:aH(aN,{children:({cx:a})=>aH(g.type,{...g.props,className:a(l,g.props.className),style:Object.assign({},m,g.props.style)})})})})}})})},bd={display:"inline-block",whiteSpace:"pre"},be=a=>{var b,c;let{animationStyles:d,cascade:e=!1,damping:f=.5,delay:g=0,duration:h=1e3,fraction:i=0,triggerOnce:j=!1,className:k,style:l,children:m,onVisibilityChange:n}=a,{ref:o,inView:p}=aX({triggerOnce:j,threshold:i,onChange:n});return(b=()=>aH("div",{ref:o,className:k,style:Object.assign({},l,bd),children:m.split("").map((a,b)=>aH("span",{css:ba(()=>d)(p),style:{animationDelay:g+b*h*f+"ms"},children:a},b))}),c=()=>aH(bf,{...a,children:m}),a=>a?b():c())(e)},bf=a=>{let{animationStyles:b,fraction:c=0,triggerOnce:d=!1,className:e,style:f,children:g,onVisibilityChange:h}=a,{ref:i,inView:j}=aX({triggerOnce:d,threshold:c,onChange:h});return aH("div",{ref:i,className:e,css:ba(()=>b)(j),style:Object.assign({},f,bb(!j)),children:g})};aK`
  from,
  20%,
  40%,
  60%,
  80%,
  to {
    animation-timing-function: cubic-bezier(0.215, 0.61, 0.355, 1);
  }

  0% {
    opacity: 0;
    transform: scale3d(0.3, 0.3, 0.3);
  }

  20% {
    transform: scale3d(1.1, 1.1, 1.1);
  }

  40% {
    transform: scale3d(0.9, 0.9, 0.9);
  }

  60% {
    opacity: 1;
    transform: scale3d(1.03, 1.03, 1.03);
  }

  80% {
    transform: scale3d(0.97, 0.97, 0.97);
  }

  to {
    opacity: 1;
    transform: scale3d(1, 1, 1);
  }
`,aK`
  from,
  60%,
  75%,
  90%,
  to {
    animation-timing-function: cubic-bezier(0.215, 0.61, 0.355, 1);
  }

  0% {
    opacity: 0;
    transform: translate3d(0, -3000px, 0) scaleY(3);
  }

  60% {
    opacity: 1;
    transform: translate3d(0, 25px, 0) scaleY(0.9);
  }

  75% {
    transform: translate3d(0, -10px, 0) scaleY(0.95);
  }

  90% {
    transform: translate3d(0, 5px, 0) scaleY(0.985);
  }

  to {
    transform: translate3d(0, 0, 0);
  }
`,aK`
  from,
  60%,
  75%,
  90%,
  to {
    animation-timing-function: cubic-bezier(0.215, 0.61, 0.355, 1);
  }

  0% {
    opacity: 0;
    transform: translate3d(-3000px, 0, 0) scaleX(3);
  }

  60% {
    opacity: 1;
    transform: translate3d(25px, 0, 0) scaleX(1);
  }

  75% {
    transform: translate3d(-10px, 0, 0) scaleX(0.98);
  }

  90% {
    transform: translate3d(5px, 0, 0) scaleX(0.995);
  }

  to {
    transform: translate3d(0, 0, 0);
  }
`,aK`
  from,
  60%,
  75%,
  90%,
  to {
    animation-timing-function: cubic-bezier(0.215, 0.61, 0.355, 1);
  }

  from {
    opacity: 0;
    transform: translate3d(3000px, 0, 0) scaleX(3);
  }

  60% {
    opacity: 1;
    transform: translate3d(-25px, 0, 0) scaleX(1);
  }

  75% {
    transform: translate3d(10px, 0, 0) scaleX(0.98);
  }

  90% {
    transform: translate3d(-5px, 0, 0) scaleX(0.995);
  }

  to {
    transform: translate3d(0, 0, 0);
  }
`,aK`
  from,
  60%,
  75%,
  90%,
  to {
    animation-timing-function: cubic-bezier(0.215, 0.61, 0.355, 1);
  }

  from {
    opacity: 0;
    transform: translate3d(0, 3000px, 0) scaleY(5);
  }

  60% {
    opacity: 1;
    transform: translate3d(0, -20px, 0) scaleY(0.9);
  }

  75% {
    transform: translate3d(0, 10px, 0) scaleY(0.95);
  }

  90% {
    transform: translate3d(0, -5px, 0) scaleY(0.985);
  }

  to {
    transform: translate3d(0, 0, 0);
  }
`,aK`
  20% {
    transform: scale3d(0.9, 0.9, 0.9);
  }

  50%,
  55% {
    opacity: 1;
    transform: scale3d(1.1, 1.1, 1.1);
  }

  to {
    opacity: 0;
    transform: scale3d(0.3, 0.3, 0.3);
  }
`,aK`
  20% {
    transform: translate3d(0, 10px, 0) scaleY(0.985);
  }

  40%,
  45% {
    opacity: 1;
    transform: translate3d(0, -20px, 0) scaleY(0.9);
  }

  to {
    opacity: 0;
    transform: translate3d(0, 2000px, 0) scaleY(3);
  }
`,aK`
  20% {
    opacity: 1;
    transform: translate3d(20px, 0, 0) scaleX(0.9);
  }

  to {
    opacity: 0;
    transform: translate3d(-2000px, 0, 0) scaleX(2);
  }
`,aK`
  20% {
    opacity: 1;
    transform: translate3d(-20px, 0, 0) scaleX(0.9);
  }

  to {
    opacity: 0;
    transform: translate3d(2000px, 0, 0) scaleX(2);
  }
`,aK`
  20% {
    transform: translate3d(0, -10px, 0) scaleY(0.985);
  }

  40%,
  45% {
    opacity: 1;
    transform: translate3d(0, 20px, 0) scaleY(0.9);
  }

  to {
    opacity: 0;
    transform: translate3d(0, -2000px, 0) scaleY(3);
  }
`;let bg=aK`
  from {
    opacity: 1;
  }

  to {
    opacity: 0;
  }
`,bh=aK`
  from {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }

  to {
    opacity: 0;
    transform: translate3d(-100%, 100%, 0);
  }
`,bi=aK`
  from {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }

  to {
    opacity: 0;
    transform: translate3d(100%, 100%, 0);
  }
`,bj=aK`
  from {
    opacity: 1;
  }

  to {
    opacity: 0;
    transform: translate3d(0, 100%, 0);
  }
`,bk=aK`
  from {
    opacity: 1;
  }

  to {
    opacity: 0;
    transform: translate3d(0, 2000px, 0);
  }
`,bl=aK`
  from {
    opacity: 1;
  }

  to {
    opacity: 0;
    transform: translate3d(-100%, 0, 0);
  }
`,bm=aK`
  from {
    opacity: 1;
  }

  to {
    opacity: 0;
    transform: translate3d(-2000px, 0, 0);
  }
`,bn=aK`
  from {
    opacity: 1;
  }

  to {
    opacity: 0;
    transform: translate3d(100%, 0, 0);
  }
`,bo=aK`
  from {
    opacity: 1;
  }

  to {
    opacity: 0;
    transform: translate3d(2000px, 0, 0);
  }
`,bp=aK`
  from {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }

  to {
    opacity: 0;
    transform: translate3d(-100%, -100%, 0);
  }
`,bq=aK`
  from {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }

  to {
    opacity: 0;
    transform: translate3d(100%, -100%, 0);
  }
`,br=aK`
  from {
    opacity: 1;
  }

  to {
    opacity: 0;
    transform: translate3d(0, -100%, 0);
  }
`,bs=aK`
  from {
    opacity: 1;
  }

  to {
    opacity: 0;
    transform: translate3d(0, -2000px, 0);
  }
`,bt=a=>{let{big:b=!1,direction:c,reverse:d=!1,...e}=a;return aH(bc,{keyframes:(0,h.useMemo)(()=>(function(a,b,c){switch(c){case"bottom-left":return b?bh:a$;case"bottom-right":return b?bi:a_;case"down":return a?b?bk:a1:b?bj:a0;case"left":return a?b?bm:a3:b?bl:a2;case"right":return a?b?bo:a5:b?bn:a4;case"top-left":return b?bp:a6;case"top-right":return b?bq:a7;case"up":return a?b?bs:a9:b?br:a8;default:return b?bg:aZ}})(b,d,c),[b,c,d]),...e})};aK`
  from {
    transform: perspective(400px) scale3d(1, 1, 1) translate3d(0, 0, 0) rotate3d(0, 1, 0, -360deg);
    animation-timing-function: ease-out;
  }

  40% {
    transform: perspective(400px) scale3d(1, 1, 1) translate3d(0, 0, 150px)
      rotate3d(0, 1, 0, -190deg);
    animation-timing-function: ease-out;
  }

  50% {
    transform: perspective(400px) scale3d(1, 1, 1) translate3d(0, 0, 150px)
      rotate3d(0, 1, 0, -170deg);
    animation-timing-function: ease-in;
  }

  80% {
    transform: perspective(400px) scale3d(0.95, 0.95, 0.95) translate3d(0, 0, 0)
      rotate3d(0, 1, 0, 0deg);
    animation-timing-function: ease-in;
  }

  to {
    transform: perspective(400px) scale3d(1, 1, 1) translate3d(0, 0, 0) rotate3d(0, 1, 0, 0deg);
    animation-timing-function: ease-in;
  }
`,aK`
  from {
    transform: perspective(400px) rotate3d(1, 0, 0, 90deg);
    animation-timing-function: ease-in;
    opacity: 0;
  }

  40% {
    transform: perspective(400px) rotate3d(1, 0, 0, -20deg);
    animation-timing-function: ease-in;
  }

  60% {
    transform: perspective(400px) rotate3d(1, 0, 0, 10deg);
    opacity: 1;
  }

  80% {
    transform: perspective(400px) rotate3d(1, 0, 0, -5deg);
  }

  to {
    transform: perspective(400px);
  }
`,aK`
  from {
    transform: perspective(400px) rotate3d(0, 1, 0, 90deg);
    animation-timing-function: ease-in;
    opacity: 0;
  }

  40% {
    transform: perspective(400px) rotate3d(0, 1, 0, -20deg);
    animation-timing-function: ease-in;
  }

  60% {
    transform: perspective(400px) rotate3d(0, 1, 0, 10deg);
    opacity: 1;
  }

  80% {
    transform: perspective(400px) rotate3d(0, 1, 0, -5deg);
  }

  to {
    transform: perspective(400px);
  }
`,aK`
  from {
    transform: perspective(400px);
  }

  30% {
    transform: perspective(400px) rotate3d(1, 0, 0, -20deg);
    opacity: 1;
  }

  to {
    transform: perspective(400px) rotate3d(1, 0, 0, 90deg);
    opacity: 0;
  }
`,aK`
  from {
    transform: perspective(400px);
  }

  30% {
    transform: perspective(400px) rotate3d(0, 1, 0, -15deg);
    opacity: 1;
  }

  to {
    transform: perspective(400px) rotate3d(0, 1, 0, 90deg);
    opacity: 0;
  }
`,aK`
  0% {
    animation-timing-function: ease-in-out;
  }

  20%,
  60% {
    transform: rotate3d(0, 0, 1, 80deg);
    animation-timing-function: ease-in-out;
  }

  40%,
  80% {
    transform: rotate3d(0, 0, 1, 60deg);
    animation-timing-function: ease-in-out;
    opacity: 1;
  }

  to {
    transform: translate3d(0, 700px, 0);
    opacity: 0;
  }
`,aK`
  from {
    opacity: 0;
    transform: scale(0.1) rotate(30deg);
    transform-origin: center bottom;
  }

  50% {
    transform: rotate(-10deg);
  }

  70% {
    transform: rotate(3deg);
  }

  to {
    opacity: 1;
    transform: scale(1);
  }
`,aK`
  from {
    opacity: 0;
    transform: translate3d(-100%, 0, 0) rotate3d(0, 0, 1, -120deg);
  }

  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
`,aK`
  from {
    opacity: 1;
  }

  to {
    opacity: 0;
    transform: translate3d(100%, 0, 0) rotate3d(0, 0, 1, 120deg);
  }
`,aK`
  from {
    transform: rotate3d(0, 0, 1, -200deg);
    opacity: 0;
  }

  to {
    transform: translate3d(0, 0, 0);
    opacity: 1;
  }
`,aK`
  from {
    transform: rotate3d(0, 0, 1, -45deg);
    opacity: 0;
  }

  to {
    transform: translate3d(0, 0, 0);
    opacity: 1;
  }
`,aK`
  from {
    transform: rotate3d(0, 0, 1, 45deg);
    opacity: 0;
  }

  to {
    transform: translate3d(0, 0, 0);
    opacity: 1;
  }
`,aK`
  from {
    transform: rotate3d(0, 0, 1, 45deg);
    opacity: 0;
  }

  to {
    transform: translate3d(0, 0, 0);
    opacity: 1;
  }
`,aK`
  from {
    transform: rotate3d(0, 0, 1, -90deg);
    opacity: 0;
  }

  to {
    transform: translate3d(0, 0, 0);
    opacity: 1;
  }
`,aK`
  from {
    opacity: 1;
  }

  to {
    transform: rotate3d(0, 0, 1, 200deg);
    opacity: 0;
  }
`,aK`
  from {
    opacity: 1;
  }

  to {
    transform: rotate3d(0, 0, 1, 45deg);
    opacity: 0;
  }
`,aK`
  from {
    opacity: 1;
  }

  to {
    transform: rotate3d(0, 0, 1, -45deg);
    opacity: 0;
  }
`,aK`
  from {
    opacity: 1;
  }

  to {
    transform: rotate3d(0, 0, 1, -45deg);
    opacity: 0;
  }
`,aK`
  from {
    opacity: 1;
  }

  to {
    transform: rotate3d(0, 0, 1, 90deg);
    opacity: 0;
  }
`;let bu=aK`
  from {
    transform: translate3d(0, -100%, 0);
    visibility: visible;
  }

  to {
    transform: translate3d(0, 0, 0);
  }
`,bv=aK`
  from {
    transform: translate3d(-100%, 0, 0);
    visibility: visible;
  }

  to {
    transform: translate3d(0, 0, 0);
  }
`,bw=aK`
  from {
    transform: translate3d(100%, 0, 0);
    visibility: visible;
  }

  to {
    transform: translate3d(0, 0, 0);
  }
`,bx=aK`
  from {
    transform: translate3d(0, 100%, 0);
    visibility: visible;
  }

  to {
    transform: translate3d(0, 0, 0);
  }
`,by=aK`
  from {
    transform: translate3d(0, 0, 0);
  }

  to {
    visibility: hidden;
    transform: translate3d(0, 100%, 0);
  }
`,bz=aK`
  from {
    transform: translate3d(0, 0, 0);
  }

  to {
    visibility: hidden;
    transform: translate3d(-100%, 0, 0);
  }
`,bA=aK`
  from {
    transform: translate3d(0, 0, 0);
  }

  to {
    visibility: hidden;
    transform: translate3d(100%, 0, 0);
  }
`,bB=aK`
  from {
    transform: translate3d(0, 0, 0);
  }

  to {
    visibility: hidden;
    transform: translate3d(0, -100%, 0);
  }
`,bC=a=>{let{direction:b,reverse:c=!1,...d}=a;return aH(bc,{keyframes:(0,h.useMemo)(()=>(function(a,b){switch(b){case"down":return a?by:bu;case"right":return a?bA:bw;case"up":return a?bB:bx;default:return a?bz:bv}})(c,b),[b,c]),...d})};aK`
  from {
    opacity: 0;
    transform: scale3d(0.3, 0.3, 0.3);
  }

  50% {
    opacity: 1;
  }
`,aK`
  from {
    opacity: 0;
    transform: scale3d(0.1, 0.1, 0.1) translate3d(0, -1000px, 0);
    animation-timing-function: cubic-bezier(0.55, 0.055, 0.675, 0.19);
  }

  60% {
    opacity: 1;
    transform: scale3d(0.475, 0.475, 0.475) translate3d(0, 60px, 0);
    animation-timing-function: cubic-bezier(0.175, 0.885, 0.32, 1);
  }
`,aK`
  from {
    opacity: 0;
    transform: scale3d(0.1, 0.1, 0.1) translate3d(-1000px, 0, 0);
    animation-timing-function: cubic-bezier(0.55, 0.055, 0.675, 0.19);
  }

  60% {
    opacity: 1;
    transform: scale3d(0.475, 0.475, 0.475) translate3d(10px, 0, 0);
    animation-timing-function: cubic-bezier(0.175, 0.885, 0.32, 1);
  }
`,aK`
  from {
    opacity: 0;
    transform: scale3d(0.1, 0.1, 0.1) translate3d(1000px, 0, 0);
    animation-timing-function: cubic-bezier(0.55, 0.055, 0.675, 0.19);
  }

  60% {
    opacity: 1;
    transform: scale3d(0.475, 0.475, 0.475) translate3d(-10px, 0, 0);
    animation-timing-function: cubic-bezier(0.175, 0.885, 0.32, 1);
  }
`,aK`
  from {
    opacity: 0;
    transform: scale3d(0.1, 0.1, 0.1) translate3d(0, 1000px, 0);
    animation-timing-function: cubic-bezier(0.55, 0.055, 0.675, 0.19);
  }

  60% {
    opacity: 1;
    transform: scale3d(0.475, 0.475, 0.475) translate3d(0, -60px, 0);
    animation-timing-function: cubic-bezier(0.175, 0.885, 0.32, 1);
  }
`,aK`
  from {
    opacity: 1;
  }

  50% {
    opacity: 0;
    transform: scale3d(0.3, 0.3, 0.3);
  }

  to {
    opacity: 0;
  }
`,aK`
  40% {
    opacity: 1;
    transform: scale3d(0.475, 0.475, 0.475) translate3d(0, -60px, 0);
    animation-timing-function: cubic-bezier(0.55, 0.055, 0.675, 0.19);
  }

  to {
    opacity: 0;
    transform: scale3d(0.1, 0.1, 0.1) translate3d(0, 2000px, 0);
    animation-timing-function: cubic-bezier(0.175, 0.885, 0.32, 1);
  }
`,aK`
  40% {
    opacity: 1;
    transform: scale3d(0.475, 0.475, 0.475) translate3d(42px, 0, 0);
  }

  to {
    opacity: 0;
    transform: scale(0.1) translate3d(-2000px, 0, 0);
  }
`,aK`
  40% {
    opacity: 1;
    transform: scale3d(0.475, 0.475, 0.475) translate3d(-42px, 0, 0);
  }

  to {
    opacity: 0;
    transform: scale(0.1) translate3d(2000px, 0, 0);
  }
`,aK`
  40% {
    opacity: 1;
    transform: scale3d(0.475, 0.475, 0.475) translate3d(0, 60px, 0);
    animation-timing-function: cubic-bezier(0.55, 0.055, 0.675, 0.19);
  }

  to {
    opacity: 0;
    transform: scale3d(0.1, 0.1, 0.1) translate3d(0, -2000px, 0);
    animation-timing-function: cubic-bezier(0.175, 0.885, 0.32, 1);
  }
`;var bD=a.i(31239);a.s(["default",0,function({news:a}){let[b,c]=h.default.useState(!1),[d,e]=h.default.useState(!1),f=()=>{window.pageYOffset>500?c(!0):c(!1)},q=a=>{let b=document.getElementById(a);b&&window.scrollTo({top:b.offsetTop,behavior:"smooth"})};return h.default.useEffect(()=>(window.addEventListener("scroll",f),()=>{window.removeEventListener("scroll",f)}),[]),(0,g.jsx)("div",{className:"overflow-x-hidden font-poppins",children:(0,g.jsxs)("div",{className:"bg-black font-poppins",children:[(0,g.jsxs)("nav",{className:"bg-black border-b border-gray-600 navbar",children:[(0,g.jsxs)("div",{className:"container flex items-center justify-between px-4 py-5 mx-auto max-w-7xl",children:[(0,g.jsxs)("a",{className:"flex items-center navbar-brand",href:"#",children:[(0,g.jsxs)("h2",{className:"hidden text-lg font-bold text-center text-white md:block font-aAstroSpace",children:["UZONE CHOICE ",(0,g.jsx)("br",{}),"AWARD"]}),(0,g.jsx)(r.default,{width:144,height:48,src:"https://cdn.jsdelivr.net/gh/metranet-1704/8d2a271545b09ffc20c93a85d68b8cdd@main/images/uca-2024/logo-uca-low.png",className:"block ml-3 w-36 lg:w-12 md:hidden",alt:"Logo"})]}),(0,g.jsx)("div",{className:"block text-white lg:hidden",children:(0,g.jsx)("button",{className:"flex items-center w-full px-4 py-2 font-bold text-white rounded lg:hidden focus:outline-none focus:shadow-outline",onClick:()=>e(!d),children:(0,g.jsx)(p.f,{className:"w-6 h-6"})})}),(0,g.jsx)("div",{className:"hidden w-3/4 font-bold md:flex font-poppins-regular",children:(0,g.jsxs)("ul",{className:"flex space-x-10",children:[(0,g.jsx)("li",{onClick:()=>q("beranda"),className:"cursor-pointer",children:(0,g.jsx)("div",{className:"text-[#e079b5] hover:text-[#e079b5]",children:"Beranda"})}),(0,g.jsx)("li",{onClick:()=>q("tentang-uca"),className:"cursor-pointer",children:(0,g.jsx)("a",{className:"text-white hover:text-[#e079b5]",children:"Tentang UCA 2024"})}),(0,g.jsx)("li",{onClick:()=>q("juri"),className:"cursor-pointer",children:(0,g.jsx)("a",{className:"text-white hover:text-[#e079b5]",children:"Penjurian"})}),(0,g.jsx)("li",{onClick:()=>q("vote"),className:"cursor-pointer",children:(0,g.jsx)("a",{className:"text-white hover:text-[#e079b5]",children:"Voting"})})]})})]}),(0,g.jsx)("div",{className:`overflow-hidden transition-all duration-300 ease-in-out ${d?"max-h-screen":"max-h-0"}`,children:(0,g.jsx)("div",{className:"p-4",children:(0,g.jsx)("div",{className:"w-full font-bold font-poppins-regular",children:(0,g.jsxs)("ul",{className:"flex flex-col space-y-6 md:space-y-0 md:space-x-10 md:flex-row",children:[(0,g.jsx)("li",{onClick:()=>q("beranda"),className:"cursor-pointer",children:(0,g.jsx)("div",{className:"text-[#e079b5] hover:text-[#e079b5]",children:"Beranda"})}),(0,g.jsx)("li",{onClick:()=>q("tentang-uca"),className:"cursor-pointer",children:(0,g.jsx)("a",{className:"text-white hover:text-[#e079b5]",children:"Tentang UCA 2024"})}),(0,g.jsx)("li",{onClick:()=>q("juri"),className:"cursor-pointer",children:(0,g.jsx)("a",{className:"text-white hover:text-[#e079b5]",children:"Penjurian"})}),(0,g.jsx)("li",{onClick:()=>q("vote"),className:"cursor-pointer",children:(0,g.jsx)("a",{className:"text-white hover:text-[#e079b5]",children:"Voting"})})]})})})})]}),(0,g.jsxs)("div",{className:"mx-auto",children:[(0,g.jsx)("div",{className:"bg-no-repeat bg-[length:130%] lg:bg-cover lg:bg-[20px] relative clip-path-polygon bg-gray-900 bg-[url('https://cdn.jsdelivr.net/gh/metranet-1704/8d2a271545b09ffc20c93a85d68b8cdd@main/images/uca-2024/background.jpg')] h-[500px] lg:h-[650px]",style:{clipPath:"polygon(0 0, 100% 5%, 100% 95%, 0 100%)"},children:(0,g.jsx)("div",{className:"absolute top-0 bottom-0 left-0 right-0 bg-gradient-uca-2024",children:(0,g.jsx)("div",{className:"relative mt-[170px] bottom-0 text-center lg:text-left lg:ml-16 right-0 md:right-[-75px] w-full",children:(0,g.jsxs)(bt,{triggerOnce:!0,delay:500,duration:200,children:[(0,g.jsx)("h3",{className:"text-lg text-white font-aAstroSpace",children:"The 5th Annual"}),(0,g.jsxs)("h1",{className:"text-6xl font-bold text-white font-rajdhani",children:["UZONE CHOICE ",(0,g.jsx)("br",{}),"AWARD"," ",(0,g.jsx)("span",{className:"text-[56px] text-white text-stroke-uca-2024 font-aestethicMonoline",children:"2024"})]}),(0,g.jsx)("p",{className:"text-lg font-bold text-white",children:"Penghargaan untuk industri teknologi dan otomotif"})]})})})}),(0,g.jsx)("div",{id:"tentang-uca",className:"about-section bg-cover bg-center py-20 bg-[url('https://cdn.jsdelivr.net/gh/metranet-1704/8d2a271545b09ffc20c93a85d68b8cdd@main/images/uca-2024/background-mid.jpg')]",children:(0,g.jsxs)("div",{className:"container grid grid-cols-1 gap-8 mx-auto max-w-7xl md:grid-cols-2",children:[(0,g.jsx)(bt,{triggerOnce:!0,delay:700,duration:1100,children:(0,g.jsx)("div",{className:"about-section-images-left",children:(0,g.jsx)(r.default,{width:500,height:500,src:"https://cdn.jsdelivr.net/gh/metranet-1704/8d2a271545b09ffc20c93a85d68b8cdd@main/images/uca-2024/ENO.png",className:"rounded-lg",alt:"ENO"})})}),(0,g.jsx)(bC,{triggerOnce:!0,direction:"up",duration:900,children:(0,g.jsxs)("div",{className:"mx-3",children:[(0,g.jsxs)("h3",{className:"text-2xl font-bold text-white uppercase",children:["Tentang Uzone Choice Award",(0,g.jsx)("span",{className:"year",children:" 2024"})]}),(0,g.jsxs)("div",{className:"text-base leading-relaxed text-white lg:text-xl font-poppins-regular",children:[(0,g.jsx)("p",{className:"mt-3 mb-5",children:"Uzone Indonesia konsisten menyajikan berita seputar teknologi, games, dan otomotif melalui website, channel YouTube, serta media sosial. Ada lebih dari ratusan ribu artikel dan ratusan video yang telah kami produksi yang membahas lebih dari 100 produk, seperti smartphone, laptop, perangkat IoT, motor, hingga mobil."}),(0,g.jsx)("p",{className:"",children:"Sebagai bentuk apresiasi, kami ingin merekomendasikan produk terbaik tiap tahunnya melalui Uzone Choice Award. Produk yang menurut tim redaksi dan pembaca Uzone.id paling superior dari segi fitur, desain, performa, sampai harga yang sesuai dengan segmennya."})]})]})})]})}),(0,g.jsx)("div",{id:"juri",className:"py-5 bg-[#111111] lg:py-20 judge-section",children:(0,g.jsx)("div",{className:"container max-w-7xl mx-3 lg:mx-auto lg:h-[450px]",children:(0,g.jsxs)("div",{className:"grid grid-cols-1 gap-3 md:grid-cols-7",children:[(0,g.jsx)("div",{className:"block w-full h-full col-span-2 overflow-hidden text-center rounded-md lg:hidden custom-clip-path",children:(0,g.jsx)(r.default,{width:500,height:500,src:"https://cdn.jsdelivr.net/gh/metranet-1704/8d2a271545b09ffc20c93a85d68b8cdd@main/images/uca-2024/VANIA_.png",className:"object-cover rounded-lg lg:h-[400px] w-[125%] h-full",alt:"Vania Uzone"})}),(0,g.jsxs)("div",{className:"col-span-5",children:[(0,g.jsx)("h3",{className:"my-10 text-2xl font-bold text-center text-white uppercase lg:text-left",children:"Mekanisme Penjurian"}),(0,g.jsx)(bt,{triggerOnce:!0,delay:900,duration:900,children:(0,g.jsxs)("div",{className:"grid grid-cols-1 gap-3 lg:grid-cols-2",children:[(0,g.jsxs)("div",{className:"p-5 bg-black rounded-lg bg-[url('https://cdn.jsdelivr.net/gh/metranet-1704/8d2a271545b09ffc20c93a85d68b8cdd@main/images/uca-2024/background-list-left.jpg')] bg-cover lg:h-[300px]",children:[(0,g.jsx)("h4",{className:"text-xl text-center lg:text-left mb-5 font-bold text-[#e079b5]",children:"EDITORIAL TEAM"}),(0,g.jsx)("p",{className:"text-white",children:"Jumlah penilai dari Uzone.id adalah 20 orang anggota redaksi Uzone.id yang berkompeten di bidangnya. Pembaca Uzone juga dapat memilih nominasi favoritnya."})]}),(0,g.jsxs)("div",{className:"p-5 bg-black rounded-lg bg-[url('https://cdn.jsdelivr.net/gh/metranet-1704/8d2a271545b09ffc20c93a85d68b8cdd@main/images/uca-2024/background-list-mid.jpg')] bg-cover lg:h-[300px]",children:[(0,g.jsx)("h4",{className:"text-xl text-center lg:text-left mb-5 font-bold text-[#e079b5]",children:"POLLING PEMBACA"}),(0,g.jsx)("p",{className:"text-white",children:"Jutaan pembaca Uzone.id dapat melakukan polling Uzone Choice Award melalui link Google Form yang kami sebar melalui platform website dan media sosial Uzone Indonesia."})]})]})})]}),(0,g.jsx)("div",{className:"hidden w-full h-full col-span-2 overflow-hidden text-center rounded-md lg:block custom-clip-path",children:(0,g.jsx)(bt,{triggerOnce:!0,delay:300,duration:900,children:(0,g.jsx)(r.default,{width:500,height:500,src:"https://cdn.jsdelivr.net/gh/metranet-1704/8d2a271545b09ffc20c93a85d68b8cdd@main/images/uca-2024/VANIA_.png",className:"object-cover rounded-lg lg:h-[400px] w-[125%] h-full",alt:"Vania Uzone"})})})]})})}),(0,g.jsx)(bt,{triggerOnce:!0,delay:800,duration:900,children:(0,g.jsxs)("div",{id:"vote",className:"vote-section bg-cover bg-center relative h-[520px] lg:h-[540px] bg-[url('https://cdn.jsdelivr.net/gh/metranet-1704/8d2a271545b09ffc20c93a85d68b8cdd@main/images/uca-2024/background-bottom-3.jpg')] ",children:[(0,g.jsx)("div",{className:"absolute left-0 right-0 h-[100px] z-0 bg-custom-uca-2024-gradient"}),(0,g.jsxs)("div",{className:"pt-24 mx-auto text-center",children:[(0,g.jsx)(r.default,{width:500,height:500,src:"https://cdn.jsdelivr.net/gh/metranet-1704/8d2a271545b09ffc20c93a85d68b8cdd@main/images/uca-2024/logo-uca-low.png",className:"w-[500px] mx-auto",alt:"Vote Logo"}),(0,g.jsx)("h2",{className:"mb-6 text-3xl font-bold text-[#e079b5]",children:"Vote Pilihanmu Sekarang!"}),(0,g.jsx)("a",{href:"https://bit.ly/VoteUCA2024",className:"font-semibold inline-block px-10 py-3 text-lg text-white rounded-lg button-vote bg-[#e079b5] hover:bg-[#d64398]",children:"Klik di Sini"}),(0,g.jsx)("p",{className:"my-2 text-white",children:"atau"}),(0,g.jsx)(r.default,{width:120,height:120,src:"https://cdn.jsdelivr.net/gh/metranet-1704/8d2a271545b09ffc20c93a85d68b8cdd@main/images/uca-2024/bit.ly_VoteUCA2024.png",className:"mx-auto mt-1 rounded-md",alt:"Vote Logo"})]})]})}),(0,g.jsx)(bt,{triggerOnce:!0,delay:500,duration:700,children:(0,g.jsx)("div",{className:"container mx-auto max-w-7xl",id:"juri",children:(0,g.jsx)("div",{className:"",children:(0,g.jsxs)("div",{className:"juri-section-container",children:[(0,g.jsx)("h3",{className:"my-4 ml-0 text-2xl font-semibold text-center text-white lg:ml-0 lg:text-left",children:"Tim Juri"}),(0,g.jsx)(u,{})]})})})}),(0,g.jsx)(bt,{triggerOnce:!0,delay:700,duration:500,children:(0,g.jsxs)("div",{className:"container mx-auto max-w-7xl",children:[(0,g.jsx)("h3",{className:"my-4 ml-0 text-2xl font-semibold text-center text-white lg:ml-0 lg:text-left",children:"Berita Seputar Uzone Choice Award"}),(0,g.jsx)("div",{className:"grid grid-rows-1 gap-6 mt-4 md:grid-cols-3 lg:grid-cols-3",children:a&&a.map(a=>(0,g.jsxs)(v.default,{href:`/${a.slug}`,className:"relative text-pink-400 bg-gray-900 rounded-lg cursor-pointer hover:text-pink-600",children:[(0,g.jsx)(r.default,{width:500,height:500,src:a.featureImg,className:"object-cover h-64 rounded-lg",alt:"Berita 1",style:{objectPosition:(0,bD.f)(a.feat_img_size,"small")}}),(0,g.jsx)("h2",{className:"absolute bottom-0 p-3 text-base font-semibold leading-6 bg-opacity-30 dark:text-gray-200",style:{background:"linear-gradient(0deg, rgba(0, 0, 0, 0.75) 50%, rgba(255, 255, 255, 0) 100%)"},children:a.title})]},a.title))}),(0,g.jsx)("div",{className:"pt-5 mx-1 mx-auto text-center lg:flex lg:justify-end",children:(0,g.jsx)("a",{href:"https://uzone.id/tag/uzone-choice-award",className:"font-semibold inline-block px-10 py-3 text-lg text-white button-vote bg-[#e079b5] hover:bg-[#d64398]",style:{clipPath:"polygon(10% 0%, 100% 0%, 90% 100%, 0% 100%)"},children:"Selengkapnya >"})})]})}),(0,g.jsx)(bt,{triggerOnce:!0,delay:1e3,duration:500,children:(0,g.jsxs)("div",{className:"container mx-auto max-w-7xl",children:[(0,g.jsx)("h3",{className:"my-4 ml-0 text-2xl font-semibold text-center text-white lg:ml-0 lg:text-left",children:"UZONE CHOICE AWARD SEBELUMNYA"}),(0,g.jsxs)("div",{className:"grid grid-rows-1 gap-6 mt-4 md:grid-cols-2 lg:grid-cols-2",children:[(0,g.jsxs)("div",{className:"text-white",children:[(0,g.jsx)("iframe",{className:"w-full p-2 lg:p-0 aspect-video ...",src:"https://www.youtube.com/embed/JP6XrvWk3a0"}),(0,g.jsx)("h2",{className:"bg-[#e079b5] px-3 text-base font-semibold leading-6 text-white dark:text-gray-200 text-center",children:"Uzone Choice Award 2023"})]}),(0,g.jsxs)("div",{className:"text-white",children:[(0,g.jsx)("iframe",{className:"w-full p-2 lg:p-0 aspect-video ...",src:"https://www.youtube.com/embed/N8fbhc3VA_U?si=W196PuTqNF0lWaXt"}),(0,g.jsx)("h2",{className:"bg-[#e079b5] px-3 text-base font-semibold leading-6 text-white dark:text-gray-200 text-center",children:"Uzone Choice Award 2022"})]}),(0,g.jsxs)("div",{className:"text-white",children:[(0,g.jsx)("iframe",{className:"w-full p-2 lg:p-0 aspect-video ...",src:"https://www.youtube.com/embed/oonmUIayIYA"}),(0,g.jsx)("h2",{className:"bg-[#e079b5] px-3 text-base font-semibold leading-6 text-white dark:text-gray-200 text-center",children:"Uzone Choice Award 2021"})]}),(0,g.jsxs)("div",{className:"text-white",children:[(0,g.jsx)("iframe",{className:"w-full p-2 lg:p-0 aspect-video ...",src:"https://www.youtube.com/embed/yRqfglKz4mA"}),(0,g.jsx)("h2",{className:"bg-[#e079b5] px-3 text-base font-semibold leading-6 text-white dark:text-gray-200 text-center",children:"Uzone Choice Award 2020"})]})]})]})}),(0,g.jsxs)("div",{className:"py-16 text-center bg-black top-footer",children:[(0,g.jsxs)("h1",{className:"text-6xl font-bold text-white font-rajdhani",children:["UZONE CHOICE ",(0,g.jsx)("br",{}),"AWARD"," ",(0,g.jsx)("span",{className:"text-[56px] text-white text-stroke-uca-2024 font-aestethicMonoline",children:"2024"})]}),(0,g.jsxs)("div",{className:"mt-8",children:[(0,g.jsx)("p",{className:"text-lg text-white",children:"Connect with us"}),(0,g.jsxs)("div",{className:"flex justify-center mt-4 space-x-6",children:[(0,g.jsx)("div",{className:"bg-black rounded-full",children:(0,g.jsx)(v.default,{href:"https://web.facebook.com/uzoneindonesia",children:(0,g.jsx)(j.f,{className:"w-6 h-6 p-1 text-white"})})}),(0,g.jsx)("div",{className:"bg-black rounded-full",children:(0,g.jsx)(v.default,{href:"https://www.instagram.com/uzoneindonesia/",children:(0,g.jsx)(k.f,{className:"w-6 h-6 p-1 text-white"})})}),(0,g.jsx)("div",{className:"bg-black rounded-full",children:(0,g.jsx)(v.default,{href:"https://twitter.com/uzoneindonesia",children:(0,g.jsx)(l.f,{className:"w-6 h-6 p-1 text-white"})})}),(0,g.jsx)("div",{className:"bg-black rounded-full",children:(0,g.jsx)(v.default,{href:"https://www.youtube.com/c/UzoneIndonesia",children:(0,g.jsx)(m.f,{className:"w-6 h-6 p-1 text-white"})})}),(0,g.jsx)("div",{className:"bg-black rounded-full",children:(0,g.jsx)(v.default,{href:"https://www.linkedin.com/company/uzone/",children:(0,g.jsx)(n.f,{className:"w-6 h-6 p-1 text-white"})})}),(0,g.jsx)("div",{className:"bg-black rounded-full",children:(0,g.jsx)(v.default,{href:"https://www.tiktok.com/@uzoneindonesia",children:(0,g.jsx)(o.f,{className:"w-6 h-6 p-1 text-white"})})})]})]})]})]}),(0,g.jsx)("footer",{className:"py-4 text-center bg-black footer",children:(0,g.jsx)("p",{className:"text-sm text-white",children:"© 2024 Uzone.id. All rights reserved."})}),b&&(0,g.jsx)("a",{className:"fixed p-4 text-white bg-[#e079b5] rounded-full backToTopBtn bottom-4 right-4 bg-main-theme cursor-pointer",title:"Back to Top",onClick:()=>{window.scrollTo({top:0,behavior:"smooth"})},children:(0,g.jsx)(i.f,{className:"w-6 h-6"})})]})})}],30729)}]);})()