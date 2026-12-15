let hour=new Date().getHours();
let greeting="";
if (hour < 12){
    greeting="Good Morning! Every day is a chance to spread a little joy.";
}
else if(hour<17){
    greeting="Good Afternoon! Find something lovely today.";
}
else{
    greeting="Good Evening! Make someone's day special.";
}
document.getElementById("greeting").textContent=greeting;




document.addEventListener("DOMContentLoaded",function(){
    const welcomeButton=document.getElementById("welcomeBtn");
    welcomeButton.addEventListener("click",function(){
        alert("Welcome to Little joys! Little things,big happiness!")

    });

});