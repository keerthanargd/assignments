let entries: Map<String,Boolean[]>=new Map();
entries.set("Alice", [true, true, false, true]);
entries.set("Bob", [true, false, false, true]);
entries.set("Carol", [true, true, true, true]);
let output:Map<string,number>=new Map();

//let student:string;
for(let [student,attendence] of entries){
    let present:number=0;
let absent:number=0;
    for(let data of attendence){
        if(data==true){
            present++;
        }
        else{
            absent++
        }
               
    }
    let calculate:number=0;
    calculate=(present/attendence.length)*100;
    
    //console.log(calculate);
    if(calculate<75){
        console.log("student name--" +student, "==>" +calculate, "%", "not eligable");
    }
    output.set(student,calculate);


}
 console.log(output);