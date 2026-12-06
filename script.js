(function(){
  var S = [
    "the quick brown fox jumps over the lazy dog while the sun sets slowly behind the hills",
    "a small habit repeated every day can change how you work and how you feel about it",
    "good code is easy to read and easy to change so write it for the next person",
    "she packed a bag with a map and a warm jacket and walked to the station before dawn",
    "rain tapped on the window as the kettle began to sing and the room filled with steam",
    "practice makes progress so keep your eyes on the words and let your fingers find the keys",
    "the market was loud and bright with fruit piled high and vendors calling out their prices",
    "learning to type fast is mostly about rhythm and staying calm when you make a mistake",
    "a river does not hurry yet it carves through stone and reaches the sea in its own time",
    "the library was quiet except for the soft turning of pages and the hum of old lights",
    "we planted tomatoes in spring and by summer the garden smelled sweet and green and alive",
    "every good story starts with a question and ends with a few new ones to think about"
  ];
  var $ = function(id){return document.getElementById(id)};
  var textEl=$("text"), inp=$("inp"), stage=$("stage");
  var dur=30, target="", spans=[], started=false, done=false, t0=0, timer=null;
  var keys=0, hits=0, best=null;

  try{ var b=localStorage.getItem("typing-best"); if(b) best=JSON.parse(b); }catch(e){}
  function showBest(){
    $("best").textContent = best ? "Best: "+best.wpm+" wpm at "+best.dur+" s" : "Best: none yet";
  }
  showBest();

  function makeText(){
    var pool=S.slice(), out=[];
    while(out.join(" ").length<700){
      if(!pool.length) pool=S.slice();
      out.push(pool.splice(Math.floor(Math.random()*pool.length),1)[0]);
    }
    return out.join(" ");
  }

  function reset(){
    clearInterval(timer);
    started=false; done=false; keys=0; hits=0;
    target=makeText();
    textEl.innerHTML=""; spans=[];
    for(var i=0;i<target.length;i++){
      var s=document.createElement("span"); s.textContent=target[i]; textEl.appendChild(s); spans.push(s);
    }
    spans[0].className="cur";
    textEl.scrollTop=0;
    inp.value=""; inp.disabled=false;
    $("time").textContent=dur; $("wpm").textContent="0"; $("acc").textContent="100%";
    $("result").classList.remove("show");
    inp.focus();
  }

  function correctCount(v){
    var c=0; for(var i=0;i<v.length;i++) if(v[i]===target[i]) c++; return c;
  }

  function stats(){
    var el=Math.max((Date.now()-t0)/1000,1)/60;
    var v=inp.value, c=correctCount(v);
    return {wpm:Math.round((c/5)/el), acc: keys? Math.round(hits/keys*100):100, correct:c, wrong:keys-hits};
  }

  function tick(){
    var left=Math.max(0, dur-(Date.now()-t0)/1000);
    $("time").textContent=Math.ceil(left);
    var s=stats(); $("wpm").textContent=s.wpm; $("acc").textContent=s.acc+"%";
    if(left<=0) finish();
  }

  function finish(){
    if(done) return; done=true; clearInterval(timer);
    inp.disabled=true;
    var el=dur/60, c=correctCount(inp.value);
    var wpm=Math.round((c/5)/el), acc=keys?Math.round(hits/keys*100):0;
    $("time").textContent="0"; $("wpm").textContent=wpm; $("acc").textContent=acc+"%";
    $("rw").textContent=wpm; $("ra").textContent=acc+"%"; $("rc").textContent=c; $("re").textContent=keys-hits;
    var msg;
    if(!best || wpm>best.wpm){
      best={wpm:wpm,dur:dur};
      try{ localStorage.setItem("typing-best", JSON.stringify(best)); }catch(e){}
      msg="New personal best. Nice work.";
    } else {
      msg="Your best is "+best.wpm+" wpm. Slow down a little if accuracy dropped below 95%.";
    }
    $("rmsg").textContent=msg; showBest();
    $("result").classList.add("show");
    $("again").focus();
  }

  function paint(){
    var v=inp.value;
    for(var i=0;i<spans.length;i++){
      var cls="";
      if(i<v.length) cls = v[i]===target[i] ? "ok":"no";
      if(i===v.length) cls="cur";
      if(spans[i].className!==cls) spans[i].className=cls;
    }
    var cur=spans[Math.min(v.length,spans.length-1)];
    var lh=textEl.clientHeight/3;
    textEl.scrollTop=Math.max(0, cur.offsetTop-lh);
  }

  inp.addEventListener("input", function(e){
    if(done) return;
    if(!started){ started=true; t0=Date.now(); timer=setInterval(tick,100); }
    var v=inp.value;
    if(v.length>target.length-1){ inp.value=v.slice(0,target.length-1); v=inp.value; }
    if(e.inputType==="insertText" && v.length>0){
      keys++; if(v[v.length-1]===target[v.length-1]) hits++;
    }
    paint();
  });
  inp.addEventListener("paste", function(e){ e.preventDefault(); });
  inp.addEventListener("keydown", function(e){
    if(e.key==="Escape"){ e.preventDefault(); reset(); }
  });
  stage.addEventListener("click", function(){ if(!done) inp.focus(); });
  $("again").addEventListener("click", reset);

  var btns=$("seg").querySelectorAll("button");
  btns.forEach(function(b){
    b.addEventListener("click", function(){
      dur=parseInt(b.getAttribute("data-t"),10);
      btns.forEach(function(x){ x.setAttribute("aria-pressed", x===b ? "true":"false"); });
      reset();
    });
  });

  reset();
})();
