import{o as e}from"./math.vector.pure-DHMKU5mc.js";import{t}from"./math.color.pure-lvugcEXk.js";import{c as n,n as r,r as i,t as a}from"./dynamicTexture.pure-DXZ4xwfe.js";import{t as o}from"./drive-BoOzY7Xq.js";import{i as s,n as c,r as l}from"./mechanisms-CnPnHakF.js";import{n as u,t as d}from"./boxBuilder-1p4bRkpt.js";import"./math.color-RJumOkWK.js";function f(t){let n=[];function r(e,t,r,i,a=2.13,o){n.push({type:e,i:t,p:r,r:i,reach:a,face:o})}function i(e,n=0){return t.getTransformNodeByName(n?e+`.00`+n:e)}for(let e=0;e<2;e++){let t=i(`Desk`,e);r(`book`,e,s(t,.324,1.004,.119),.368,2.28),r(`paper`,e,s(t,.314,.953,-.279),.167),r(`lamp`,e,s(t,-.411,1.434,-.284),.245),r(`tea`,e,s(i(`Cup_`+e)),.121),r(`chair`,e,s(i(`Chair`,e),0,.96,0),.41,1.78);let n=s(t,0,0,-1).subtract(s(t));for(let t=0;t<6;t++){let a=e*6+t;r(`drawer`,a,s(i(`DeskDrawer_`+a),0,-.027,.4),.149,1.94,n)}}for(let e=0;e<3;e++)r(`case`,e,s(i(`Transit`,e),0,.52,0),.56),r(`pane`,e,s(i(`Daylight`,e),0,2.45,.1),1.08,4.31);for(let e=0;e<4;e++)r(`clock`,e,s(i(`Clock`,e)),.694,4.96),r(`repeater`,e,s(i(`Console`,e),0,1.36,.22),1.21,2.24),r(`dial`,e,s(i(`Dial`+String(e*3).padStart(2,`0`))),.52,2.11);for(let e=0;e<5;e++){let t=i(`Pumps`,e);for(let n of[-.95,0,.95])r(`pump`,e,s(t,n,1.31,.382),.78,2.32);r(`switch`,e,s(i(`Navigator`),(e-2)*.136,1.196,.393),.101,2.24)}for(let e=0;e<8;e++){let t=i(`Inductor`,e);r(`coil`,e,s(t,0,1.555,0),.55,2.18),r(`coil`,e,s(t,0,.55,.565),.308,1.98)}r(`navigator`,0,s(i(`Navigator`),0,1.632,.17),1.3,2.74),r(`navigator`,0,s(i(`Navigator`),0,2.435,-.24),1.12,3.21);let a=i(`Regulator`);r(`valve`,0,s(a,0,.84,.397),.36,2.04),r(`valve`,0,s(a,0,1.53,.134),.348,2.04),r(`hatch`,0,new e(0,1.56,8.09),1.38,2.54),r(`line`,0,s(i(`LineDesk`),0,1,0),.39,2.05),r(`core`,0,new e(0,2.262,0),1.045,4.9);let o=new e;function c(t,r){let i,a=1/0;for(let s of n){s.p.subtractToRef(t,o);let n=o.lengthSquared();if(n>s.reach*s.reach)continue;let c=e.Dot(o,r);if(c<.055||s.face&&e.Dot(s.face,o)>.015)continue;let l=n-c*c,u=s.r;if(l>u*u)continue;let d=c*.19+l/(u*u)+(s.type===`navigator`?.96:s.type===`switch`?-.3:0);d<a&&(i=s,a=d)}return i}return{focus:c,find:(e,t=0)=>n.find(n=>n.type===e&&n.i===t),items:n}}var p={listener:{issuer:`皇家天文台　/　校时器具补遗`,title:`听潮鳐`,body:`我问母亲，海这么远，天文台的钟怎么知道潮水什么时候来。

她把两根坏音叉锉成一对角，让我选一片最薄的蚌壳。过了一个冬天，那片蚌壳从她的工作灯边游了起来。

每逢主机换气，它就把头偏向玻璃。我把耳朵贴在同一个地方，听见岸上那只旧钟的余音。

它睡着时，别替它上弦。`,signature:`棠　画在页边的小字`,stamp:`XIII`},log:{issuer:`皇家天文台　·　夜班交接簿　/　1897 年 11 月 4 日`,title:`致接替我值夜的人`,body:`今晚若听到第十三下钟声，请不要校钟。

我在进门左手的书桌留了把发条钥匙。上层 03 号抽屉总关不严，你一眼就能认出来。

门右那只独立的红轮，每一转进两格。把汽压送到六，再去大绿屏下接通雾钟线路。接法写在分规底下。

最后，把钥匙交给主机前的黄铜发报台。请替我守着回音。`,signature:`总装师　沈砚秋`,stamp:`夜班`},slip:{issuer:`黑水湾信号所　/　海缆校线单`,title:`少了两拍的童谣`,body:`棠把五条线编成了一支曲子。每次交班，海那边都会敲回来。

一　　二　　三　　四　　五
○　　●　　●　　○　　●

大绿屏下，从左数。实心拨向 ON，空心拨向 OFF。老规矩，第二声和第三声之间不许喘气。`,signature:`抄报员　S. T.`,stamp:`校讫`},key:{issuer:`器具清册　/　借出一件`,title:`七号发条钥匙`,body:`这把钥匙磨得很薄。珐琅背面刻着两行小字。

「给棠。要是雾把海吃掉，就照小时候那样，敲两下，等一拍，再敲一下。」

它的方榫与主机前黄铜发报台上的锁眼相合。`,signature:`钥匙已收好`,stamp:`VII`},charts:{issuer:`天文台西案　/　试验手记　第 43 页`,title:`比潮水早十一分钟`,body:`黑水湾的堤闸从第一声警钟到完全合拢，需要十一分钟。三年前，棠拉响雾钟时，海水已漫过了钟楼的第一级台阶。

我造的这台机器，最早只有一副钟摆和一段废海缆。人过不去。可昨晚，我还没碰电键，另一头的纸带就已经走了三寸。`,signature:`沈砚秋　铅笔批注`},margin:{issuer:`西案　/　压在吸墨纸下的便笺`,title:`借来的星期日`,body:`妈，明天可不可以把太阳也借给我十一分钟？换班的渡船总在日出之前开走。

纸角画了一只戴礼帽的海鸥。嘴里叼着一把比它还长的钥匙。`,signature:`棠　十月末`},wax:{issuer:`私人信封　/　未曾寄出`,title:`多一只茶杯`,body:`账房又问我，既然夜班只剩一个人，为什么要报销两份茶。

我把这张发票和她寄来的最后一封信缝在了一起。等她回来，让她自己去解释。`,signature:`夹缝里藏着一枚渡船票`,stamp:`私函`},cargo0:{issuer:`伦敦货栈　/　417 号木箱`,title:`退回的雾钟`,body:`黑水湾旧钟楼拆下的铜钟一口。无裂纹，钟舌遗失。

收货人在验货单上补了一行：箱子没有打开，夜里却响了三次。`,signature:`1884 年制　严禁倒置`},cargo1:{issuer:`皇家天文台　/　448 号木箱`,title:`看不见的船名`,body:`回收的灯塔透镜，沿口有盐。迎着拱窗的光，能读出用针刻上去的几个字。

「海燕号，末班。全船四十七人。」`,signature:`光学室　保管件`},cargo2:{issuer:`公共电报局　/　479 号木箱`,title:`第七号中继器`,body:`旧海缆的五股铜线里，第一与第四股已被盐水蚀断。其余三股仍可通话。

切勿更换缆线。现有回音只认得这一路铜。`,signature:`封签　1897.11.03`,stamp:`密`},air:{issuer:`气闸值守簿　/　背面`,title:`门内的脚印`,body:`两道门之间，地上有一串向内的湿脚印。鞋跟少了一颗三角钉。

外门铅封完好。值夜人用红墨水圈出了最后一次通行记录。那一栏的日期是明天。`,signature:`外门维持隔离`},return:{issuer:`黑水湾　→　皇家天文台　/　七号线`,title:`收讫`,body:`二三五。听见了。

我已叫醒守闸人。还有十一分钟。

妈，把手从电键上拿开。你那边再按一次，我这里就又是同一个夜晚了。`,signature:`纸带到达时间　发报前十一分钟`,stamp:`收讫`},extra:{issuer:`海燕号　/　追加电文`,title:`船票上的孔`,body:`四十七人已上岸。给你留了靠窗的座位。今天我想自己看日出，不必再借时间了。

渡船票上多了一个湿漉漉的圆孔。`,signature:`棠`,stamp:`补报`}},m={log:{issuer:`皇家天文台　／　1897 年 11 月 4 日　／　夜班交接`,title:`致第七位旅客`,body:`宇宙最后一颗恒星熄灭时，Chester 给我打了个电话。

他说，面快坨了。问你还来不来。

我把机器留在了 1897 年。进门左手，03 号上层抽屉里有把钥匙。转动右侧红轮，把汽压送到六格。分规下有张校线单，照着它拨好大绿屏下的五个开关。

最后去主机前的黄铜发报台，插钥匙，按下电键。我们订了七个位子。`,signature:`时序机总装师　Haoyang`,stamp:`单程`},slip:{issuer:`昨日以南　／　导航台校线单　／　手抄件`,title:`你还记得我们的暗号吗`,body:`深夜回来，怕惊动老板，Big P 总拿车灯跟我们打招呼。短亮两下，隔一拍，再亮一下。

一　　二　　三　　四　　五
○　　●　　●　　○　　●

大绿屏下，从左向右。实心拨向 ON，空心拨向 OFF。

灯一亮，我就知道该给谁开门。`,signature:`领航员　Chester`,stamp:`校讫`},key:{issuer:`七号发条钥匙　／　珐琅背面`,title:`里程：负一生`,body:`匙柄上嵌着半枚汽车点火钥匙。锉痕间还能看清一行钢印。

「油箱加满。若途中看见自己，别鸣笛。」

黄铜方榫恰好能插进主机前的发报台。`,signature:`Chester　亲手改装`,stamp:`VII`},charts:{issuer:`皇家天文台西案　／　第 43 次穿越`,title:`给昨天一个地址`,body:`把年份拨回去，我们只得到一座早已拆掉的夜宵店。桌子还在，汤是冷的。

直到 Ollie 吞下第一卷磁带。录音里有人碰倒了筷子。舱外三百亿颗星同时偏转，指向同一条沿海公路。

我终于知道时间的经纬度该怎么写了。

经度，谁坐在你身边。
纬度，当时你舍不得说什么。`,signature:`Haoyang　铅笔批注`},margin:{issuer:`折在星图里的旧收据　／　04:06`,title:`昨日以南 · 夜宵`,body:`牛肉面七碗。多葱两碗，不要葱三碗。剩下两个人忙着吵架，老板替他们做了决定。

零元。已付清。

背面是 Chester 的笔迹。
「我们最后一次坐在一起，居然没有一个人知道要拍张合影。」`,signature:`距打烊还有十一分钟`},wax:{issuer:`02 号抽屉　／　封蜡内侧`,title:`最后一张底片`,body:`Haoyang，你把整座天文台送回了十九世纪，怎么还是没学会用自拍定时器？

七个人。你带回来的每张相片里都只有六个。总得有人站在镜头后边，是吧。

这次把快门线给我。我认识一个肯帮忙的家伙。`,signature:`Chester　附一枚爪印`,stamp:`私函`},cargo0:{issuer:`伦敦货栈　／　417 号特别托运`,title:`五次违反因果律的证据`,body:`潜水艇、花、唱片、贝壳、小汽车，各一件。生产日期均晚于本箱抵达日期。

海关坚持要我写清原产地。我写了「一个已经过完的夏天」。

开箱取带，交给 Ollie。每卷录音背后都有一段旁人听不见的话，记在你的笔记里。`,signature:`托运人　Haoyang`,stamp:`放行`},cargo1:{issuer:`天文台光学室　／　448 号木箱`,title:`倒数十秒`,body:`老式照相机一台。铜质快门线，末端接着一块缠过软布的踏板。

验收记录有两处涂改。
操作员身高：从一米八改成六十三厘米。
报酬：从一先令改成一块无盐牛肉。`,signature:`验收人　Thomas`},cargo2:{issuer:`皇家电报局　／　479 号木箱`,title:`从明天寄来的车灯`,body:`左灯罩内侧有一行手刻小字。

「Big P，拜托，别再乱闪了。上次你把整条公路往前挪了三天。」

下附五路接线图。第一、第四路断开。第二、第三、第五路接通。`,signature:`领航员　Chester`,stamp:`密`},air:{issuer:`气闸出入登记　／　末班车`,title:`去程比回程晚了整整一生`,body:`04:06　Chester 出舱。随身携带汽车钥匙一枚。
04:07　Haoyang 出舱。携带一颗恒星，装在保温杯里。
04:08　Ollie 逆向通过气闸，咬着第七位乘客的衣袖。

这条记录里的衣袖，跟你现在穿的那件一模一样。`,signature:`目的地　昨日以南`},listener:{issuer:`皇家天文台　／　飞行器具补遗`,title:`听潮鳐的故乡`,body:`Thomas 把烟盒贴在收音机上，录下最后一班海浪。后来地球没了，他把那三十秒寄给我，要我替海找个地方住。

我给它装了鳍。

它游到天窗底下时，偶尔会把影子投在舱壁上。你沿着那道影子走，正好是从停车场到我们那张桌子的距离。`,signature:`Haoyang　画在页边的小字`,stamp:`XIII`},return:{issuer:`昨日以南　→　1897　／　七号返程线`,title:`第七盏车灯`,body:`二、三、五。看见了。

现在是凌晨四点零六分。All 在门口磨蹭，Big P 跟老板打第二遍招呼。Thomas 借了火，Jamie 把杯子挨个倒满。Haoyang 对着那台破相机骂了半天。

再过十一分钟，这条公路就会从所有星图上消失。

你慢点开。我们等你。`,signature:`Chester　发报前十一分钟`,stamp:`收讫`},extra:{issuer:`七号线　／　补发一张曝光过度的相片`,title:`全员到齐`,body:`照片背面写着七个人的名字。你认出了自己的笔迹。

画面下沿有一小片失焦的金色。快门落下时，Ollie 为了踩中踏板，把两只耳朵都使上了劲。

那天夜里，整座宇宙只剩一颗星。
仔细看，在你们身后。是夜宵店没关的灯。`,signature:`快门时间　04:17:00`,stamp:`补报`},coda:{issuer:`卷末空白　／　两个人的声音`,title:`宇宙散场以后`,body:`「Haoyang，烧完这颗星，我们还能回去吗？」

「回哪儿？」

一阵很长的笑声。有人在远处喊，说车停错边了。

Chester 关掉引擎。你终于听清了当年被风吹掉的那句话。

「那就让永恒在外面等一会儿。」`,signature:`五卷磁带的底噪重叠之处`,stamp:`∞`}},h=[[`All 的潜水艇`,`那晚暴雨，车开进积水，排气管咕噜咕噜地响。All 一本正经地关掉雨刷，宣布全体下潜。

我们笑得前仰后合。谁也没问他为什么还不发车。

好多年以后你才发现，后视镜里有个人正拼命跑来。All 一直在等他。`],[`一声给现在，一声给以后`,`Big P 每次见面都说两遍嗨。Chester 嫌他浪费时间。

「第一声给今天的你。第二声存着，以后咱俩要是老糊涂了，见面还可以从头认识。」

你把录音倒回去。第二声里，几十年后的你笑了一下。`],[`Thomas 借了一点火`,`离日出还有四分钟。Thomas 弹了弹烟盒，问身边的 Haoyang 有没有火。

他把手伸过天际线，拧亮了太阳。

Thomas 沉默了很久，把烟别回耳朵上。
「行。这个留着看吧。」`],[`Jamie 的第七只杯子`,`散伙那天，Jamie 硬要跟每个人单独碰一次杯。碰到你，杯子停在半空。

「刚才那一下不算。你没看我。」

后来你走过无数个平行世界，认出他的办法一直没变。举杯，等他看向你的眼睛。`],[`公路的尽头向左转`,`这卷没有署名。发动机盖过了前半句，后半句是你自己的声音。

「……要是将来能穿越时间，你们打算去哪儿？」

七个人报了七个不同的年份。车开出十公里，Chester 突然掉头。

「先回去吧。刚才那一段，风特别好。」`]],g=u.map(({title:e,note:t},n)=>{let r=`sideB`+n,[i,a]=h[n];return m[r]={issuer:`B 面　／　0`+(n+1)+`　 `+e,title:i,body:a,signature:t},r});function _(e,t=!1){document.body.classList.add(`exploring`);let n=e=>document.getElementById(e);n(`hud`).insertAdjacentHTML(`beforeend`,`
    <div id="sight"></div>
    <div id="caption" role="status"></div>
    <div id="objective" hidden></div>
    <div id="interaction" hidden><span id="detail"></span><div><kbd>E</kbd><span id="action"></span></div></div>
    <div id="arrival"><small>ROYAL OBSERVATORY　 /　 1897</small><strong>${t?`昨日以南`:`第十三声钟`}</strong>
      <div>${t?`Haoyang 把信留在左边的书桌上。右手边，417 号箱。`:`进门左手，书桌上的值夜簿还摊着。`}</div>
      <span>点击画面环顾　 ·　 WASD 行走　 ·　 E 互动　 ·　 J 笔记</span>
    </div>
    <div id="folio" hidden role="dialog" aria-label="文书">
      <article><small></small><h2></h2><p></p><div></div><b></b></article>
      <span></span>
    </div>
    <div id="tools">J　笔记　 ·　 F　细看　 ·　 Esc　释放鼠标</div>`),document.querySelector(`.brand small`).textContent=`皇家天文台　 /　 1897`,document.querySelector(`#options p:last-of-type`).innerHTML=`点击画面锁定鼠标，Esc 释放<br>WASD 行走　Shift 快走　按住 C 俯身<br>E 操作　F 细看　J 笔记　M 静音<br>H 隐藏界面　方向键也可环顾`,n(`options`).insertAdjacentHTML(`beforeend`,`<button id="restart">重新开始本章</button>`);let r=n(`sight`),i=n(`interaction`),a=n(`caption`),o=n(`folio`),s=n(`arrival`),c=n(`objective`),l=n(`tools`),u=0,d=0,f=0,p=!1,m=!1,h=(e,t)=>{e.textContent!==t&&(e.textContent=t)};function g(){m=!0,f=performance.now()}function _(e,t=3.3){m&&(s.hidden=!0,h(a,e),u=performance.now()+t*1e3,a.classList.add(`visible`))}function v(e,t){n(`hud`).hidden=!1,s.hidden=!0,o.hidden=!1,o.querySelector(`article`).scrollTop=0;for(let[n,r]of Object.entries({small:e.issuer,h2:e.title,p:e.body,"article div":e.signature,b:e.stamp??``,span:t}))h(o.querySelector(n),r);p=!0}function y(){p=!1,o.hidden=!0}function b(){d=performance.now()+8300}function ee(t,o,m,g){let _=performance.now();(_-f>13600||t)&&(s.hidden=!0);let v=p||!n(`options`).hidden;document.body.classList.toggle(`reading`,p),document.body.classList.toggle(`immersed`,document.pointerLockElement===e),_>=u&&a.classList.remove(`visible`),a.hidden=v,l.hidden=v||!s.hidden||!!t,c.hidden=v||!m||_>=d||_<u,c.hidden||h(c,m),r.hidden=v,r.classList.toggle(`target`,!!t),r.classList.toggle(`focused`,g),i.hidden=v||!t,t&&(h(n(`action`),t),h(n(`detail`),o))}return{start:g,draw:ee,close:y,say:_,page:v,guideFor:b,get open(){return p},dismiss(){s.hidden=!0}}}var v=new e(0,2.25,0),y=new e(0,1.05,-7.1),b=new e(0,1.36,7.9);function ee(){let t,n,r,i,a=!1,o=0,s=0,c,l=[];function u(e){let i=t.createGain();if(e){let a=t.createPanner();a.panningModel=`equalpower`,a.refDistance=1.35,a.rolloffFactor=1.25,a.positionX.value=e.x,a.positionY.value=e.y,a.positionZ.value=e.z,i.connect(a),a.connect(n),a.connect(r)}else i.connect(n);return i}function d(){if(window.AudioContext){if(!t){t=new AudioContext,n=t.createGain(),n.gain.value=a?0:.65,n.connect(t.destination),r=t.createDelay(),r.delayTime.value=.087;let e=t.createGain(),o=t.createBiquadFilter();e.gain.value=.225,o.frequency.value=1720,r.connect(o),o.connect(e),e.connect(r),e.connect(n),i=t.createBuffer(1,t.sampleRate,t.sampleRate);let s=i.getChannelData(0);for(let e=0;e<s.length;e++)s[e]=2*Math.random()-1;for(let[e,n]of[73.42,110,147.4,48.9].entries()){let r=t.createOscillator(),i=t.createGain();r.frequency.value=n,i.gain.value=0,r.connect(i),i.connect(u(e===3?y:v)),r.start(),l.push({source:r,amp:i})}document.addEventListener(`visibilitychange`,()=>{document.hidden?t?.suspend():t?.resume()})}t.state===`suspended`&&t.resume()}}function f(){return a=!a,t&&n.gain.setTargetAtTime(a?0:.65,t.currentTime,.025),a}function p(e,n,r=1,o=0){if(!t||a||t.state!==`running`)return;let s=t,c=s.currentTime+o,l=u(n);function d(e,t,n,a=0,o=1,u=!1){let d=c+a,f=s.createGain();if(f.gain.setValueAtTime(1e-5,d),f.gain.exponentialRampToValueAtTime(t,d+Math.min(.022,n*.1)),f.gain.exponentialRampToValueAtTime(1e-5,d+n),f.connect(l),u){let t=s.createBufferSource(),a=s.createBiquadFilter();t.buffer=i,t.loop=!0,a.type=`bandpass`,a.Q.value=.74,a.frequency.value=e*r,t.connect(a),a.connect(f),t.start(d,Math.random()*.6),t.stop(d+n)}else{let t=s.createOscillator();t.frequency.setValueAtTime(e*r,d),t.frequency.exponentialRampToValueAtTime(e*r*o,d+n),t.connect(f),t.start(d),t.stop(d+n)}}switch(e){case`tide`:d(730,.022,1.55,0,1,!0),d(880,.034,1.98,.04,1.002),d(883.2,.019,1.42,.061,.999),d(1320,.021,1.56,.33),d(2202,.008,.87,.36);break;case`click`:d(1180,.09,.062),d(325,.136,.11,.015,.56),d(3560,.15,.05,0,1,!0);break;case`tap`:d(691,.092,.08),d(212,.12,.093,.009,.6);break;case`bell`:case`key`:for(let[t,n]of[1,2.008,2.71,4.14].entries())d((e===`bell`?586:998)*n,.087/(1+t),(e===`bell`?2.9:.82)/(1+.36*t));break;case`signal`:d(659.25,.117,.44),d(988,.032,.32);break;case`wood`:d(418,.138,.59,0,1,!0),d(132,.14,.2,.415,.6),d(860,.043,.17,.42);break;case`steam`:d(2960,.084,1.86,0,1,!0),d(750,.054,1.17,.08,1,!0);break;case`wheel`:for(let e=0;e<7;e++)d(433,.088,.09,e*.067,.52),d(1900,.06,.08,e*.067,1,!0);break;case`step`:d(124,.073,.17,0,.55),d(728,.063,.22,.015,1,!0),d(1550,.027,.27,.046);break;case`page`:d(2110,.083,.28,0,1,!0),d(768,.058,.26,.086,1,!0);break;case`motor`:d(81,.13,2,0,1.9),d(309,.082,2.3,.09,1,!0)}}function m(n,r,i,u){if(!t||a)return;let d=t.listener;if(d.positionX.value=n.x,d.positionY.value=n.y,d.positionZ.value=n.z,d.forwardX.value=r.x,d.forwardY.value=r.y,d.forwardZ.value=r.z,c){let e=Math.hypot(c.x-n.x,c.z-n.z);e<.44&&(o+=e),o>.668&&(o%=.668,p(`step`,void 0,.93+Math.random()*.14+(Math.hypot(n.x,n.z)<3.5?.27:0))),c.copyFrom(n)}else c=n.clone();i-s<.057||(Math.floor(i)>Math.floor(s)&&p(`tap`,new e(-4.76,3.87,-5.76),1.4),Math.floor(i*2.2)>Math.floor(s*2.2)&&e.Distance(n,y)<4&&p(`step`,y,.63),s=i,l.forEach(({amp:e,source:n},r)=>{e.gain.setTargetAtTime((.022+.006*Math.sin(i*(r+.6))+.029*u.charge)/(1+r*.45),t.currentTime,.06),n.detune.setTargetAtTime(7*Math.sin(i*.41+r)+u.charge*(r===3?300:104),t.currentTime,.16)}))}function h(){p(`wheel`,b),p(`motor`,b,1,1.61),p(`motor`,b,.84,6.25),p(`wheel`,b,.86,8.52)}function g(e){if(d(),!t)return;let r=t.createGain(),a=t.createPanner(),o=t.createOscillator(),s=t.createBufferSource(),c=t.createBiquadFilter(),l=t.createGain(),u=t.createGain();o.frequency.value=74,l.gain.value=0,o.connect(l).connect(r),s.buffer=i,s.loop=!0,c.type=`bandpass`,c.frequency.value=4400,u.gain.value=0,s.connect(c).connect(u).connect(r),o.start(),s.start();let f=e=>{l.gain.setTargetAtTime(e?.008:0,r.context.currentTime,.065),u.gain.setTargetAtTime(e?.006:0,r.context.currentTime,.065)};e.addEventListener(`playing`,()=>f(!0));for(let t of[`pause`,`waiting`,`ended`,`emptied`,`error`])e.addEventListener(t,()=>f(!1));return a.panningModel=`equalpower`,a.refDistance=2.1,a.rolloffFactor=.58,t.createMediaElementSource(e).connect(r).connect(a).connect(n),(e,t)=>{let n=r.context.currentTime;a.positionX.setTargetAtTime(e.x,n,.04),a.positionY.setTargetAtTime(e.y+.34,n,.04),a.positionZ.setTargetAtTime(e.z,n,.04),r.gain.setTargetAtTime(t,n,.038)}}function _(e){let i=fetch(e).then(e=>{if(!e.ok)throw Error(`Audio `+e.status);return e.arrayBuffer()}).catch(e=>(console.warn(e),null)),o,s,c,l;function u(e){if(t){if(!s){let e=t;s=e.createPanner(),s.refDistance=1.72,s.rolloffFactor=1.04,s.panningModel=`equalpower`;let a=e.createBiquadFilter();a.type=`lowpass`,a.frequency.value=7600,c=e.createGain(),c.connect(a).connect(s).connect(n);let l=e.createGain();l.gain.value=.13,s.connect(l).connect(r),i.then(async t=>{t&&(o=await e.decodeAudioData(t))}).catch(e=>console.warn(e))}s.positionX.value=e.x,s.positionY.value=e.y,s.positionZ.value=e.z}}function d(e,n,r,i){if(!o||!t||!c||a||t.state!==`running`)return!1;let s=t.currentTime;return l?.stop(s+.012),l=t.createBufferSource(),l.buffer=o,l.playbackRate.value=r,c.gain.cancelScheduledValues(s),c.gain.setTargetAtTime(0,s,.003),c.gain.setTargetAtTime(i,s+.012,.0025),l.connect(c),l.start(s+.012,e,n),!0}return{move:u,emit:d,get ready(){return!!o}}}return{unlock:d,toggle:f,play:p,update:m,door:h,transport:g,samples:_}}function te(e,o=!1){let s=e.getTransformNodeByName(`LineDesk`),c=d(`Paper throat`,{width:.076,height:.006,depth:.013},e);c.parent=s,c.position.set(0,.923,-.036),c.material=e.getMaterialByName(`Soot`),c.isPickable=!1;let l=new i(`Incoming telegram`,e);l.parent=s,l.isPickable=!1,l.position.set(0,.925,-.036);let u=new r(`Cable office`,e),f=new a(`Letterpress`,{width:256,height:512},e,!1),p=f.getContext();p.fillStyle=`#e8ce93`,p.fillRect(0,0,256,512),p.textAlign=`center`,p.fillStyle=`#492e14`,p.font=`bold 28px Georgia`,p.fillText(`RECEIVED`,128,66),p.font=`20px monospace`,p.fillText(o?`SOUTH / 04:06`:`BLACKWATER`,128,102),p.fillRect(20,123,216,3),p.font=`bold 38px monospace`,p.fillText(`−11 MIN`,128,194),p.fillStyle=`#892e16`;for(let e of[1,2,4])p.beginPath(),p.arc(39+e*44,255,13,0,Math.PI*2),p.fill();p.font=`25px Georgia`,p.fillText(o?`CHESTER`:`S.  T.`,128,328);for(let e=0;e<512;e+=20)p.fillRect(6,e,4,7),p.fillRect(246,e,4,7);f.update(!1),u.diffuseTexture=f,u.specularColor=t.Black(),u.emissiveColor.set(.087,.065,.041),u.backFaceCulling=!1,u.twoSidedLighting=!0,l.material=u;let m=new n,h=new Float32Array(150),g=new Float32Array(h.length),_=new Float32Array(100),v=[],y=-1;function b(e){for(let t=0;t<=24;t++){let n=t/24,r=n*e*1.72,i=.089;for(let e=0;e<2;e++){let n=t*6+e*3;h[n]=(e-.5)*.068,h[n+1]=i*Math.sin(r),h[n+2]=i*(Math.cos(r)-1),g[n+1]=Math.sin(r),g[n+2]=Math.cos(r)}let a=1-e*(1-n);_[4*t+1]=_[4*t+3]=a,_[4*t+2]=1}}for(let e=0;e<48;e+=2)v.push(e,e+2,e+1,e+1,e+2,e+3);return b(1),m.positions=h,m.normals=g,m.uvs=_,m.indices=v,m.applyToMesh(l,!0),e=>{y!==e&&(y=e,l.isVisible=e>0,e&&(b(e),l.updateVerticesData(`position`,h),l.updateVerticesData(`normal`,g),l.updateVerticesData(`uv`,_)))}}var x=`fm.observatory.07.v1`,S=e=>Array.from({length:5},(t,n)=>o(e,n)?`●`:`○`).join(`  `),ne=[`日冕仪`,`差动机`,`回流场`,`相位仪`],re=[`工时簿里划掉了整整十一分钟。`,`夹层里的潮汐表写着「警钟要早于潮头」。`,`铜屑里压着一张钥匙的拓印。`,`这几页都画着造雾钟的齿轮。`,`底板有两道茶杯留下的圆印。`,`值班表上，母女两人的名字交替出现。`,`夹子里有一朵压干的海石竹。`,`背板刻着一艘小小的渡船。`,`一袋换下来的旧钟针。`,`这里放着旧海缆剪下的两截断线。`,`一叠没有写收件人的明信片。`,`磨坏的发条装在信封里。`],C=[.55,1.14,2.38],ie=[`一张超速罚单。Chester 在限速四十的路上开到了光速。`,`Haoyang 用铅笔圈出了凌晨四点十七分。`,`铜屑里压着一张钥匙的拓印。`,`All 画的潜水艇。仔细看，底下有四个轮子。`,`杯底的圆印旁写着 Jamie 的规矩，碰杯要看着对方。`,`Big P 给值班簿上的每个名字都打了两遍勾。`,`夹子里压着一朵褪色的花，花瓣上写着 hihi。`,`背板刻着一行字，昨日以南，再开十公里。`,`Thomas 的打火机，里面装着一小片清晨。`,`一张旧唱片的中心纸标。背面画着听潮鳐的骨架。`,`七张不同年份的明信片，寄往同一家夜宵店。`,`一只空信封，上面写着「替 Ollie 留一块」。`];function w(e,t,n,r,i,a,u,d){let h=d?m:p,v=d?ie:re,y=_(n,!!d),b=ee(),w=l(e,r,t.obstacles),T=f(e),E=t.camera.position,D=t.heading,O=T.find(`line`).p,ae=te(e,!!d),oe=document.getElementById(`options`),se=new URLSearchParams(location.search).has(`verify`),k=d?.(t,b,y,se,me),A=new Set,ce=new Set,j=2,M=!1,N=!1,P=!1,F=!1,I=0,le=-100,ue=-100,L=0,R=-10,de=0,fe=0,z,B,V=-1,H=``,pe=0;function U(){if(!se)try{localStorage.setItem(x,JSON.stringify({pressure:j,carrying:M,contacts:r.contacts,key:r.key,armed:r.stage===`armed`,found:[...A,...ce],coils:r.coils,lamps:r.lamps}))}catch{}}if(!se)try{let e=JSON.parse(localStorage.getItem(x)||`null`);if(e){[2,4,6].includes(e.pressure)&&(j=e.pressure),Number.isInteger(e.contacts)&&e.contacts>=0&&e.contacts<32&&(r.contacts=e.contacts);for(let t of e.found??[])Object.hasOwn(h,t)?A.add(t):Object.hasOwn(m,t)&&ce.add(t);M=!!e.carrying,r.key=!!e.key,r.bar=j,r.locked=r.contacts===22,e.armed&&r.key&&r.locked&&j===6&&(r.stage=`armed`,r.charge=1,r.echo=!0),(M||r.key)&&(w.keyPlace(r.key?`socket`:`pocket`,!0),w.drawer(2,!1));for(let t of[`coils`,`lamps`])Array.isArray(e[t])&&e[t].length===r[t].length&&(r[t]=e[t].map(Boolean))}}catch{}let W=e=>A.has(e);function G(){return d&&W(`return`)&&g.every(W)&&!W(`coda`)?(A.add(`coda`),!0):!1}function me(e){let t=g[e];if(W(t))return;A.add(t);let n=G();U(),y.say(`B 面　·　`+h[t].title+(n?`　另有一段卷末录音`:``)+`　　J 后按 ← 翻阅`,5)}G()&&U();let K=e=>e%6==1&&!W(`wax`),he=()=>W(`margin`)&&W(`wax`)&&W(`cargo1`),q=()=>W(`slip`)||W(`cargo2`),J=()=>r.key&&j===6&&r.locked,ge=()=>{F&&b.unlock()},Y=e=>{P=e,t.control.focus(e)};function X(e,n=-1){if(Y(!1),a(!1),t.control.pause(!0),H=e,V=n,n>=0)y.page(n?h[e]:be(),`←　${n+1} / ${A.size+1}　→　 翻页　　 J　收起`);else{A.add(e);let t=G();y.page(h[e],t?`笔记末页多了一段录音　 ·　 J 后按 ← 翻阅`:`E　收起　　 J　翻阅笔记`),U()}b.play(`page`)}function Z(){H=``,V=-1,t.control.pause(!1),y.close(),b.play(`page`,void 0,.86)}function _e(e){y.open?Z():X(e)}function ve(e){let t=[`index`,...A],n=(V+e+t.length)%t.length;X(t[n],n)}function Q(){return r.stage===`armed`?[T.find(`line`),`七号发报台`,he()?`纸带尽头还压着一行电文。`:`时序核心已锁定。再听一次回电，或在舱内自由调查。`]:!M&&!r.key&&!W(`log`)?[T.find(`book`),`入口左侧的值夜簿`,`走近书桌，低头查看摊开的星图。`]:!M&&!r.key?[T.find(`drawer`,2),`03 号抽屉`,`值夜簿下方有一只半开的上层抽屉。按住 C 俯身，拉开后取走钥匙。`]:j===6?!r.locked&&!q()?[T.find(`paper`),`分规下的校线单`,`回到放着值夜簿的书桌。靠近桌沿的小纸片上记着接线顺序。`]:r.locked?[T.find(`line`),`主机前的黄铜发报台`,r.key?`落下电键，保持线路畅通。`:`找三盏小灯的独立铜台，插入钥匙。`]:[T.find(`navigator`),`东侧大绿屏`,`面向导航台下排拨杆，按数字 1 到 5 调整对应线路。实心接通，空心断开。`]:[T.find(`valve`),`独立调压罐`,`入口右手边的矮罐上有只红轮。转到六格，听棘爪落下。`]}function ye(e){let t=e.p.x-E.x,n=e.p.z-E.z,r=Math.atan2(-D.z*t+D.x*n,D.x*t+D.z*n);return[`↑ 前方`,`↗ 右前`,`→ 右侧`,`↘ 右后`,`↓ 身后`,`↙ 左后`,`← 左侧`,`↖ 左前`][(Math.round(r*4/Math.PI)+8)%8]+`　`+Math.hypot(t,n).toFixed(1)+` m`}function be(){let[e,t,n]=Q();return{issuer:d?`昨日以南　／　B 面回忆　`+g.filter(W).length+` / 5`:`夜班笔记　/　`+(r.stage===`armed`?`线路就绪`:`未完的交接`),title:t,body:n+`
`+ye(e)+`

`+(M?`钥匙已收好`:r.key?`钥匙已入座`:`尚缺发条钥匙`)+`　 ·　 `+j+` 格汽压
现在线路　`+S(r.contacts)+`
`+(q()?`校线记录　`+S(22):`未抄录校线单`)+`

`+(d?`入口右侧 417 号箱　·　取带交给 Ollie
每卷首次播放时，会在这里添上一页回忆。`:`E 操作　 F 细看　 C 俯身　 M 静音
点击画面环顾，Esc 释放鼠标。`),signature:`已收录 `+A.size+` 件文书`}}function xe(e){let t=e.i;switch(e.type){case`book`:return[t?`翻阅试验手记`:`翻阅值夜簿`,`天文台　 /　 测绘室`];case`paper`:return[t?`拾起纸角的便笺`:`查看分规下的校线单`,``];case`drawer`:{let e=w.drawers[t].extension>.31;return[e?t===2&&!M&&!r.key?`取出发条钥匙`:K(t)?`拆开夹层信封`:`推回抽屉`:`拉开抽屉`,`№ 0`+(t%6+1)+(e?`　·　 `+(t===2&&!M&&!r.key?`有东西在发亮`:`已拉开`):``)]}case`lamp`:return[r.lamps[t]?`熄灭台灯`:`拉亮台灯`,``];case`tea`:return[`察看茶杯`,``];case`chair`:return[`检查皮椅`,``];case`case`:return[`查验货签`,`伦敦货栈　 /　 `+(417+t*31)];case`valve`:return[j===6?`检查止回阀`:`转动红轮`,`调压罐　 /　 `+j+` 格　 ·　 `+(j===6?`已稳压`:`每转两格`)];case`pump`:return[`开启排汽阀`,`冷凝机　 /　 0`+(t+1)];case`coil`:return[r.coils[t]?`断开旁路`:`接入旁路`,`感应管　 /　 0`+(t+1)];case`clock`:return[`听取报时`,`子午钟　 /　 `+[`本地`,`东经十五度`,`西经三十度`,`东经四十五度`][t]];case`hatch`:return[i.state.unlock>.1?`检查内闸`:`开启气闸`,`隔离室`];case`line`:return[r.stage===`armed`?`取回电文`:r.stage===`winding`?`听取回音`:M?`插入发条钥匙`:J()?`按下电键`:`检查电路`,`七号发报台　 /　 `+(r.key?`●`:`○`)+`　`+(j===6?`●`:`○`)+`　`+(r.locked?`●`:`○`)];case`navigator`:case`switch`:return[r.locked?`复听接通信号`:e.type===`switch`?`拨动 `+(t+1)+` 号开关`:`试听线路`,r.locked?d?`昨日以南　 /　 已接通`:`雾钟线　 /　 已接通`:`1 — 5　 `+S(r.contacts)+(q()?`　 /　 目标 `+S(22):`　 /　 拨杆`)];case`repeater`:return[`测试回路`,ne[t]];case`dial`:return[`核对表盘`,`主机　 /　 `+[`子午`,`东向`,`背面`,`西向`][t]];case`core`:return[`观测星核`,r.stage===`armed`?`回路已锁定`:`时序容器`];case`pane`:return[`迎光查看玻璃`,`西窗`]}}function $(e,t){for(let n=0;n<5;n++)b.play(o(t,n)?`signal`:`tap`,e,o(t,n)?1:.68,.29*n)}function Se(e,t){r.locked?$(t.p,r.contacts):(r.contacts^=1<<e,r.locked=r.contacts===22,r.test=.6,b.play(`click`,t.p,o(r.contacts,e)?1.12:.82),r.locked&&($(t.p,22),b.play(`bell`,t.p,.75,1.58),y.say(d?`公路尽头亮起了车灯。主机前的发报台已接通。`:`雾钟线接通。主机前的发报台亮起了绿灯。`)))}function Ce(e,t){let n=w.drawers[e];if(n.age<1)return;let i=n.extension>.31;if(i&&e===2&&!r.key&&!M)M=!0,w.keyPlace(`pocket`),b.play(`key`,t),X(`key`);else if(i&&K(e))X(`wax`);else if(w.drawer(e,!i),b.play(`wood`,t,i?.79:1),!i){let t=e===2&&!r.key&&!M?`铜钥匙躺在纸页上。再按 E 取出。`:K(e)?`底板下似乎还粘着一封信。`:v[e];y.say(t)}}function we(e){let{p:t,i:n}=e;switch(e.type){case`drawer`:Ce(n,t);break;case`paper`:_e(n?`margin`:`slip`);break;case`book`:_e(n?`charts`:`log`);break;case`case`:_e(`cargo`+n);break;case`lamp`:r.lamps[n]=!r.lamps[n],b.play(`click`,t),r.lamps[n]||y.say(d?n?`灯罩里透出一行针孔字。底片藏在值夜簿下的 02 号。`:`灯丝暗下去，桌上浮出七只杯子的圆印。`:n?`灯罩里透出一行针孔字：船票在值夜簿下的 02 号。`:`灯丝熄灭。一道水痕从杯底延伸到抽屉边缘。`);break;case`chair`:b.play(`wood`,t,.57),y.say(n?`靠背后有张旧货单，指向拱窗边的光学箱。`:`扶手的皮面留下了指甲印。座垫还温着。`);break;case`tea`:b.play(`key`,t,1.61),y.say(d?n?`杯底是 Jamie 的笔迹。「这回看着我。」`:`杯沿还烫手。标签上写着「Haoyang 的备用太阳，勿饮」。`:n?`杯底刻着一只戴礼帽的海鸥。`:`茶还在冒热气。值班簿却已经三年无人签字。`);break;case`valve`:if(j===6){y.say(`止回阀已锁住。汽压稳定在六格。`),b.play(`tap`,t);break}j+=2,r.vent=1,b.play(`wheel`,t),b.play(`steam`,t,1,.12),j===6?(b.play(`bell`,t,.5,.63),y.say(`六格。棘爪扣住了。`)):y.say(`压力上升到四格。铜箍上刻着一枚 VI。`);break;case`coil`:r.coils[n]=!r.coils[n],b.play(`wheel`,t,1.32),b.play(`bell`,t,2**([0,2,4,5,7,9,11,12][n]/12)*.5,.29),y.say(r.coils[n]?`灯丝发出一个清晰的音。`:`旁路已断开。`,1.5);break;case`pump`:r.boost[n]=1,b.play(`steam`,t),b.play(`motor`,t,.76);break;case`clock`:b.play(`bell`,t,.71+n*.09),b.play(`bell`,t,.531,.82),y.say(`第二声从机芯里传出，比钟摆迟了一瞬。`);break;case`pane`:b.play(`key`,t,.86),y.say(d?`玻璃上的字是从外面写的。「昨日以南，营业至宇宙尽头。」`:`玻璃上有一行反写的字：海燕号还有四十七盏灯。`);break;case`repeater`:r.test=1,b.play(`click`,t),$(t,22),y.say([`收到了三次脉冲。分规下有抄本。`,`回音比发送早了十一分钟。`,d?`西案有 Haoyang 写下的目的地坐标。`:`西案的试验手记里夹着一段海缆。`,`返送线路接到东侧的大绿屏。`][n]);break;case`navigator`:$(t,r.locked?r.contacts:22),r.test=.85,y.say(r.locked?d?`Chester 在另一头闪了三下车灯。`:`海缆另一端正在收听。`:`五拍中有三声长音。按 1—5 拨动开关，对照分规下的校线单。`,4.4);break;case`switch`:Se(n,e);break;case`hatch`:if(I<fe){X(`air`);break}i.cycle()&&(fe=I+10,b.door(),y.say(`外门仍在隔离。再按 E 检查内闸。`));break;case`core`:Y(!P),b.play(`bell`,t,.43),y.say(r.stage===`armed`?`星核已稳住。发报台上多出了一截纸带。`:`玻璃里映出了三道短痕，恰好朝向黄铜发报台。`);break;case`dial`:b.play(`tap`,t),y.say(`四只钟各走各的时区。只有秒针，总是一起越过十二。`);break;case`line`:if(r.stage===`armed`){X(he()&&W(`return`)?`extra`:`return`);break}if(r.stage===`winding`){y.say(`电键正在自行起落……`);break}if(M){M=!1,r.key=!0,w.keyPlace(`socket`),b.play(`key`,t),b.play(`click`,t,.68,.48),y.say(J()?`钥匙咬合。三盏灯都亮了。`:`钥匙咬合。`+Q()[2],4.2);break}if(!J()){b.play(`tap`,t),y.say(Q()[2],4);break}le=I,r.stage=`winding`,ue=I,L=0,b.play(`tap`,t),b.play(`motor`,t),y.say(`线路保持。等候回音。`,2.4)}U()}function Te(e){if(!F||!oe.hidden)return;if(y.open){e===void 0&&Z();return}if(e===void 0&&k?.action()){Y(!1);return}if(!z&&e===void 0&&u?.selected){if(I-R<1.8)return;R=I,u.greet(),A.has(`listener`)||(A.add(`listener`),U(),y.say(`听潮鳐　 ·　 笔记末页多了一则旧批注。`));return}if(!z||e!==void 0&&z.type!==`switch`&&z.type!==`navigator`)return;let t=z.type===`valve`?.54:z.type===`line`?.7:.115;B?.type===z.type&&B.i===z.i&&I-R<t||(R=I,B=z,e===void 0?we(z):(Se(e,z),U()))}function Ee(e){if(!F||e.altKey||e.ctrlKey||e.metaKey||e.repeat)return;ge();let t=e.code;!oe.hidden&&(t===`Escape`&&a(!1),t!==`KeyH`)||(t===`KeyM`?y.say(b.toggle()?`声音已关闭`:`声音已开启`,1.4):!y.open&&k?.key(t)?(k.open&&Y(!1),e.preventDefault(),e.stopImmediatePropagation()):t===`KeyJ`?V>=0?(Z(),de=I+8.3,y.guideFor()):X(`index`,0):y.open?(t===`KeyH`&&e.stopImmediatePropagation(),t===`KeyE`||t===`Escape`||t===`Space`?Z():V>=0&&[`ArrowLeft`,`ArrowRight`,`KeyA`,`KeyD`].includes(t)&&ve(t===`ArrowLeft`||t===`KeyA`?-1:1)):(t===`KeyE`&&Te(),t===`KeyF`&&Y(!P),t===`Escape`&&Y(!1),/^Digit[1-5]$/.test(t)&&Te(Number(t.slice(-1))-1)))}window.addEventListener(`keydown`,Ee,!0),n.addEventListener(`pointerdown`,e=>{if(F){if(ge(),k?.open)t.control.pause(!0);else if(y.open)Z();else if(e.button===2)Y(!0);else if(e.button===0){if(N)Te();else if(e.pointerType===`mouse`&&n.requestPointerLock)try{Promise.resolve(n.requestPointerLock()).catch(()=>y.say(`可拖动鼠标环顾。`))}catch{}}}}),document.addEventListener(`pointerlockchange`,()=>{N=document.pointerLockElement===n,N||Y(!1)}),window.addEventListener(`pointerup`,e=>{e.button===2&&Y(!1)}),n.addEventListener(`contextmenu`,e=>e.preventDefault()),document.getElementById(`folio`).onclick=()=>Z();let De=document.getElementById(`restart`);De.onclick=()=>{if(performance.now()>pe)pe=performance.now()+4e3,De.textContent=`再次点击清除本章进度`,setTimeout(()=>De.textContent=`重新开始本章`,4e3);else{try{localStorage.removeItem(x),k?.reset()}catch{}location.reload()}};function Oe(e,t){I=e;let n=e-le,i=1-c((e-ue-.14)/.16);if(r.stage===`winding`){for(let e of C)i=Math.max(i,1-c((Math.abs(n-e)-.055)/.09));L<C.length&&n>=C[L]&&(r.flash=1,b.play(`tap`,O),b.play(`signal`,O,L===2?1.5:1),L++),r.charge=c(n/5.1),n>=6.4&&(r.stage=`armed`,r.echo=!0,r.flash=1,b.play(`bell`,O,.73),b.play(`bell`,O,1.099,.41),b.play(`wood`,O,1.48,.84),y.say(d?`Chester 的回电到了。去七号发报台取纸带。`:`发报机响了。纸带上有回电。`,5),U(),window.dispatchEvent(new CustomEvent(`future-machine:ready`,{detail:{line:7,offsetSeconds:-660}})))}r.flash=Math.max(0,r.flash-t*2.1),r.shaft+=t*(r.charge*(1.46+2.94*(1-c((n-4.8)/1.6)))+(r.locked?.13:0)),r.train+=t*(r.charge*.72+r.test*.48),r.test=Math.max(0,r.test-.64*t),r.vent=Math.max(0,r.vent-.61*t),r.boost.forEach((e,n)=>{r.pumps[n]+=t*(e*.71+(r.bar-2)*.036+r.charge*.27),r.boost[n]=Math.max(0,e-t*.39)}),w.step(t,j,i),ae(r.echo?c((n-6.4)/1.18):0);for(let e=0;e<w.drawers.length;e++){let t=w.drawers[e];if(t.age<1||t.seen){let n=T.find(`drawer`,e);n.p.copyFrom(s(t.root,0,-.027,.4)),n.r=t.extension>.25?.198:.149}t.seen=t.age<1}z=T.focus(E,D);let a=k?.tick(t,r.charge);u?.step(t,E,D,r,y.open||!oe.hidden),u?.chime()&&b.play(`tide`,u.position,r.stage===`idle`?.75:1);let o=a??(z?xe(z):u?.selected?[`静听`,``]:[``,``]),l=I<de?Q():null;y.draw(o[0],o[1],l?l[1]+`　 ·　 `+ye(l[0]):``,P),b.update(E,D,e,r)}function ke(){y.start(),F=!0,(A.size||M||j!==2||r.locked)&&y.say(`值夜记录已恢复　 ·　 J 查看笔记。`)}function Ae(){return{ollie:k?.inspect(),target:z?.type,index:z?.i,card:H,found:[...A],carrying:M,pressure:j,contacts:r.contacts,key:r.key,stage:r.stage,charge:r.charge,points:T.items.map(e=>[e.type,e.i,...e.p.asArray()])}}return{tick:Oe,start:ke,inspect:Ae}}export{w as explore};