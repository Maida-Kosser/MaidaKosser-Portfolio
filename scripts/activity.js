(() => {
  const days = Object.entries(snapshot);
  const format = new Intl.DateTimeFormat('en-GB',{timeZone:'UTC',dateStyle:'medium'});
  const date = iso => format.format(new Date(iso+'T00:00:00Z'));
  const range = date(days[0][0]) + ' – ' + date(days.at(-1)[0]);
  const reading = $('#reading'), play = $('#animate'), speed = $('#speed');
  const scrub = document.createElement('input');
  scrub.type = 'range';
  scrub.min = '0';
  scrub.max = String(days.length);
  scrub.value = '0';
  scrub.id = 'day-slider';
  scrub.setAttribute('aria-label', 'Select a day in the contribution calendar');
  scrub.setAttribute('aria-valuetext', range);
  $('#calendar').after(scrub);
  scrub.oninput = () => {stop(); select(Number(scrub.value)-1)};
  let cursor = -1, timer = null, rate = 1;
  $('#total').textContent = days.reduce((sum,[,count]) => sum+count,0)+' contributions';
  reading.textContent = range;

  const cells = days.map(([day,count],i) => {
    const cell = document.createElement('button');
    cell.type = 'button';
    cell.tabIndex = i === 0 ? 0 : -1;
    cell.title = date(day)+' · '+count+(count===1?' contribution':' contributions');
    cell.setAttribute('aria-label',cell.title);
    cell.dataset.level = count===0?0:count<4?1:count<10?2:count<20?3:4;
    cell.onpointerenter = () => { if(!timer) reading.textContent = cell.title };
    cell.onclick = () => { stop(); select(i) };
    cell.onkeydown = event => {
      const shift = {ArrowDown:1,ArrowUp:-1,ArrowRight:7,ArrowLeft:-7}[event.key];
      if(!shift) return;
      event.preventDefault();
      stop();
      select(Math.min(days.length-1,Math.max(0,i+shift)));
      cells[cursor].focus({preventScroll:true});
    };
    $('#calendar').append(cell);
    return cell;
  });

  function select(index) {
    cells[Math.max(0,cursor)].tabIndex = -1;
    cells[cursor]?.classList.remove('current');
    cursor = index;
    cells[Math.max(0,cursor)].tabIndex = 0;
    cells[cursor]?.classList.add('current');
    reading.textContent = cells[cursor]?.title || range;
    scrub.value = String(cursor+1);
    scrub.setAttribute('aria-valuetext', reading.textContent);
  }
  function stop() {
    clearInterval(timer);
    timer = null;
    play.textContent = '▶ Play timeline';
  }
  function start() {
    stop();
    if(cursor===cells.length-1) select(-1);
    play.textContent = 'Ⅱ Pause';
    timer = setInterval(()=>{
      select(cursor+1);
      if(cursor===cells.length-1) stop();
    },(motion?150:950)/rate);
  }
  play.onclick = () => timer ? stop() : start();
  speed.onclick = () => {
    rate = rate===4?1:rate*2;
    speed.textContent = rate+'×';
    if(timer) start();
  };
  $('#restart').onclick = () => {stop(); select(-1)};
  $('#calendar').onpointerleave = () => {reading.textContent = cells[cursor]?.title || range};
  document.addEventListener('visibilitychange',()=>{if(document.hidden) stop()});
})();
