// Earth Online v8-all — Chapter 1 Original TimeField, Nine-Life Book & Story Engine
// Verbatim content & mechanics preserved from reference/chapter1-live.html

export const CH1_MEDIA = {
  sound: "./assets/ch1/sound.mp3",
  sea: "./assets/ch1/sea.webp",
  morning: "./assets/ch1/morning.webp",
  past: "./assets/ch1/past.webp",
  present: "./assets/ch1/present.webp",
  future: "./assets/ch1/future.webp"
};

export function createTimeField(canvas, art) {
  const ctx = canvas.getContext('2d', {alpha:false});
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let seed=73281;
  const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  const stars=Array.from({length:175},()=>[random(),random(),.25+random()*1.4,random()]);
  const pearls=Array.from({length:95},()=>[random(),random(),random()]);
  const threads=Array.from({length:30},()=>[random(),random(),random()]);
  const images={};
  let width=0,height=0,frame=0,last=-Infinity,mode='',side=-1,hover=-1,start=0,weight=[0,0];
  const tau=Math.PI*2;
  function load(key,src) {
    if(!src)return;
    const image=new Image();
    image.onload=()=>{images[key]=image;refresh()};
    image.src=src;
  }
  load('sea',art.sea);
  load('morning',art.morning);
  function ellipse(x,y,rx,ry,fill) {
    ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,tau);ctx.fillStyle=fill;ctx.fill();
  }
  function plate(image,fx,fy,zoom,dx=0,dy=0) {
    const scale=Math.max(width/image.width,height/image.height)*zoom;
    const w=image.width*scale,h=image.height*scale;
    const x=Math.max(width-w,Math.min(0,(width-w)*fx+dx));
    const y=Math.max(height-h,Math.min(0,(height-h)*fy+dy));
    ctx.drawImage(image,x,y,w,h);
    return {x,y,w,h};
  }
  function wash(colors,x=0,y=0) {
    const g=ctx.createLinearGradient(x,y,width*.3,height);colors.forEach(([p,c])=>g.addColorStop(p,c));ctx.fillStyle=g;ctx.fillRect(0,0,width,height);
  }
  function glow(x,y,r,color) {
    const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,'rgba(140,166,177,0)');
    ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2);
  }
  function bead(x,y,r,opacity) {
    ctx.globalAlpha=opacity;
    const light=ctx.createRadialGradient(x-r*.35,y-r*.45,0,x,y,r);
    light.addColorStop(0,'#fff8d9');light.addColorStop(.53,'#d5e0dd');light.addColorStop(.85,'#94a5b0');light.addColorStop(1,'#4d6174');
    ellipse(x,y,r,r,light);ctx.globalAlpha=1;
  }
  function starLayer(t) {
    stars.forEach(([x,y,r,id])=>{ctx.globalAlpha=.18+.24*(1+Math.sin(t*.26+id*8));ellipse(x*width,y*height,r,r,'#e5ece6')});ctx.globalAlpha=1;
  }
  function sea(t,arrival) {
    if(images.sea) {
      plate(images.sea,.53,.46,1.04+.008*Math.sin(t*.12),Math.sin(t*.15)*width*.004);
      wash([[0,arrival?'#1420350e':'#13243a6c'],[.43,arrival?'#17263416':'#07172b91'],[1,'#111b2b7c']]);
    }else{
      wash([[0,'#172535'],[.47,'#536775'],[.61,'#aaac9e'],[1,'#263749']]);
      for(const [u,v,z] of pearls) {
        const depth=.14+v*v*.81;
        bead((u+.003*Math.sin(t*.2+u*11))*width,(.42+depth*.58+.035*Math.sin(u*11+v*4))*height,1+depth**3*height*.024,.31+.63*v);
      }
    }
    starLayer(t);
    if(arrival){
      const x=width*.69,y=height*.42+Math.sin(t*.5)*height*.006,r=Math.min(width*.12,height*.12);
      glow(x,y,r*2.5,'rgba(247,228,180,.25)');bead(x,y,r,.98);
      ctx.save();ctx.translate(x,y);ctx.rotate(-.48+.05*Math.sin(t*.2));
      ctx.beginPath();ctx.ellipse(0,0,r*.27,r*.98,0,Math.PI*.58,Math.PI*1.54);ctx.strokeStyle='#71869285';ctx.lineWidth=Math.max(.8,r*.016);ctx.stroke();ctx.restore();
    }
  }
  function endpoint(i) {
    const narrow=width/height<1.55;
    return [width*(i?(narrow?.75:.72):(narrow?.25:.36)),height*(i?(narrow?.34:.35):(narrow?.45:.39))];
  }
  function point(i,p,offset,t) {
    const end=endpoint(i),ease=Math.sin(p*Math.PI*.5),direction=i?1:-1;
    const curl=Math.sin(p*Math.PI*2.1+.4)*Math.sin(p*Math.PI);
    return [
      width*.53+(end[0]-width*.53)*ease+direction*width*.108*curl+offset*width*.09*Math.sin(p*Math.PI),
      height*.91+(end[1]-height*.91)*ease-height*.16*Math.sin(Math.PI*p)+offset*height*.14*Math.sin(p*Math.PI*1.6)*(1-p)+Math.sin(t*.28+p*12)*height*.003*Math.sin(Math.PI*p)
    ];
  }
  function paths(t) {
    sea(t,false);
    for(const i of [0,1]){
      weight[i]+=(Number(i===hover)-weight[i])*.13;
      const intensity=weight[i];
      const rgb=i?'165,216,232':'255,213,151';
      for(const [index,[drift,shift,speed]] of threads.entries()){
        const offset=(drift-.5)*1.22;
        ctx.beginPath();
        for(let j=0;j<=42;j++){const [x,y]=point(i,j/42,offset,t);if(j===0)ctx.moveTo(x,y);else ctx.lineTo(x,y)}
        ctx.strokeStyle='rgba('+rgb+','+(.09+shift*.18+intensity*.25)+')';
        ctx.lineWidth=index%7===0?2.1:1;ctx.stroke();
        const phase=(t*(.04+speed*.045)+shift)%1;
        const [x,y]=point(i,phase,offset,t);
        ellipse(x,y,1+shift*1.7,1+shift*1.7,'rgba('+rgb+','+(.55+intensity*.42)+')');
      }
      const [x,y]=endpoint(i);
      glow(x,y,Math.min(width,height)*(.073+.05*intensity),'rgba('+rgb+','+(.48+.28*intensity)+')');
    }
  }
  function bird(x,y,span,flap,opacity) {
    ctx.save();ctx.translate(x,y);ctx.fillStyle='rgba(37,36,39,'+opacity+')';
    ctx.beginPath();ctx.moveTo(0,1);ctx.quadraticCurveTo(-span*.48,-span*flap,-span,-span*.15);ctx.quadraticCurveTo(-span*.48,span*.06,0,span*.13);
    ctx.quadraticCurveTo(span*.55,span*.03,span,-span*.23);ctx.quadraticCurveTo(span*.36,-span*(flap+.05),0,1);ctx.fill();ctx.restore();
  }
  function morning(t){
    const early=side===0;
    const settle=reduced.matches?1:1-Math.exp(-t*.6);
    let bounds={x:0,y:0,w:width,h:height};
    if(images.morning) {
      bounds=plate(images.morning,early?.08:.94,early?.94:.08,1.04+settle*(early?.36:.46));
    } else {
      wash([[0,'#91a6b7'],[.42,'#ead8ac'],[.58,'#b8ad87'],[1,'#5b584d']]);
      const sunX=width*(early?.39:.54),sunY=height*.33;
      glow(sunX,sunY,height*.41,'rgba(255,227,153,.8)');
      for(let j=0;j<3;j++){
        ctx.beginPath();ctx.moveTo(0,height);
        for(let x=0;x<=width+4;x+=4){const u=x/width;ctx.lineTo(x,height*(.49+j*.065+.055*Math.sin(u*(8+j)+j)+.023*Math.sin(u*19-j)))}
        ctx.lineTo(width,height);ctx.closePath();ctx.fillStyle=['#92998d','#758878','#566b62'][j];ctx.fill();
      }
      ctx.fillStyle='#403d34';ctx.fillRect(width*.16,0,width*.018,height*.7);ctx.fillRect(width*.78,0,width*.016,height*.7);
      ctx.fillStyle='#8f7d62';ctx.fillRect(0,height*.66,width,height*.035);
      wash([[0,'#00000000'],[.7,'#00000000'],[1,'#b7a592']]);
    }
    if(early){
      const shaft=ctx.createLinearGradient(width*.15,height*.2,width*.73,height*.8);
      shaft.addColorStop(0,'#ffde9500');shaft.addColorStop(.48,'#ffe4a616');shaft.addColorStop(.54,'#ffe2a735');shaft.addColorStop(.64,'#ffe4a600');
      ctx.fillStyle=shaft;ctx.fillRect(0,0,width,height);
      for(const [x,y,z] of stars.slice(0,54)){const a=(x+t*.013)%1,b=(y-t*.014+20)%1;ellipse(a*width,b*height,.6+z,.6+z,'rgba(255,234,175,.43)')}
    }else{
      ctx.save();ctx.beginPath();ctx.rect(bounds.x+bounds.w*.637,bounds.y+bounds.h*.065,bounds.w*.27,bounds.h*.385);ctx.clip();
      for(let j=0;j<6;j++){
        const p=reduced.matches?.4+j*.065:((t*.22-j*.10+8.2)%1.65)-.2;
        bird(bounds.x+bounds.w*(.62+p*.32),bounds.y+bounds.h*(.21+.06*Math.sin(j*1.9)+p*.08),Math.min(width,height)*(.011+(j%3)*.0045),.22+.27*Math.sin(t*4.5+j),.72);
      }
      ctx.restore();
    }
    wash([[0,'#0f141520'],[.52,'#17151500'],[1,'#1818124a']]);
  }
  function paint(now) {
    if(!mode||!width||!height)return;
    const t=reduced.matches?2.3:Math.max(0,(now-start)/1000);
    if(mode==='origin')sea(t,true);
    if(mode==='choice')paths(t);
    if(mode==='focus')morning(t);
  }
  function tick(now) {
    frame=0;if(!mode||document.hidden)return;
    if(now-last>=40){paint(now);last=now}
    if(!reduced.matches)frame=requestAnimationFrame(tick);
  }
  function refresh(){cancelAnimationFrame(frame);frame=0;last=-Infinity;if(mode&&!document.hidden){paint(performance.now());frame=requestAnimationFrame(tick)}}
  function resize(){
    const rect=canvas.getBoundingClientRect();width=rect.width;height=rect.height;
    if(width<1||height<1)return;
    const ratio=Math.min(devicePixelRatio||1,1.5,Math.sqrt(1550000/(width*height)));
    canvas.width=Math.round(width*ratio);canvas.height=Math.round(height*ratio);ctx.setTransform(canvas.width/width,0,0,canvas.height/height,0,0);refresh();
  }
  new ResizeObserver(resize).observe(canvas);
  document.addEventListener('visibilitychange',refresh);reduced.addEventListener('change',refresh);
  return {
    set(next,index=-1){mode=next;side=index;hover=-1;weight=[0,0];start=performance.now();resize();refresh()},
    aim(index){hover=index;if(reduced.matches){weight=[Number(index===0),Number(index===1)];refresh()}}
  };
}

