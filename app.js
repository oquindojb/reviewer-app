function showPage(pageId){
document.querySelectorAll("#app > div").forEach(div=>{
div.classList.add("hidden");
});
document.getElementById(pageId).classList.remove("hidden");
}