// Small pools of light over the photographed bulbs. Coordinates are relative
// to a 1024 x 341 copy of the sign, grouped by neighbouring sockets.
(() => {
  const home = document.querySelector('.photo-home');
  const brand = home.querySelector('.brand');
  const logo = brand.querySelector('img');
  const enabled = matchMedia('(any-hover: hover) and (prefers-reduced-motion: no-preference)');
  if (!Element.prototype.animate) return;

  const circuits = [
    [[30,139],[44,107],[58,94],[73,83],[94,71]],
    [[130,62],[168,62],[186,65],[202,73],[212,86]],
    [[66,219],[74,203],[83,188],[101,157]],
    [[90,264],[121,251],[139,245],[157,240],[175,236],[192,233]],
    [[125,281],[162,270],[180,266],[198,262]],
    [[219,139],[234,136],[246,148],[244,166]],
    [[274,113],[282,96],[298,80],[321,68],[338,61]],
    [[372,59],[389,62],[403,86],[395,100],[376,125]],
    [[298,264],[315,262],[332,260],[368,257]],
    [[425,231],[446,231],[443,255],[424,256]],
    [[440,102],[452,88],[463,81]],
    [[509,79],[520,95],[517,112]],
    [[557,134],[566,119],[575,105],[584,91],[600,79]],
    [[637,101],[646,89],[662,83],[678,103],[671,119]],
    [[522,256],[558,257],[593,260],[628,263],[665,267]],
    [[616,214],[658,214],[708,217],[724,214]],
    [[609,234],[628,236],[646,237],[666,239]],
    [[719,246],[754,250],[773,252],[791,253]],
    [[692,145],[732,139],[761,147],[774,139]],
    [[824,142],[868,142],[928,142]],
    [[737,276],[775,280],[795,282],[816,282]],
    [[853,280],[887,274],[920,262],[937,250]],
    [[898,239],[880,245],[862,249],[827,253]],
    [[979,133],[991,182],[990,198],[978,215],[962,221]]
  ];
  const sticky = circuits[20][3];
  const active = new Map();
  const pick = a => a[Math.floor(Math.random() * a.length)];
  let timer, hovering = false;

  function pulse(socket, bright, delay) {
    if (active.has(socket) || active.size >= 6) return;
    const [x,y] = socket;
    const spot = document.createElement('span');
    spot.dataset.bulb = "";
    spot.setAttribute('aria-hidden','true');
    const colour = bright
      ? '#fff 0%,#ffcfef 19%,#ff3baf99 40%,transparent 100%'
      : '#210518 0%,#42052a 30%,#260217c9 47%,transparent 77%';
    spot.style.cssText = 'position:absolute;pointer-events:none;opacity:0;transform:translate(-50%,-50%);' +
      'left:'+x/1024*100+'%;top:'+y/341*100+'%;width:'+ (bright?32:23)/1024*100+'%;aspect-ratio:1;background:radial-gradient(circle,'+colour+')';
    brand.append(spot);
    active.set(socket, spot);
    const animation = spot.animate(
      [0, .96, .91, .28, .85, .88, 0].map((opacity,i) => ({
        opacity, offset:[0,.06,.26,.34,.41,.82,1][i]
      })), {duration:socket===sticky?1350:360+Math.random()*480, delay});
    const clear = () => { spot.remove(); if (active.get(socket) === spot) active.delete(socket); };
    animation.onfinish = animation.oncancel = clear;
  }

  function spark() {
    const group = pick(circuits);
    const start = Math.floor(Math.random()*group.length);
    const cluster = Math.random()<.17;
    const bright = Math.random()<.28;
    for (let i=0; i<(cluster?3:1); i++)
      pulse(group[(start+i)%group.length], bright, i*22);
    timer = setTimeout(spark, 125+Math.random()*240);
  }

  function refresh() {
    clearTimeout(timer);
    active.forEach(el => {
      el.getAnimations().forEach(a=>a.cancel());
      el.remove();
    });
    active.clear();
    if (home.dataset.theme !== 'cabaret' || !hovering || !enabled.matches || document.hidden) return;
    pulse(sticky,false,0);
    pulse(pick(circuits[1]),false,65);
    pulse(pick(circuits[12]),true,115);
    spark();
  }
  logo.addEventListener('pointerenter', e => {hovering = e.pointerType !== 'touch';refresh();});
  logo.addEventListener('pointerleave', () => {hovering=false;refresh();});
  enabled.addEventListener('change',refresh);
  document.addEventListener('visibilitychange',refresh);
  new MutationObserver(refresh).observe(home,{attributes:true,attributeFilter:['data-theme']});
})();
