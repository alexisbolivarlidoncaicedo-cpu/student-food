const DAYS = ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"];
const DEFAULT_MEALS = [
 {id:1,day:"Monday",type:"Lunch",name:"Chicken & rice bowl",emoji:"🍚",description:"Grilled chicken served with rice and seasonal vegetables.",ingredients:"Chicken, rice, broccoli, carrots, olive oil",location:"Campus dining hall · Counter 2",time:"13:00 – 15:00"},
 {id:2,day:"Monday",type:"Dinner",name:"Vegetable pasta",emoji:"🍝",description:"Pasta with a light tomato and vegetable sauce.",ingredients:"Pasta, tomato, courgette, onion, parmesan",location:"Campus dining hall · Counter 1",time:"19:00 – 20:30"},
 {id:3,day:"Tuesday",type:"Lunch",name:"Mediterranean wrap",emoji:"🌯",description:"A whole-wheat wrap with hummus and fresh vegetables.",ingredients:"Whole-wheat tortilla, hummus, lettuce, tomato, cucumber",location:"Campus dining hall · Counter 2",time:"13:00 – 15:00"},
 {id:4,day:"Tuesday",type:"Dinner",name:"Omelette & salad",emoji:"🍳",description:"A simple vegetable omelette with a side salad.",ingredients:"Eggs, spinach, tomato, lettuce, olive oil",location:"Campus dining hall · Counter 1",time:"19:00 – 20:30"},
 {id:5,day:"Wednesday",type:"Lunch",name:"Lentil bowl",emoji:"🥗",description:"Warm lentils with roasted vegetables and herbs.",ingredients:"Lentils, peppers, carrots, onion, parsley",location:"Campus dining hall · Counter 2",time:"13:00 – 15:00"},
 {id:6,day:"Wednesday",type:"Dinner",name:"Chicken quesadilla",emoji:"🫓",description:"Toasted tortilla filled with chicken and vegetables.",ingredients:"Tortilla, chicken, peppers, cheese, tomato",location:"Campus dining hall · Counter 1",time:"19:00 – 20:30"},
 {id:7,day:"Thursday",type:"Lunch",name:"Tuna couscous",emoji:"🥙",description:"Couscous with tuna, sweetcorn and crunchy vegetables.",ingredients:"Couscous, tuna, sweetcorn, cucumber, lemon",location:"Campus dining hall · Counter 2",time:"13:00 – 15:00"},
 {id:8,day:"Thursday",type:"Dinner",name:"Baked potato",emoji:"🥔",description:"A baked potato with a fresh side salad.",ingredients:"Potato, natural yoghurt, chives, lettuce, tomato",location:"Campus dining hall · Counter 1",time:"19:00 – 20:30"},
 {id:9,day:"Friday",type:"Lunch",name:"Turkey rice bowl",emoji:"🍛",description:"Rice with turkey strips and colourful vegetables.",ingredients:"Rice, turkey, peas, carrots, paprika",location:"Campus dining hall · Counter 2",time:"13:00 – 15:00"},
 {id:10,day:"Friday",type:"Dinner",name:"Homemade pizza",emoji:"🍕",description:"A small vegetable pizza with mozzarella.",ingredients:"Pizza base, tomato sauce, mozzarella, peppers, mushrooms",location:"Campus dining hall · Counter 1",time:"19:00 – 20:30"},
 {id:11,day:"Saturday",type:"Lunch",name:"Chickpea salad",emoji:"🥗",description:"A filling salad with chickpeas and fresh vegetables.",ingredients:"Chickpeas, tomato, cucumber, feta, olive oil",location:"Campus dining hall · Counter 2",time:"13:00 – 15:00"},
 {id:12,day:"Saturday",type:"Dinner",name:"Veggie fried rice",emoji:"🍚",description:"Rice stir-fried with vegetables and egg.",ingredients:"Rice, egg, peas, carrots, soy sauce",location:"Campus dining hall · Counter 1",time:"19:00 – 20:30"},
 {id:13,day:"Sunday",type:"Lunch",name:"Roast chicken plate",emoji:"🍗",description:"Roast chicken with potatoes and a side of vegetables.",ingredients:"Chicken, potatoes, green beans, olive oil",location:"Campus dining hall · Counter 2",time:"13:00 – 15:00"},
 {id:14,day:"Sunday",type:"Dinner",name:"Tomato soup & toast",emoji:"🍅",description:"A comforting tomato soup with whole-grain toast.",ingredients:"Tomatoes, onion, vegetable stock, whole-grain bread",location:"Campus dining hall · Counter 1",time:"19:00 – 20:30"}
];
const DEFAULT_TRACKER = Object.fromEntries(DAYS.map(d=>[d,{Lunch:false,Dinner:false}]));
const recipes = [
 {name:"Chicken & veggie rice bowl",emoji:"🍚",time:20,cost:3.2,ingredients:[["Chicken",150,1.4],["Rice",80,.35],["Mixed vegetables",120,.9],["Olive oil",10,.15]],desc:"Cook the rice. Pan-cook chicken pieces, add vegetables, then serve together."},
 {name:"Chickpea & tomato salad",emoji:"🥗",time:10,cost:2.1,ingredients:[["Chickpeas",120,.65],["Tomato",100,.45],["Cucumber",80,.35],["Feta",30,.5],["Olive oil",10,.15]],desc:"Rinse chickpeas, chop the vegetables, crumble feta and mix with olive oil."},
 {name:"Quick veggie omelette",emoji:"🍳",time:12,cost:1.8,ingredients:[["Eggs",2,.65],["Spinach",40,.4],["Tomato",80,.35],["Bread",1,.4]],desc:"Cook spinach and tomato in a pan. Add beaten eggs and cook until set. Serve with bread."},
 {name:"Tomato & lentil pasta",emoji:"🍝",time:25,cost:2.4,ingredients:[["Pasta",90,.35],["Lentils",80,.55],["Tomato sauce",100,.65],["Onion",40,.2],["Cheese",15,.35]],desc:"Boil pasta. Warm lentils with tomato sauce and onion, then combine and add cheese."}
];
let meals = load("sf_meals", DEFAULT_MEALS);
let tracker = load("sf_tracker", DEFAULT_TRACKER);
let selectedMealId = null;
let currentBasket = [];

