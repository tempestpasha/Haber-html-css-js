const newsData = [
{title:"Mecliste Kritik Oylama",desc:"Yeni yasa tasarısı görüşülüyor.",img:"https://picsum.photos/500/300?2",cat:"gundem"},
{title:"Dolar Yükselişte",desc:"Piyasalarda sert hareket.",img:"https://picsum.photos/500/300?3",cat:"ekonomi"},
{title:"Yeni iPhone Tanıtıldı",desc:"Teknoloji devinden sürpriz.",img:"https://picsum.photos/500/300?4",cat:"teknoloji"},
{title:"Şampiyonluk Maçı",desc:"Final maçı nefes kesti.",img:"https://picsum.photos/500/300?5",cat:"gundem"},
{title:"Borsa Rekor Kırdı",desc:"Yatırımcılar memnun.",img:"https://picsum.photos/500/300?6",cat:"ekonomi"},
{title:"Yapay Zeka Zirvesi",desc:"Uzmanlar İstanbul’da buluştu.",img:"https://picsum.photos/500/300?7",cat:"teknoloji"}
];

function loadNews(){
newsData.forEach(n=>{
const card=document.createElement("div");
card.className="card";
card.innerHTML=`
<img src="${n.img}">
<div class="card-content">
<h3>${n.title}</h3>
<p>${n.desc}</p>
</div>
`;
document.getElementById(n.cat)?.appendChild(card);

const li=document.createElement("li");
li.textContent=n.title;
document.getElementById("trendList").appendChild(li);
});
}

function toggleDark(){
document.body.classList.toggle("dark");
}

loadNews();

let slides=document.querySelectorAll(".slide");
let index=0;

setInterval(()=>{
  slides[index].classList.remove("active");
  index=(index+1)%slides.length;
  slides[index].classList.add("active");
},4000);

const searchInput=document.getElementById("searchInput");

searchInput.addEventListener("keyup",()=>{
  const value=searchInput.value.toLowerCase();
  const cards=document.querySelectorAll(".news-card");

  cards.forEach(card=>{
    const title=card.querySelector("h3").textContent.toLowerCase();
    card.style.display=title.includes(value)?"block":"none";
  });
});

document.getElementById("darkToggle").addEventListener("click",()=>{
  document.body.classList.toggle("dark");
});

document.querySelectorAll(".commentBtn").forEach((btn,i)=>{
  btn.addEventListener("click",()=>{
    const input=document.querySelectorAll(".commentInput")[i];
    const text=input.value;
    if(!text) return;

    let comments=JSON.parse(localStorage.getItem("comments"+i))||[];
    comments.push(text);
    localStorage.setItem("comments"+i,JSON.stringify(comments));
    renderComments(i);
    input.value="";
  });
});

function renderComments(i){
  const list=document.querySelectorAll(".commentList")[i];
  list.innerHTML="";
  let comments=JSON.parse(localStorage.getItem("comments"+i))||[];
  comments.forEach(c=>{
    list.innerHTML+=`<p>• ${c}</p>`;
  });
}

document.querySelectorAll(".commentList").forEach((_,i)=>renderComments(i));