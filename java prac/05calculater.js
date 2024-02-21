let number1 = parseFloat(prompt("enter your number 1"))
let number2 = parseFloat(prompt("enter your number 2"))


let opr = prompt("Select an Operator options are :(+,-,*,/)")
if(opr =="+"){
    answer = number1 + number2;
    document.write("By Addition =" + answer)
}
else if(opr == "-"){
    answer = number1 - number2
    document.write("By Subtraction =" + answer)
}


else if(opr == "*"){
    answer = number1 * number2
    document.write("By multiplication ="+ answer)
}
else if(opr == "/"){
    answer = number1 / number2
    document.write("By division =" + answer)
}
else {
   document.write("correct your answer")
}