function load(key,fallback){try{const value=localStorage.getItem(key);return value?JSON.parse(value):structuredClone(fallback)}catch{return structuredClone(fallback)}}
function save(){localStorage.setItem("sf_meals",JSON.stringify(meals));localStorage.setItem("sf_tracker",JSON.stringify(tracker))}
function escapeHtml(s=""){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function toast(message){const el=document.getElementById("toast");el.textContent=message;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2300)}
function showTab(tab){document.querySelectorAll(".view").forEach(v=>v.classList.toggle("active",v.id===tab));document.querySelectorAll("[data-tab]").forEach(b=>b.classList.toggle("active",b.dataset.tab===tab));window.scrollTo({top:0,behavior:"smooth"})}
document.querySelectorAll("[data-tab]").forEach(b=>b.addEventListener("click",()=>showTab(b.dataset.tab)));

function renderMenu(){
 const root=document.getElementById("weeklyMenu");root.innerHTML="";
 DAYS.forEach((day,i)=>{
  const col=document.createElement("div");col.className="day-column";
  col.innerHTML=`<div class="day-heading">${day}<span>${["Week start","Day 2","Day 3","Day 4","Day 5","Weekend","Weekend"][i]}</span></div>`;
  ["Lunch","Dinner"].forEach(type=>{
   const meal=meals.find(m=>m.day===day&&m.type===type);
   if(meal){const card=document.createElement("button");card.className="meal-card";card.type="button";card.innerHTML=`<div class="meal-type">${type}</div><div class="meal-emoji">${escapeHtml(meal.emoji||"🍽️")}</div><h3>${escapeHtml(meal.name)}</h3><p>View meal details ↗</p>`;card.addEventListener("click",()=>openMeal(meal.id));col.append(card)}
   else{const empty=document.createElement("button");empty.className="missing-meal";empty.type="button";empty.textContent=`＋ Add ${type.toLowerCase()}`;empty.addEventListener("click",()=>openEditor(null,day,type));col.append(empty)}
  });root.append(col);
 });
}
function openMeal(id){const m=meals.find(x=>x.id===id);if(!m)return;selectedMealId=id;document.getElementById("modalTitle").textContent=m.name;document.getElementById("modalDescription").textContent=m.description||"No description added yet.";document.getElementById("modalIngredients").textContent=m.ingredients||"Not specified";document.getElementById("modalLocation").textContent=m.location||"Not specified";document.getElementById("modalTime").textContent=m.time||"Not specified";document.getElementById("mealModal").classList.add("open")}
function closeModal(){document.getElementById("mealModal").classList.remove("open")}
document.getElementById("closeModal").onclick=closeModal;
document.getElementById("mealModal").addEventListener("click",e=>{if(e.target.id==="mealModal")closeModal()});
document.getElementById("addMealBtn").onclick=()=>openEditor(null,"Monday","Lunch");
document.getElementById("editMealBtn").onclick=()=>{const m=meals.find(x=>x.id===selectedMealId);closeModal();if(m)openEditor(m)};
document.getElementById("closeEditModal").onclick=()=>document.getElementById("editModal").classList.remove("open");
document.getElementById("editModal").addEventListener("click",e=>{if(e.target.id==="editModal")e.currentTarget.classList.remove("open")});
function openEditor(meal=null,day="Monday",type="Lunch"){
 const form=document.getElementById("mealForm");form.reset();document.getElementById("mealId").value=meal?.id||"";
 document.getElementById("editModalTitle").textContent=meal?"Edit meal":"Add a meal";
 document.getElementById("mealDay").innerHTML=DAYS.map(d=>`<option ${d===(meal?.day||day)?"selected":""}>${d}</option>`).join("");
 document.getElementById("mealType").value=meal?.type||type;
 ["mealName","mealDescription","mealIngredients","mealLocation","mealTime"].forEach((id,i)=>document.getElementById(id).value=meal?[meal.name,meal.description,meal.ingredients,meal.location,meal.time][i]:"");
 if(!meal){document.getElementById("mealLocation").value="Campus dining hall";document.getElementById("mealTime").value=type==="Lunch"?"13:00 – 15:00":"19:00 – 20:30"}
 document.getElementById("deleteMealBtn").style.display=meal?"inline-block":"none";
 document.getElementById("editModal").classList.add("open");
}
document.getElementById("mealForm").addEventListener("submit",e=>{
 e.preventDefault();const id=Number(document.getElementById("mealId").value);
 const item={id:id||Date.now(),day:document.getElementById("mealDay").value,type:document.getElementById("mealType").value,name:document.getElementById("mealName").value.trim(),emoji:"🍽️",description:document.getElementById("mealDescription").value,ingredients:document.getElementById("mealIngredients").value,location:document.getElementById("mealLocation").value,time:document.getElementById("mealTime").value};
 if(id)meals=meals.map(m=>m.id===id?item:m);else meals.push(item);
 save();renderMenu();document.getElementById("editModal").classList.remove("open");toast("Menu saved successfully.");
});
document.getElementById("deleteMealBtn").onclick=()=>{const id=Number(document.getElementById("mealId").value);meals=meals.filter(m=>m.id!==id);save();renderMenu();document.getElementById("editModal").classList.remove("open");toast("Meal deleted.")};