// One ball carries one starting profile. Everything after the draw is computed
// from that profile, the morning, and the player's chronological choices.

export const LifeBook = (() => {
  const paths = ['观察','联结','制作'];
  const ages = [8,15,24,39,62];
  const eras = {past:'过去',present:'现在',future:'未来'};
  const pick = list => list[Math.floor(Math.random()*list.length)];
  const places = {
    past: [
      ['1798','清代中国','苏州','城内印铺街坊','汉族家庭','吴语','阿棠'],
      ['1812','日本江户时代','江户','城内书市街坊','日本和人家庭','日语','春'],
      ['1821','荷兰','阿姆斯特丹','运河边的书商街','荷兰犹太人家庭','荷兰语与意第绪语','诺尔']
    ],
    present: [
      ['1964','中国','广州','公交总站附近的城区','汉族家庭','粤语','阿岚'],
      ['1963','巴西','累西腓','靠老城区的一片街区','自称非裔巴西人的家庭','葡萄牙语','露西亚'],
      ['1964','西班牙','瓦伦西亚','城市边缘的居民区','瓦伦西亚本地家庭','瓦伦西亚语与西班牙语','亚历克斯']
    ],
    future: [
      ['2186','虚构 · 极昼共同体','弧光城','人工天光下的居住环','多源移居民家庭','环城通用语与祖辈方言','泊'],
      ['2303','虚构 · 夜侧城邦','长暮城','围绕采光井生长的街区','自称夜侧人的家庭','夜侧通用语','伊素'],
      ['2247','虚构 · 轨道居住联盟','七号栖城','采用轮班天光的居民舱','多语移居者后代','舱内手语与共同语','安禾']
    ]
  };
  const homes = [
    {family:'和祖母、父亲同住',parent:'父亲做修补活，祖母料理家事',resource:'家中有一张可借用的工作台',gift:'制作',aid:'家里的工作台让你可以独自试坏一件东西再重来。'},
    {family:'由母亲照料，邻居轮流接送',parent:'母亲上轮班，邻居会照看你',resource:'认识许多日夜轮班的街坊',gift:'联结',aid:'借着接送你的街坊，你能约到一位白天总不在场的人。'},
    {family:'和父母、一个弟弟同住',parent:'一位照护别人，一位负责夜间值守',resource:'家里习惯逐天记下交班时间',gift:'观察',aid:'家里的交班本给了你一个办法，把先后次序逐项记清。'}
  ];
  const talents = [
    ['对位置变化敏感','观察','比对两次摆放，你很快找到被挪过的那处。'],
    ['容易记住别人的用词','联结','复述出对方自己的用词后，那个人愿意再多讲一件事。'],
    ['用手模仿动作很快','制作','你先摸清动作的次序，再做一个可以拿在手里的样本。']
  ];
  function birth(id, charIndex = -1) {
    if (!Object.hasOwn(places,id)) throw new Error('Unknown era');
    const row = (charIndex >= 0 && charIndex < places[id].length) ? places[id][charIndex] : pick(places[id]);
    const [year,region,city,where,culture,language,name]=row;
    const home=pick(homes),talent=pick(talents);
    const appearance=pick(['深棕眼睛，卷发','棕色眼睛，直发','褐色眼睛，波浪发']);
    const coloration=pick(['黑发，手臂上有浅色胎记','栗色头发，皮肤上有几粒小痣','深棕头发，肤色均匀','黑褐色头发，颈侧有一小块色斑']);
    const familyLook=pick(['与一位亲人的眉形很像','笑起来时和一位长辈一样有单侧酒窝','家族里几个人都有微翘的发梢','亲友对你像谁各执一词']);
    const health=pick(['未留下出生时的健康记录','出生记录未提到需要特别照料的事项','家人记下你左手的小指生来略弯','早年的记录提到，一侧耳廓天生多一道褶']);
    const body=pick(['惯用左手','对强光较敏感','容易长雀斑','双手都能灵活使力']);
    const frame=pick(['48 厘米 / 2.9 公斤','50 厘米 / 3.3 公斤','52 厘米 / 3.6 公斤']);
    return {id,age:eras[id],year,region,city,land:city+' · '+where,name,family:home.family,
      home,talent,fields:[['出生年代',year+' 年 · '+eras[id]],['国家／地区',region],['出生城市',city],['家庭与照料',home.family],['父母与生计',home.parent],['家庭文化自述',culture],['家中语言',language],['出生身长／体重',frame],['眼睛与发型',appearance],['发色与肤况',coloration],['家族外貌细节',familyLook],['出生时的身体记录',health],['身体特点',body],['最早显露的倾向',talent[0]],['手边的资源',home.resource]]};
  }

  // Each row carries a physical clue, a choice with an opportunity cost, and
  // a keepsake that can be used again many years later.
  const stories = {
    past: [
      ['地上的半张启事','一张寻物启事被风吹到你脚边。画上的物件缺了一角，街对面有人问你写了什么。再过一会儿，糨糊就会干透。',
        [['缺掉的那角','纸还留着半枚脚印。上面画着弯的东西，底下却写着“直柄”。'],['认不出的字','门口的老妇把纸转了半圈。她能形容那根柄，却读不出字。'],['柜台底下','印铺的废料盘里有三片薄纸和一小块木炭。']],
        [['去看真正的失物','要跑两个来回，错过第一次贴启事。','你看清木柄下有一道细裂，把辨认的依据画进小本。','裂纹小样'],['陪她找到失主','一张完整的纸也带不回去。','你学会她说“木柄”的另一种叫法。临走她教你用手比出弯度。','街坊的叫法'],['补画缺掉的一角','纸只够画一次，得先选最重要的线。','你用炭笔画了个弯钩，连隔壁孩子也能指认它。','弯柄图样']]],
      ['一张纸能印几个人','午后有人带来三件失物。师傅许你用最后一张纸印一面，入夜前就得揭版。',
        [['印版边缘','纸角能留下一道窄栏，够印一种标记。'],['绕来的人','两个来问的人都先指形状，再问名称。'],['一笔旧账','送消息的人走三趟才能到远街；今夜只够一次。']],
        [['给三物件编辨认号','字数少，只有仔细查过的人能用好它。','失主按一道旧划痕认出自家钥匙。多余的一张误领条被退回。','辨认号'],['留一栏街坊用语','让给别人的位置会挤掉你自己的署名。','本地叫法和另一种说法并排出现。第二天有人拿着俗名来认领。','双称小栏'],['刻一块通用轮廓版','先花掉余下的材料，下次换图才方便。','一枚简单的框可以印出匙、梳或勺。摊主也会用了。','轮廓印版']]],
      ['那封没有回音的回条','同一件东西有两个人来领。说明末尾的小记号印糊了，两人都坚持自己记得它。',
        [['一条夹线','内侧还有一段蓝线，先前的启事没有写出颜色。'],['迟来的人','一个来人讲得很快，另一个一直在看门口的队伍。'],['空白回条','把每个人的描述折起来，别人就看不见答案。']],
        [['遮住物件逐项核对','要延迟交还，今晚会有人失望。','两份描述只有一份说出了蓝线的位置。你记下了依据。','遮物核对表'],['让两人各自讲一遍','你要放下当天的印工，陪他们慢慢说。','你等到最后才听明白：一位是物主，一位是替物主跑腿的亲人。','作证人的约定'],['做可折起的回条','以后要多折一道，能印的数量减少。','各自写下的答案被封住，争执双方第一次肯坐在同一张桌前。','折叠回条']]],
      ['一场大雨以后','雨把整墙的启事泡成了纸浆。雨停后会有大队人来找东西。你有一间干屋子，今晚只能先做一件事。',
        [['挂钉的高度','最高那排留下半行笔迹，够恢复失物的大致编号。'],['门外的灯','巷口每隔几户就有一盏灯。有人愿意借门廊。'],['晒纸的绳','空屋只有两根绳，可以挂一张新图或几张旧纸。']],
        [['抢抄残存的辨认线索','残纸可能再也拼不回原样。','天亮时第一批失物有了可以回查的出处。','雨后底册'],['请各条街接力传口信','有些消息要走第二天才传到。','最远那条巷子也把失物送来了。门框上多了几道接力记号。','灯下接力网'],['装一面可拆的启事墙','今天贴出的启事会比平时少。','墙板卸下来就能收入干处。下次大雨，纸没有泡烂。','可搬动的告示板']]],
      ['一本薄簿留给谁','你将离开每天开门的印铺。接手的人把一本空簿摊在桌上：你最希望它先记住哪件事？',
        [['擦去的字','有人用指腹擦掉自己认错的名字，那道痕还在。'],['两个声音','一个孩子给另一个孩子念启事。两人对同一把梳子用不同的词。'],['松动的线','书脊留着可拆的扣，后来的人还能往里面添纸。']],
        [['留下有疑问的原件','这本簿看上去不够整齐。','你把每次误认前后的证据并排放好，后来的人能复查你。','有出处的薄簿'],['让找过失物的人轮流执笔','开头几页的字迹难免歪斜。','第一篇由一位从没署过名的人口述，第二篇由孩子在旁配图。','街坊的共同署名'],['把活页扣的做法教给学徒','这一回你只做工具，把正文留白。','学徒第一次独自拆开书脊，给一件还没有名字的物件加了一页。','能继续添页的书']]]
    ],
    present: [
      ['晚班车空着开走','家里人带你等车。车明明还有座，却在街对面几个跑来的人赶到之前合上了门。你和大人还有十分钟才到家。',
        [['站牌背面','末班时刻下面有道指甲划痕，来等车的人都先摸这里。'],['橱窗里的钟','两只钟差了一分钟。司机看的是驾驶室里那只。'],['最后一个人','穿围裙的人跑得最慢；她回头看了好几次身后的店门。']],
        [['记下两只钟的差','得放弃路上想买的那碗热汤。','你在车票背后画下两根分针。后来你才知道大家口中的“准点”不一样。','画着两根分针的车票'],['问围裙是谁的','要陪她走到下个路口。','她说收好店里最后一把椅子才能出来。她把自己的下班时刻写给了你。','收店人的下班条'],['画一张近路小图','你会错过跟司机说话的机会。','你把拐弯标在车票上。次日有人按你的图少绕了一条街。','车票背面的近路图']]],
      ['把谁的时间写上去','你帮社区换站牌。司机希望写发车时间，照护孩子的人想知道最晚何时出家门。白漆只够刷一块板。',
        [['雨棚的柱子','从店门口只能看见站牌上半截。'],['交班条','两张交班条恰好卡在末班的前后两分钟。'],['磨亮的台阶','拐杖点过的地方绕开了最快却很陡的近路。']],
        [['连守三晚记到站时间','这个周末都得留在总站。','你标出的是实际浮动范围，赶车的人第一次能给自己留余量。','三晚的车时账'],['陪赶车人走一遍','只能听到一部分人的故事。','你跟着照护者绕开台阶，量出了搀扶着走到站口需要的时间。','同行者的步距'],['在街口画可见的路标','要自己补刷，很快会磨掉。','街口那道转弯第一次可以从远处认出来。','街口的箭头']]],
      ['空座椅算不算需要','交通会议要取消夜间一班车，因为记录上乘客太少。被车门留在街上的人从没出现在这张表里。你获准带一份材料进会场。',
        [['发黄的行车表','空座有数字，没赶上的人没有任何一栏。'],['只能代交的信','夜班工不能请假去开会，只好把话带给你。'],['一段长坡','绕坡的人多走四分钟，能跑的人却常拿直线距离来算。']],
        [['在站外数错过的人','要在外面站一整个轮班。','你把错过最后一班的人数连同当天雨量一并交了进去。','站外计数单'],['把座位让给当事人','你写好的发言可能用不上。','会上放出一段交班者自己讲的话，大家第一次听到关门以后的故事。','乘客口述册'],['搭一场临时走线试验','试验只覆盖一晚，之后仍需有人接手。','与会的人按不同步速走过一遍。坡道第一次被写进路线说明。','试走路线']]],
      ['路断的那一周','街口的桥要检修七天。临时停靠点在另一条街，今晚第一批轮班的人还不知道。你借到了两小时。',
        [['桥上的封条','封条挡住了靠近消息栏的那段人行道。'],['店窗的背面','三家晚关门的店都能看见候车人的脸。'],['旧路牌','旧牌子能换个朝向，刚好指到无阶梯的侧路。']],
        [['守住两处错过最多的路口','别的路口今晚顾不上。','第一个夜班结束时，你已经知道明天该把人放在哪里。','绕行误点表'],['请夜店和住户接力报站','消息要由愿意守夜的人接住。','有人晚到，仍有人站在窗边招呼他去新的停靠点。','灯窗接应网'],['连夜搭连续的引导标','你要留下来拆除每一张临时标记。','坐着轮椅的人顺着标记上了车，拐角从头到尾没有断。','无阶绕行图']]],
      ['最后一张月票','你把用了多年的笔交给一个刚来帮忙的年轻人。她问，假如以后只来得及保住一件东西，该保住什么？',
        [['票夹','每种颜色的月票都一样宽，乘客走到站口的时间却不同。'],['空板凳','刚下班的人在板凳另一端睡着，手里还捏着一张意见条。'],['工具箱','有人把胶带、粗笔和备用时刻表装进一个可借出的箱子。']],
        [['教她每月数一次漏掉的人','没人保证这份记录会好看。','以后每次公布准点率，旁边都会多一列“站外等到的人”。','留给站外的一列'],['轮流让末班乘客来主持','原先熟练的人得学会交出话筒。','新主持把开会挪到晚班交接后的半小时。终于来了几张陌生面孔。','夜班人的议席'],['把修补站牌的箱子留下','修得好坏也将由后来的人决定。','年轻人擦掉一道已经失效的箭头，亲手补上通往新站的第一笔。','能接手的工具箱']]]
    ],
    future: [
      ['白天少了一小块','公共天光每天按表亮起。今天一个房间的灯比邻家的晚了一瞬，窗边的两个孩子为谁先看见早晨打了个赌。',
        [['墙上的影','影子先爬过窗框，再跳回去一小截。'],['对面那扇窗','刚下夜班的人小心关上遮光片。她的“清早”在别人睡觉前。'],['控制台的纸带','机器吐出一段有孔的纸带，边上还留着三格空白。']],
        [['抄下先亮的三个格子','手慢了，就只能记到这一小段。','三个格子的先后连成了第一个可以重放的早晨。','三格亮度记录'],['跟夜班人约一次日出','你得从自己的玩耍时间里匀出一刻。','她说她想在孩子醒时看见一点暮色，你第一次见到两个人的清晨碰在一起。','一份夜班愿望'],['做一片透光纸','剪错了就得把碎片重新拼好。','你推动纸片的那一刻，卧室第一次有了自己的天亮速度。','透光纸样']]],
      ['天亮的代码','你可以往公共天光的练习机送一段代码。屏幕说一次只够跑一个版本，午后的算力已经被别人预订。',
        [['边界刻度','同一段代码在小窗平滑，在大窗末端会跳亮。'],['未取走的便条','有人留下“能再慢一点吗”，下面还有另一种文字。'],['停机的小灯','用一次离线的纸样试光，不需要占用公共计算。']],
        [['把突变前后各记一帧','算力用在测量，今夜看不到完整演示。','你留下一段能重复出现的跳亮，下一位不用从头猜。','边界测试代码'],['替两种作息编一次排班','需要花时间逐户问醒来和入睡的时刻。','两户不同班次的人共同签下第一张光照时序表。','居民时序表'],['先做低算力的小窗样机','样机只能照亮一张桌子。','小窗在最少的算力下仍能慢慢亮起来。有人把做法抄走了。','微光样机']]],
      ['谁先获得清晨','算力检修，整条居住环只够渲染一半的渐亮过程。系统把人少的时段压成一瞬间。工单给你留了一次提交机会。',
        [['被抹掉的时刻','最短的渐亮都挤在同一班人的睡眠交界。'],['未读的语音','有人说骤然亮起来时，窗边洗衣盆里还是一片黑。'],['备用镜片','把同一束光拆到两个房间，每边可以少调用一次运算。']],
        [['公开每个时段被压缩的长度','这次预算先花在测量上。','检修记录第一次能被居民自己读懂，后来的人知道从哪一格补起。','公开的时序差'],['把提交机会交给夜班住户','你要等到下一轮才能上传自己的方案。','居民先保住交班的渐亮，愿意让出时段的人也签了名。','共签的交接表'],['用镜片给两个房间试光','公共大窗暂时得维持原样。','两个小窗用一份算力看见了各自的日出，留下了可拆开的示范。','分光模板']]],
      ['被借走的十分钟','公共天光开始收回闲置算力。监测图里的一块空白，其实是整层居民睡着的十分钟。只剩今晚可以提出保留方案。',
        [['空白段的噪点','每晚同一个时刻，都有极微弱的手动调光。'],['门口的值班椅','断断续续地有人过来坐，谁也没有登记。'],['未装饰的侧廊','这里能先试一个很小的慢夜模式，不影响整栋屋。']],
        [['验证那段沉默里还有操作','分析占去一整晚，新的画面暂停更新。','那十分钟第一次以“有人使用的暗”写进系统。','暗时段证据'],['请不登记的人一起定规则','先要获得他们愿意现身的信任。','你听见了不同意的人，也替他们保留了不用签名的选择。','可匿名的夜约'],['造一个低算力暗廊','要照顾愿意先试住的那几个人。','有人在暗廊第一次自己拨慢了黎明，后来门外排起了队。','慢夜走廊']]],
      ['一次可以传下去的天亮','新一代住户要接管公共天光。他们问你，交接那天究竟该交给他们一段什么？',
        [['最老的测试孔','纸带上的三个孔很好辨认，设备都换了三轮。'],['留言堆的底部','第一位夜班人的孩子留下了一张不同季节的作息单。'],['一片磨花的镜','镜后刻着简单的尺寸，换种材料也能重新做出来。']],
        [['交出可复演的测试代码','你要把自己曾判断错的版本也一同交出。','孩子调快了一格，就在你当年标过的位置听见测试提醒。','会指出偏差的代码'],['把分配算力的席位留给轮班者','表决会变慢，有时整夜都谈不完。','交接后第一项通过的决议，由过去总错过会议的人写下。','公共天光的议席'],['教他们用更少的算力点亮一扇窗','离开前只能做出一个能工作的原型。','后来者拆开小窗，把剩下的算力留给了另一条街。','能拆开的天窗']]]
    ]
  };
  const techniques = {
    past: [
      ['把缺角叠到真物上|两张纸对齐后，错印的柄有了准确的长度。','用她自己的说法画柄|听她比画以后，你画的弯度终于让人认了出来。','刻一个能转印的小弯钩|孩子把图按在别的纸上，第二人也认出了那道弯。'],
      ['把两幅细图印在同一尺下|仿冒的那道刻痕比原物多了半寸。','让街坊给三件失物各取一个图名|旧识认出了自己的叫法，主动替远街的人领路。','重用弯柄模板印三张小启事|你第一次把图样印到了不会念字的人手里。'],
      ['拿旧图做盲认|旧图当住两人视线，真正的物主说出了木缝的走向。','请曾经作过证的人分别问话|不同口音的两个人都找到了能转述自己的证人。','用旧版拼出双联回条|印一次能得两份，失主留一份，店里留一份。'],
      ['依编号从背面辨认残页|湿纸一碰就破，你照着旧册从背面读出四个失物特征。','让曾来认领的人接力寻人|有一条巷子桥断了，熟悉街坊的人从另一头找到了门。','将可复印的图样分送各处|一间屋子晾不下的图样，终于分在十来个窗边干透。'],
      ['做一页会揭穿误认的对照本|后来者只用翻开这页，便能亲自找出你曾经认错的物件。','把薄簿第一栏留给说另一种话的人|新执笔者把自己的读音写在第一行，老街坊照着念出了声。','把印版和空页装进同一只借箱|孩子借走整只箱子，在另一条街开出了薄簿的第一册分卷。']
    ],
    present: [
      ['把车票上的两根分针叠起来|你找出了总比街口快一分钟的那只钟。','听最后一位乘客走完回家的路|等她说完，你记住了关店到站台之间原来有两道门。','试着给车票剪个方向口|闭着眼也能摸出过街该往哪边转。'],
      ['给站牌加一条真实的到站范围|好几个人把过去留错的那一分钟重新算进了行程。','用夜班人亲口说的步速标路线|有人第一次看见了和自己步速接近的那一行。','用车票上的箭头沿街试贴|新路标在人坐着和站着的位置都看得见。'],
      ['把发车记录与站外计数叠成一张|空座出现时，图上另一端的等候人数却在上升。','让夜班乘客拿着旧步距图作证|他们指给委员看，绕一段坡究竟多花了哪四分钟。','按旧箭头做一段可移动的试走线|委员换一条走法，终点便晚到一格。'],
      ['在最常漏接的一站等车|你早年的记录替今晚保住了第一个接驳时段。','让一轮末班乘客轮流当接应人|有人自愿接住比自己再晚一个班次的人。','用原路线模板重排临时站点|指示牌上的路径变了，熟悉的方向记号始终没断。'],
      ['把“错过的人”写进接班人的计数规则|下一个排班季有人提议减班，年轻人先去街口数了一晚。','交给乘客一把真能开会议室的钥匙|下次讨论改线时，第一位开门的人刚下夜班。','把绕行工具交给走得最慢的试路人|她改掉箱里第一张箭头，当晚第一批人走的是她选的坡。']
    ],
    future: [
      ['把影子跳回去的那格描在纸带上|三个孔重叠时，你能让异常的清晨再发生一次。','在窗前等夜班人合上遮光片|你记下了她真正想入睡的那一刻。','试着剪出一片能逐格透光的纸|一块本来只能亮灭的墙，出现了第一道缓缓移动的晨光。'],
      ['把跳帧写成可重复的测试|你反复运行同一格，找到了宽窗才出现的误差。','让两个家庭合写天亮顺序|一户人愿意把十分钟让给另一户，只约定冬天换回来。','从纸样折出一台离线小窗|没人给你额外配额，小窗依旧给病休的邻居留住了微光。'],
      ['在测试里复演被压掉的那一格|系统第一次记录到压缩的成本落在了谁的窗上。','用居民时序表调换两个时段|听过彼此的时间之后，两个班次自己提出了交换。','用小窗并行试两种低算力晨光|居民同时试了两个版本，最后保留了能按慢的那一个。'],
      ['找出暗时段里连续出现的手动痕迹|旧记录和新数据重合，空白背后的活动第一次可见。','请轮班者亲手标记要保留的黑暗|有人只留下匿名的一笔，那十分钟还是保住了。','把低算力模板接入一段暗廊|住户只需拨动一个旋钮，便能共享不同快慢的夜色。'],
      ['把失败记录封进天光的自检代码|每当新设置重复旧误差，屏幕会亮起一个由你们标定的孔。','把算力表在两个不同的清晨公开|轮班者和常日班都能当面提出异议，再也不用请人代念。','把小窗原型拆给下一代重组|他们换了一种材料，让同一份算力多照到一张床。']
    ]
  };

  const finalVoices = {
    past: [
      ['仍可查证的那一页','新来的孩子把两份记录贴在窗上，透光找出其中一道不同的划痕。','有人始终留着你那本写满疑问的簿子。'],
      ['有许多人笔迹的薄簿','你常坐的凳子旁多了一把小椅子。新口音、新名字，陆续有人记。','“你怎么叫它？”成了这间印铺迎人的第一句话。'],
      ['还可以添页的城','离开印铺几个街口，你看见别家墙上也挂着一块能换页的板。那不是你亲手做的。','有一对陌生的小手已经能自己修这本簿。']
    ],
    present: [
      ['时刻表外面的一列','年轻人等末班开远才收起本子。他说，总有人要留下来看还有谁在跑。','后来的时刻表旁，保留了一个能被乘客质疑的数字。'],
      ['把站留给晚来的人','最后到站的那个人已经知道该向谁挥手。有人在等，是这一站最容易被忽略的设施。','夜班乘客自己组织起下一次改线讨论。'],
      ['箭头可以由人改','一段新围挡出现，早班工人从借箱里拿出粗笔，先替没来过此处的人画了一个转角。','工具箱空了又被还回来，箭头总比昨天多一条路。']
    ],
    future: [
      ['会记得误差的天光','下一代人在测试里打开旧日志，重看你第一次没有成功的天亮。他们据此改小了最后一次跳变。','调度室里还亮着一格属于旧误差的光。'],
      ['不同作息共享的夜','新来的住户说想再暗一会儿，有人把她带去看那本一直可以修改的光照约定。','这座城的黎明学会等一个还没有醒来的人。'],
      ['一份够两扇窗的算力','隔壁居住舱寄来一张小窗图。他们在你留下的做法上多折了一道光，你从未见过。','一块可以拆开的镜片，比你的任期留得更久。']
    ]
  };
  // Starting access can open a distinct method even when the child's first
  // investment was elsewhere. At twenty-four, an aptitude can do the same.
  const accessMethods = {
    past: {
      home:['拿家中旧账的日期排三件失物|你试着照交班本的办法，把先后写进版边，后来者能接着找。','和接送你的邻居合写两种叫法|有人在远街照着另一种叫法认出了失物。','借家中工作台试一次双面印|你自己在废纸上先试了两下，给远街也挤出了一页。'],
      talent:['并排摆放两幅认领草图|你发现一处位置差异，请两位认领者各自解释。','逐字复述两份认领描述|那句少见的俗称让一位证人终于听懂了争执。','刻一枚遮住蓝线的小纸盖|你请来人隔着盖子指位置，只有一人的手停在正确的缝前。']
    },
    present: {
      home:['把两张交班条叠在站牌时刻上|你看出差一分钟让两班工人遇到了不同的末班车。','随轮流接送你的邻居量回家路|她带你走过地图上没有标出来的一段无阶坡道。','在家里先做一个路口指示样板|你把样板放在低处和高处各试一回，最后两处都能看清。'],
      talent:['按车门位置画出三批等车人|你从队伍每晚的位置变化里，看见了没被统计的那群人。','带着原话帮两班乘客互相转述|你把不同班次的抱怨复述给彼此，两班人决定合提一份意见。','把坡道缩小做成手摸得到的模型|委员闭眼摸过那个陡转角，终于明白为什么直线距离不够。']
    },
    future: {
      home:['用家庭交班时间校准跳亮误差|你把跳亮的一格叠在家里的交班记录上，找到两次发生的条件。','请照看你的夜班邻居一起改时序|一位常常缺席的住户，亲手选定了醒来的那一格。','在家里先搭一个纸片慢光器|工作台上的纸片先试通了节奏，给练习机省下仅有的一次提交。'],
      talent:['在分区图上标出最陡的亮度跳变|你凭两个窗口中光斑的位置变化，让大家看见是哪一排先被压缩。','把三段口述还原成一张需求表|你认出三种不同的说法其实在描述同一段交班，终于拼出完整诉求。','徒手调整分光镜的接缝|你调出两个同时可读的亮点，证明同一份算力可以先供两张桌子试用。']
    }
  };
  function previousToken(id,history,channel){
    for(let i=history.length-1;i>=0;i--){
      if(history[i].thread===paths[channel])return stories[id][i][3][channel][3];
    }
    return '';
  }
  function chapter(profile,morningIndex,history=[],clueIds=[]) {
    const stage=history.length;
    if(stage>=ages.length)return null;
    const [title,setup,rawClues,rawChoices]=stories[profile.id][stage];
    const clues=rawClues.map(([title,text],i)=>({id:'detail-'+stage+'-'+i,title,text}));
    const previous=history.at(-1);
    const memory=previous?('上次留下的「'+previousToken(profile.id,history,paths.indexOf(previous.thread))+'」跟你到了这里。'):'';
    const moment=morningIndex===0?'你还记得七点穿过指缝的光。每逢别人觉得“两次都一样”，你总想再看一眼。':'你还记得七点零一分从窗前掠过的鸟影。慢下来的那一分钟，让你更留心刚刚抵达的声音。';
    const choices=rawChoices.map(([title,note,outcome,token],i)=>{
      const track=paths[i];
      const count=history.filter(item=>item.thread===track).length;
      const seen=clueIds.includes(clues[i].id);
      const affinity=(stage===0 ? i===(morningIndex===0?0:1) : count >= (stage<3?1:2));
      const extraAccess=stage===1&&track===profile.home.gift?'home':
        stage===2&&track===profile.talent[1]?'talent':'';
      const upgraded=seen&&(affinity||Boolean(extraAccess));
      if(upgraded){
        const method=affinity?techniques[profile.id][stage][i]:accessMethods[profile.id][extraAccess][i];
        const [action,effect]=method.split('|');
        const past=previousToken(profile.id,history,i);
        title=action;
        outcome=(past?'你重新用上了「'+past+'」。':'')+effect;
      }
      // At fifteen even a new direction can be viable thanks to household access.
      if(stage===1 && seen && track===profile.home.gift)outcome+=' '+profile.home.aid;
      if(stage===2 && seen && track===profile.talent[1])outcome+=' '+profile.talent[2];
      return {id:profile.id+'.'+stage+'.'+i+(upgraded?'.echo':''),title,note,outcome,thread:track,token,upgraded};
    });
    const detail=stage===0?moment:(stage===1?'小时候，'+profile.home.resource+'。':memory);
    return {age:ages[stage],title,text:setup+' '+detail,clues,choices,art:stage===0?'child':stage===1?'youth':'adult'};
  }
  function ending(profile,morningIndex,history) {
    const counts=paths.map(path=>history.filter(x=>x.thread===path).length);
    // Ties resolve by most recent investment; the other threads are still named in the result.
    const high=Math.max(...counts);
    const lead=history.slice().reverse().find(x=>counts[paths.indexOf(x.thread)]===high)?.thread || paths[0];
    const ix=paths.indexOf(lead);
    const [title,scene,echo]=finalVoices[profile.id][ix];
    const least=paths.map((p,i)=>({p,n:counts[i]})).filter(x=>x.p!==lead).sort((a,b)=>a.n-b.n)[0];
    const elsewhere={
      past:{观察:'仍有几次认错，后人很难从簿上还原缘由',联结:'仍有人不会用这套叫法，借过书的人未必都能被听见',制作:'一些版样还只能在最初的铺子里使用'},
      present:{观察:'仍有几个站口缺少能被复核的等候记录',联结:'有一班乘客的意见依然靠别人转述',制作:'遇到下一次临时改线，一些路标仍得等人来修'},
      future:{观察:'一些天光变快的原因，后人还须重新调查',联结:'有些无法到会的住户，暂时还得托人表达意愿',制作:'一些房间仍用不起可以慢慢变亮的小窗'}
    };
    const first=history[0]?.title||'最初的决定';
    return {title,lead,text:scene+' 你把最多的注意力给了「'+lead+'」。'+elsewhere[profile.id][least.p]+'。',echo:'从八岁时的「'+first+'」出发，一路走到六十二岁。'+echo};
  }
  return {birth,chapter,ending,places,eras,ages};
})();

