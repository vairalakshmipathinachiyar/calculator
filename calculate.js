let final=document.getElementById("display")


function append(number){
    final.value+=number
}
function clearDisplay(){
   final.value=""
}
function calculate(){
    final.value=eval(final.value);
    
}