document.getElementById("preferencesForm").addEventListener("submit",e=>{
 e.preventDefault();const budget=Number(document.getElementById("budget").value)||30,avoid=document.getElementById("avoid").value.toLowerCase().split(",").map(s=>s.trim()).filter(Boolean),prefer=document.getElementById("prefer").value.toLowerCase().split(",").map(s=>s.trim()).filter(Boolean),time=Number(document.getElementById("prepTime").value);
 const filtered=recipes.filter(r=>r.time<=time&&!avoid.some(a=>(r.name+" "+r.ingredients.map(x=>x[0]).join(" ")).toLowerCase().includes(a)));
 const sorted=filtered.sort((a,b)=>Number(prefer.some(p=>(a.name+" "+a.ingredients.map(x=>x[0]).join(" ")).toLowerCase().includes(p)))*-1-Number(prefer.some(p=>(b.name+" "+b.ingredients.map(x=>x[0]).join(" ")).toLowerCase().includes(p)))*-1);
 const chosen=sorted.length?sorted.slice(0,3):recipes.filter(r=>r.time<=time).slice(0,2);
 const chat=document.getElementById("chatMessages");chat.innerHTML=`<div class="user-message">Budget: €${budget.toFixed(2)} · Avoid: ${escapeHtml(avoid.join(", ")||"Nothing specified")} · Prefer: ${escapeHtml(prefer.join(", ")||"Open to ideas")} · Up to ${time} min</div><div class="assistant-message" style="margin-top:13px"><span class="bot-avatar">✦</span><div><b>Food assistant</b><p>${chosen.length?"Here are a few ideas that fit your time preference. Prices are illustrative estimates.":"I couldn't find an exact match. Try increasing your preparation time or changing the foods to avoid."}</p></div></div>`;
 const results=document.getElementById("recipeResults");results.innerHTML="";chosen.forEach(r=>{const card=document.createElement("article");card.className="recipe-card";card.innerHTML=`<div class="recipe-emoji">${r.emoji}</div><h3>${escapeHtml(r.name)}</h3><p>${escapeHtml(r.desc)}</p><div class="recipe-meta"><span>◷ ${r.time} min</span><span>≈ €${r.cost.toFixed(2)}</span></div><button type="button">＋ Add ingredients</button>`;card.querySelector("button").onclick=()=>addRecipeToBasket(r,budget);results.append(card)});
 currentBasket=[];renderBasket();if(!chosen.length)toast("No matching recipes found.");
});
function addRecipeToBasket(recipe,budget){
 recipe.ingredients.forEach(([name,qty,price])=>{const existing=currentBasket.find(x=>x.name===name);if(existing)existing.price+=price;else currentBasket.push({name,qty,price,checked:false})});
 renderBasket();const total=currentBasket.reduce((s,x)=>s+x.price,0);toast(total>budget?"Added. Basket estimate is above your budget.":"Ingredients added to your basket.");
}
function renderBasket(){const root=document.getElementById("basketItems");root.innerHTML="";if(!currentBasket.length){root.innerHTML='<p class="empty-state">Generate meal ideas to build your shopping basket.</p>'}currentBasket.forEach((item,i)=>{const label=document.createElement("label");label.className="basket-item";label.innerHTML=`<input type="checkbox" ${item.checked?"checked":""}><span class="${item.checked?"checked":""}">${escapeHtml(item.name)} · ${item.qty}g</span><b>€${item.price.toFixed(2)}</b>`;label.querySelector("input").onchange=e=>{item.checked=e.target.checked;label.querySelector("span").classList.toggle("checked",item.checked)};root.append(label)});document.getElementById("basketTotal").textContent="€"+currentBasket.reduce((s,x)=>s+x.price,0).toFixed(2)}

