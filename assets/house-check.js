/* Houston house check: plain-language install checklist. No data leaves the page. */
(function(){
  var f=document.getElementById('hc-form'), out=document.getElementById('hc-out');
  if(!f||!out) return;
  function val(n){var e=f.querySelector('input[name="'+n+'"]:checked');return e?e.value:'';}
  function li(t){var x=document.createElement('li');x.textContent=t;return x;}
  f.addEventListener('submit',function(e){
    e.preventDefault();
    var fnd=val('fnd'),age=val('age'),proj=val('proj'),flr=val('flr');
    var signs=[].map.call(f.querySelectorAll('input[name="sign"]:checked'),function(i){return i.value;});
    out.innerHTML='';
    if(!fnd||!proj){var p=document.createElement('p');p.textContent='Please answer question 1 and question 3 so we can build your list.';out.appendChild(p);out.focus();return;}
    var check=[],photos=['A photo of the whole tub or shower area','A close photo of the drain end of the tub','The doorway into the bathroom'];
    if(fnd==='slab'||fnd==='unsure'){
      check.push('Whether the new drain can use the old drain spot. Matching it keeps a slab job simple.');
      if(proj==='roll') check.push('A roll-in shower often needs the drain moved or the floor lowered. Ask for slab cut, patch and inspection as separate quote lines.');
      if(proj==='low') check.push('Whether a low-threshold pan can sit on the slab without cutting concrete.');
      if(proj==='tub') check.push('Left-drain or right-drain model to match your current tub.');
      if(age==='new'||age==='mid'||age==='unsure') check.push('Whether the slab is post-tensioned. If any cut is planned, the quote should say how the cables will be located first.');
    }
    if(fnd==='pier'||fnd==='unsure'){
      check.push('Joists and beams under the bathroom, and support for the filled weight of the tub or shower.');
      check.push('Old water damage or soft wood in the crawl space, and how hidden damage will be priced.');
      photos.push('The crawl-space access door, if you can reach it');
    }
    if(fnd==='raised'){
      check.push('The delivery path: outside stairs, landings and the turn at the front door.');
      check.push('Plumbing under the raised floor, and pipe insulation against wind and freezes.');
      check.push('Any floodplain paperwork your city or county asks for.');
      photos.push('The front steps and entry door');
    }
    if(age==='old') check.push('Older plumbing and framing, which may need updating once the old tub is out.');
    if(flr==='up'){check.push('Filled weight of the chosen model and a framing check under a second-floor bath.');photos.push('The staircase and top landing');}
    if(signs.indexOf('crack')>-1) check.push('Signs of foundation movement. The base must be level, and active movement may need a foundation check first.');
    if(signs.indexOf('leak')>-1) check.push('The area around the old tub for hidden damage behind the wall and under the floor.');
    if(signs.indexOf('steps')>-1 && fnd!=='raised'){check.push('The outside steps on the delivery path, and whether rails or a ramp would help the bather too.');photos.push('The front steps and entry door');}
    check.push('The permit path for your address (City of Houston, another city, or Harris County).');
    if(proj==='tub') check.push('Hot water supply and any electrical circuit for jets or a heater.');
    var h=document.createElement('h3');h.textContent='What your quote and site visit should cover';out.appendChild(h);
    var ul=document.createElement('ul');check.forEach(function(t){ul.appendChild(li(t));});out.appendChild(ul);
    var h2=document.createElement('h3');h2.textContent='Photos that help us quote';out.appendChild(h2);
    var ul2=document.createElement('ul');photos.forEach(function(t){ul2.appendChild(li(t));});out.appendChild(ul2);
    var p=document.createElement('p');p.innerHTML='Ready? Call <a href="tel:+18887792284">1-888-779-2284</a> or use the quote button, and mention your answers.';out.appendChild(p);
    out.focus();
  });
})();
