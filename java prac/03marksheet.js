


var studentName = prompt("Enter Your Name")
let Eng = parseFloat(prompt("Enter Your English Marks"))
let Urdu = parseFloat(prompt("Enter Your Urdu  Marks"))
let Physics = parseFloat(prompt("Enter Your Physics Marks"))

document.write("Student Name =" + studentName +"<br>")
document.write("English Marks =" + Eng +"<br>")
document.write("Urdu Marks =" + Urdu +"<br>")
document.write("Physics Marks =" + Physics +"<br>")
let total = Eng + Urdu +Physics
document.write("Total Marks =" + total + "<br>")


let per = (total / 300) * 100;
document.write("percentage =" + per + "<br>")


if(per <= 100 && per >= 80) {
    document.write("Grade A+")
}else if(per <= 79 && per >= 70 ){
    document.write("Grade A")
}else if(per <= 69 && per >= 60 ){
    document.write("Grade B")
}else if(per <= 59 && per >= 50 ){
    document.write("Grade C")
}else if(per <= 49 && per >= 40 ){
    document.write("Grade D")
}else {
    document.write("fail ")
}
