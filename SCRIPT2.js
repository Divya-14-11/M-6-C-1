function percentage(){

    var math = parseInt(document.getElementById("math").value)

    var sci = parseInt(document.getElementById("sci").value)

    var sst = parseInt(document.getElementById("sst").value)

    var hindi = parseInt(document.getElementById("hindi").value)

    var total = math + sci + sst + hindi;

    var percent = (total / 400) * 100;

    document.write("YOUR PERCENTAGE IS " + percent + "%");
}