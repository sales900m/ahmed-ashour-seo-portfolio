
document.querySelectorAll('.filters button').forEach(b=>b.onclick=()=>{
 document.querySelectorAll('.filters button').forEach(x=>x.classList.remove('on'));b.classList.add('on');
 const f=b.dataset.f;document.querySelectorAll('.proj').forEach(c=>{c.style.display=(f==='all'||c.dataset.cat===f)?'flex':'none';});
});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;cio.unobserve(e.target);
 const el=e.target,end=+el.dataset.count,suf=el.dataset.suffix||'';let t0=null;
 const step=t=>{if(!t0)t0=t;const p=Math.min((t-t0)/1600,1);el.textContent=Math.round(end*(1-Math.pow(1-p,3)))+suf;if(p<1)requestAnimationFrame(step)};
 requestAnimationFrame(step)}),{threshold:.5});
document.querySelectorAll('[data-count]').forEach(el=>cio.observe(el));