export function createCh1Lifetime({ host, media, onExit, onResume, onTap, onStateChange }) {
  const get = id => document.getElementById(id);
  const book = get("ch1-life-book");
  const key = "earth-online.lifetimes.2";
  const ages = [8, 15, 24, 39, 62];
  let archive = { active: null, records: {} }, life = null, warning = "";

  function valid(record) {
    return record && record.profile && ["past", "present", "future"].includes(record.profile.id)
      && Array.isArray(record.history) && record.history.length <= 5 && Array.isArray(record.clues)
      && ["inspect", "after", "ending"].includes(record.phase);
  }
  try {
    const data = JSON.parse(localStorage.getItem(key));
    if (data?.records && typeof data.records === "object") archive = data;
  } catch {}

  const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" })[c]);
  const index = () => Math.min(4, life.history.length - (life.phase === "after" ? 1 : 0));
  const current = () => LifeBook.chapter(life.profile, life.morning, life.history.slice(0, index()), life.clues);

  function hasSaved() {
    return valid(archive.records[archive.active]);
  }
  function getSavedList() {
    return Object.values(archive.records).filter(valid);
  }
  function notifyResume() {
    if (onStateChange) onStateChange({ hasSaved: hasSaved(), active: archive.records[archive.active] || null });
  }
  function save() {
    if (!life) return;
    archive.active = life.uid;
    archive.records[life.uid] = life;
    try { localStorage.setItem(key, JSON.stringify(archive)); warning = ""; }
    catch { warning = "浏览器未能保存。当前页面仍可继续体验。"; }
    notifyResume();
    const status = get("ch1-year-status");
    if (status) status.textContent = warning;
  }
  function enter(profile, morning) {
    const uid = Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 7);
    life = { uid, profile, morning, history: [], clues: [], phase: "inspect", power: 2, roundPower: 2, extra: false, preview: null, reference: null };
    save();
    show(true);
  }
  function resume(uid = archive.active) {
    if (!valid(archive.records[uid])) return false;
    life = archive.records[uid];
    save();
    if (onResume) onResume(life.profile, life.morning);
    show(true);
    return true;
  }
  function show(top = false) {
    host.hidden = false;
    render();
    if (top) { host.scrollTop = 0; }
  }
  function close() {
    host.hidden = true;
    const snap = life;
    notifyResume();
    if (onExit) onExit(snap);
  }
  function artUrl() { return media[life.profile.id] || media.morning; }

  function progress(n) {
    return "<div class=\"ch1-progress\" aria-label=\"人生时间线进度\">" + ages.map((age, i) => {
      const done = i < life.history.length && !(life.phase === "after" && i === n);
      const cur = i === n && life.phase !== "ending";
      const lit = i <= n || life.phase === "ending";
      const clickable = (life.phase === "ending" || done) && i < life.history.length;
      if (clickable) {
        return "<button type=\"button\" class=\"ch1-step " + (lit ? "lit" : "") + (cur ? " is-cur" : "") + "\" data-jump=\"" + i + "\" title=\"回到 " + age + " 岁分岔\">" + age + " 岁</button>";
      }
      return "<span class=\"ch1-step " + (lit ? "lit" : "") + (cur ? " is-cur" : "") + "\" " + (cur ? "aria-current=\"step\"" : "") + ">" + age + " 岁</span>";
    }).join("") + "</div>";
  }

  function visual(ch, n) {
    const clues = life.phase === "inspect" ? ch.clues.map((clue, i) => {
      const read = life.clues.includes(clue.id);
      const disabled = read || life.clues.length >= (life.extra ? 3 : 2);
      return "<button type=\"button\" class=\"ch1-clue\" data-clue=\"" + i + "\" aria-pressed=\"" + read + "\" " + (disabled ? "disabled" : "") + "><i class=\"ch1-lamp\" aria-hidden=\"true\"></i><span class=\"ch1-clabel\">" + esc(clue.title) + "</span></button>";
    }).join("") : "";
    const map = life.phase === "ending" ? "<div class=\"ch1-sky-map\"><canvas id=\"ch1-branch-sky\" aria-hidden=\"true\"></canvas>" + life.history.map((h, i) => {
      const [x, y] = starPoint(h, i);
      return "<button type=\"button\" data-jump=\"" + i + "\" style=\"left:" + x + "%;top:" + y + "%\" aria-label=\"回到 " + h.age + " 岁分岔\"><i></i>" + h.age + " 岁</button>";
    }).join("") + "</div>" : "";
    return "<aside class=\"ch1-visual\" style=\"--crop:" + ([48, 63, 40, 72, 52][Math.min(n, 4)]) + "%\"><div class=\"ch1-plate\"></div><div class=\"ch1-signs\" role=\"group\" aria-label=\"场景中的线索\">" + clues + "</div>" + map + "<div class=\"ch1-inscription\"><p class=\"ch1-fiction-tag\">这是一条虚构人生 · 第一版故事线</p><p class=\"ch1-period\">" + esc(life.profile.age) + " · " + esc(life.profile.year) + " 年 · " + esc(life.profile.name) + "</p><p class=\"ch1-place\">" + esc(life.profile.land) + "</p><p class=\"ch1-family\">" + esc(life.profile.family) + "</p></div></aside>";
  }

  function starPoint(h, i) {
    const lanes = { "观察": 27, "联结": 51, "制作": 75 };
    return [(lanes[h.thread] || 51) + Math.sin(i * 1.92) * 5, 15 + i * 13.5];
  }
  function drawMap() {
    const canvas = get("ch1-branch-sky");
    if (!canvas) return;
    const box = canvas.getBoundingClientRect(), w = box.width, h = box.height;
    if (!w || !h) return;
    const scale = Math.min(2, devicePixelRatio || 1);
    canvas.width = Math.round(w * scale);
    canvas.height = Math.round(h * scale);
    const ctx = canvas.getContext("2d");
    ctx.scale(scale, scale);
    function line(steps, ghost) {
      ctx.strokeStyle = ghost ? "#a5d6e3" : "#f4cf88";
      ctx.lineWidth = ghost ? 1.4 : 2.3;
      ctx.setLineDash(ghost ? [4, 5] : []);
      ctx.beginPath();
      let prev = null;
      steps.forEach((item, i) => {
        const [u, v] = starPoint(item, i), x = u * w / 100, y = v * h / 100;
        if (prev) ctx.bezierCurveTo(prev.x, (prev.y + y) / 2, x, (prev.y + y) / 2, x, y);
        else ctx.moveTo(x, y);
        prev = { x, y };
      });
      ctx.stroke();
    }
    if (life.reference) line(life.reference.history, true);
    line(life.history, false);
  }
  new ResizeObserver(drawMap).observe(host);

  function shelf(ch) {
    if (life.clues.length < 2) return "";
    const third = !life.extra && life.clues.length === 2;
    const canPreview = life.preview === null;
    const buttons = (third ? "<button type=\"button\" class=\"ch1-code-btn\" data-code=\"attention\" " + (!life.power ? "disabled" : "") + ">补看遗漏线索 · 1 算力</button>" : "")
      + (canPreview && life.power ? "<label class=\"ch1-forecast-pick\">预演 <select id=\"ch1-forecast-target\">" + ch.choices.map((c, i) => "<option value=\"" + i + "\">" + esc(c.title) + "</option>").join("") + "</select></label><button type=\"button\" class=\"ch1-code-btn\" data-code=\"forecast\">运行推演 · 1 算力</button>" : "");
    return "<section class=\"ch1-code-shelf\" aria-label=\"可运行的代码\"><div class=\"ch1-power-head\"><b>余下算力 " + life.power + "</b> · 跨年共用。两次投入同一方向，可以把经验编成代码，获得一份新算力。</div>"
      + "<div class=\"ch1-code-row\">" + buttons + "</div>"
      + (life.extra && life.clues.length < 3 ? "<p class=\"ch1-note\">补看已开启，可以点场景里剩下的线索。</p>" : "")
      + (life.preview ? "<p class=\"ch1-preview-out\">按当时的线索推演「" + esc(life.preview.title) + "」：" + esc(life.preview.outcome) + "</p>" : "")
      + "</section>";
  }

  function inspect(ch) {
    const clues = life.clues.map(id => ch.clues.find(c => c.id === id)).filter(Boolean);
    const picks = clues.length >= 2 ? "<div class=\"ch1-picks\" role=\"group\" aria-label=\"决定下一步\">" + ch.choices.map((item, i) =>
      "<button type=\"button\" class=\"ch1-pick-btn\" data-pick=\"" + i + "\"><span class=\"ch1-track\">" + esc(item.thread) + "</span><strong>" + esc(item.title) + "</strong><small>代价：" + esc(item.note) + "</small></button>"
    ).join("") + "</div>" : "";
    let mission = "这一刻只能留意两处。点画面上的两个细节。";
    if (clues.length === 1) mission = "还可以留意一处。";
    if (clues.length >= 2) mission = "你准备怎么做？";
    return "<div class=\"ch1-intro\"><p class=\"ch1-age-kicker\">" + ch.age + " 岁 · " + esc(life.profile.name) + " · " + (life.morning === 0 ? "07:00" : "07:01") + " 清晨线</p><h2>" + esc(ch.title) + "</h2><p class=\"ch1-story-line\">" + esc(ch.text) + "</p></div>"
      + "<p class=\"ch1-mission\">" + mission + "</p>"
      + (clues.length ? "<div class=\"ch1-readings\">" + clues.map(c => "<p><strong>" + esc(c.title) + "</strong>　" + esc(c.text) + "</p>").join("") + "</div>" : "")
      + picks + shelf(ch);
  }

  function aftermath() {
    const h = life.history.at(-1), next = ages[life.history.length];
    return "<section class=\"ch1-result\"><p class=\"ch1-mission\">" + h.age + " 岁 · " + esc(h.thread) + "</p><h2>" + esc(h.title) + "</h2><p class=\"ch1-story-line\">" + esc(h.outcome) + "</p>"
      + (h.token ? "<div class=\"ch1-readings\"><p><strong>带到下一年</strong>　" + esc(h.token) + "</p></div>" : "")
      + (h.earned ? "<div class=\"ch1-readings\"><p><strong>习得「" + esc(h.thread) + "代码」 · 算力 +1</strong></p><p>你第二次把注意力交给了这件事。下次可以用多出来的算力，补看一个细节或推演一次行动。</p></div>" : "")
      + "<button type=\"button\" class=\"pill-btn\" id=\"ch1-next-year\">" + (next ? "走到 " + next + " 岁" : "展开我的人生星图") + " ↗</button></section>";
  }

  function ledger() {
    const ref = life.reference;
    return "<ol class=\"ch1-ledger\">" + life.history.map((h, i) => {
      const other = ref?.history[i];
      const different = other && (h.choiceId !== other.choiceId || h.title !== other.title || h.outcome !== other.outcome);
      return "<li><b>" + h.age + " 岁</b><div><strong>" + esc(h.title) + "</strong><span class=\"ch1-tag-inline\">" + esc(h.thread) + "</span><p>" + esc(h.outcome) + "</p>"
        + (different ? "<p class=\"ch1-alt\"><b>原来的线</b>　" + esc(other.title) + "　" + esc(other.outcome) + "</p>" : ref ? "<p class=\"ch1-same\">两条线在这一站做出了相同的选择。</p>" : "")
        + "</div><button type=\"button\" class=\"ch1-jump-btn\" data-jump=\"" + i + "\">回到 " + h.age + " 岁，换一个选择</button></li>";
    }).join("") + "</ol>";
  }

  function ending() {
    const result = LifeBook.ending(life.profile, life.morning, life.history);
    const ref = life.reference;
    const outcomeCompare = ref
      ? "<div class=\"ch1-readings\"><p><strong>最终结果对照：原来的线 vs 在 " + ref.branchAge + " 岁改选后的线（两条线不分好坏）</strong></p>"
        + "<p><b>原来的线</b>：最终落点为「" + esc(ref.title) + "」（重心偏向「" + esc(ref.lead || "观察") + "」）。" + esc(ref.summary || "") + "</p>"
        + "<p><b>" + ref.branchAge + " 岁改选后的线</b>：最终落点变为「" + esc(result.title) + "」（重心偏向「" + esc(result.lead) + "」）。" + esc(result.text) + "</p></div>"
      : "";
    return "<section class=\"ch1-ending\"><p class=\"ch1-mission\">" + esc(life.profile.name) + " · 人生星图（虚构人生）</p><h2>" + esc(result.title) + "</h2><p class=\"ch1-story-line\">" + esc(result.text) + "</p>"
      + "<div class=\"ch1-readings\"><p>" + esc(result.echo) + "</p></div>"
      + outcomeCompare
      + (ref ? "<p class=\"ch1-mission\">原来的线 vs 在 " + ref.branchAge + " 岁改选后的线 · 各重大节点对照</p>" : "<p class=\"ch1-mission\">选一个人生重大节点回去改写。相同的出生，变化会从那一年开始。</p>")
      + ledger()
      + "<div class=\"ch1-end-actions\"><button type=\"button\" class=\"pill-btn\" id=\"ch1-back-cosmos\">回到球群 ↗</button></div></section>";
  }

  function render() {
    if (!life || !book) return;
    const n = index(), ch = life.phase === "ending" ? null : current();
    book.innerHTML = "<div class=\"ch1-shell\">" + visual(ch, n) + "<article class=\"ch1-pane\">" + progress(n)
      + (life.phase === "ending" ? ending() : life.phase === "after" ? aftermath() : inspect(ch))
      + (warning ? "<p class=\"ch1-note\">" + esc(warning) + "</p>" : "") + "</article></div>";
    const plateEl = book.querySelector(".ch1-plate");
    if (plateEl) plateEl.style.backgroundImage = "url(\"" + artUrl() + "\")";
    if (life.phase === "ending") requestAnimationFrame(drawMap);
  }

  function chapterChanged() {
    save();
    render();
    host.scrollTop = 0;
  }

  function startBranch(at) {
    if (life.history.length > 0) {
      const endRes = life.phase === "ending" ? LifeBook.ending(life.profile, life.morning, life.history) : null;
      life.reference = {
        history: life.history.slice(),
        title: endRes ? endRes.title : (life.profile.name + " 原来的线"),
        lead: endRes ? endRes.lead : "",
        summary: endRes ? endRes.text : "",
        branchAge: life.history[at]?.age || ages[at] || 8
      };
    }
    life.power = life.history[at]?.powerStart ?? 2;
    life.roundPower = life.power;
    life.history = life.history.slice(0, at);
    Object.assign(life, { phase: "inspect", clues: [], preview: null, extra: false });
    chapterChanged();
  }

  book.addEventListener("click", event => {
    const el = event.target.closest("button");
    if (!el || el.disabled || !life) return;
    if (el.hasAttribute("data-jump")) {
      if (onTap) onTap(0.4);
      startBranch(Number(el.dataset.jump));
      return;
    }
    if (life.phase === "ending") {
      if (el.id === "ch1-back-cosmos") { if (onTap) onTap(0.35); close(); }
      return;
    }
    if (life.phase === "after") {
      if (el.id === "ch1-next-year") {
        if (onTap) onTap(0.4);
        life.phase = life.history.length === ages.length ? "ending" : "inspect";
        life.clues = []; life.extra = false; life.preview = null; life.roundPower = life.power;
        chapterChanged();
      }
      return;
    }
    const ch = current();
    if (el.hasAttribute("data-clue")) {
      const c = ch.clues[Number(el.dataset.clue)];
      if (!c || life.clues.includes(c.id) || life.clues.length >= (life.extra ? 3 : 2)) return;
      if (onTap) onTap(0.35);
      life.clues.push(c.id);
      save();
      render();
      const status = get("ch1-year-status");
      if (status) status.textContent = c.title + "。" + c.text;
      return;
    }
    if (el.hasAttribute("data-code") && life.power > 0 && life.clues.length >= 2) {
      if (el.dataset.code === "attention" && !life.extra) { life.extra = true; }
      else if (el.dataset.code === "forecast" && life.preview === null) {
        const forecast = ch.choices[Number(get("ch1-forecast-target")?.value) || 0];
        life.preview = { title: forecast.title, outcome: forecast.outcome };
      } else return;
      if (onTap) onTap(0.38);
      life.power--;
      save();
      render();
      return;
    }
    if (el.hasAttribute("data-pick") && life.clues.length >= 2) {
      const choice = ch.choices[Number(el.dataset.pick)];
      if (!choice) return;
      if (onTap) onTap(0.5);
      const earned = life.history.filter(h => h.thread === choice.thread).length === 1;
      if (earned) life.power++;
      life.history.push({ age: ch.age, choiceId: choice.id, title: choice.title, thread: choice.thread, outcome: choice.outcome, token: choice.token, clueIds: life.clues.slice(), powerStart: life.roundPower, earned });
      life.phase = "after";
      chapterChanged();
    }
  });

  function openProfile(profileData) {
    const p = profileData || life?.profile;
    if (!p) return;
    const veil = get("ch1-profile-veil");
    const title = get("ch1-profile-title");
    const list = get("ch1-record-list");
    const othersBox = get("ch1-saved-others");
    if (title) title.textContent = p.name + "的详细出厂设置（虚构人生）";
    if (list) list.innerHTML = p.fields.map(([k, v]) => "<div class=\"ch1-field-row\"><dt>" + esc(k) + "</dt><dd>" + esc(v) + "</dd></div>").join("");
    const others = getSavedList().filter(r => r.uid !== life?.uid);
    if (othersBox) {
      othersBox.innerHTML = others.length
        ? "<p class=\"ch1-others-head\">其他已保存的人生（本机）</p><div class=\"ch1-others-list\">" + others.reverse().map(r => "<button type=\"button\" class=\"ghost-btn\" data-resume=\"" + esc(r.uid) + "\">" + esc(r.profile.name) + " · " + esc(r.profile.land) + "（" + r.history.length + "/5 站）</button>").join("") + "</div>"
        : "";
    }
    if (veil) veil.classList.add("is-open");
  }

  const othersBox = get("ch1-saved-others");
  if (othersBox) {
    othersBox.addEventListener("click", e => {
      const b = e.target.closest("[data-resume]");
      if (b) {
        get("ch1-profile-veil")?.classList.remove("is-open");
        resume(b.dataset.resume);
      }
    });
  }
  get("ch1-open-record")?.addEventListener("click", () => openProfile(life?.profile));
  get("ch1-close-record")?.addEventListener("click", () => get("ch1-profile-veil")?.classList.remove("is-open"));
  get("ch1-park-life")?.addEventListener("click", close);

  notifyResume();
  return { enter, resume, openProfile, close, hasSaved, getSavedList, getLife: () => life };
}
