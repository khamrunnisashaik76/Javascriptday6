function check(){
    // let strings="this is example";
    // hi=strings.indexOf("string");
    // let slicing=strings.slice(hi,14)
    // alert(slicing);
    let inventori="mobile,laptop,tablet,desktop,smartwatch,camera";
    let valuez=document.getElementById("search").value;
    document.writeln(valuez);
    if(inventori.includes(valuez)){
        document.writeln("Found");
        let finalSize=valuez.length;
        let initialSize=inventori.indexOf(valuez);
        let slicing=inventori.slice(initialSize,initialSize+finalSize);
        document.writeln(slicing);
    }
    else{
        document.writeln("Not found");
    }
}