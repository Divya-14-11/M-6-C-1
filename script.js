function elegible() {
    var a = parseInt(document.getElementById("num1").value)
    if (a >= 18) {
        document.write("YOU ARE ELIGIBLE TO CAST VOTE")
    }
    else {
        document.write("YOU ARE NOT ELIGIBLE TO CAST VOTE")
    }
}