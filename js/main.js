document.querySelectorAll('.num').forEach(el=>{
const t=+el.dataset.target;
const io=new IntersectionObserver(es=>{
if(es[0].isIntersecting){
let v=0,s=Math.max(1,Math.ceil(t/60));
const i=setInterval(()=>{
v+=s;
if(v>=t){v=t;clearInterval(i);}
el.textContent=v;
},20);
io.disconnect();
}
});
io.observe(el);
});