document.getElementById("profileForm").addEventListener("submit",e=>{e.preventDefault();const first=document.getElementById("firstName").value.trim(),last=document.getElementById("lastName").value.trim();document.getElementById("avatarInitials").textContent=((first[0]||"")+(last[0]||"")).toUpperCase();document.getElementById("profileSaved").textContent="Saved";toast("Profile details saved in this browser.")});
document.getElementById("togglePassword").onclick=()=>{const input=document.getElementById("password"),btn=document.getElementById("togglePassword");input.type=input.type==="password"?"text":"password";btn.textContent=input.type==="password"?"Show":"Hide"};
document.getElementById("saveSubscription").onclick=()=>{document.getElementById("priceDisplay").textContent=Number(document.getElementById("monthlyPrice").value||0).toFixed(0);document.getElementById("mealsDisplay").textContent=document.getElementById("mealsPerDay").value+" meal"+(document.getElementById("mealsPerDay").value==="1"?"":"s");toast("Demo subscription updated.")};
function renderTracker(){const root=document.getElementById("tracker");root.innerHTML="";let count=0,total=14;DAYS.forEach(day=>{const col=document.createElement("div");col.className="tracker-day";col.innerHTML=`<strong>${day.slice(0,3)}</strong><div class="tracker-meals"></div>`;["Lunch","Dinner"].forEach(type=>{if(tracker[day]?.[type])count++;const b=document.createElement("button");b.className="tracker-toggle "+(tracker[day]?.[type]?"collected":"");b.textContent=type==="Lunch"?"L":"D";b.title=`${day} ${type}: ${tracker[day]?.[type]?"collected":"not collected"}`;b.setAttribute("aria-label",b.title);b.onclick=()=>{tracker[day][type]=!tracker[day][type];save();renderTracker()};col.querySelector(".tracker-meals").append(b)});root.append(col)});document.getElementById("trackerSummary").textContent=`${count} of ${total} meals collected this week.`}
document.getElementById("resetDemo").onclick=()=>{if(!confirm("Reset the menu and tracker to the original sample data?"))return;meals=structuredClone(DEFAULT_MEALS);tracker=structuredClone(DEFAULT_TRACKER);save();renderMenu();renderTracker();document.getElementById("profileForm").reset();document.getElementById("firstName").value="Alex";document.getElementById("lastName").value="Student";document.getElementById("email").value="alex.student@edu.upct.es";document.getElementById("avatarInitials").textContent="AS";toast("Demo data reset.")};

renderMenu();renderTracker();
