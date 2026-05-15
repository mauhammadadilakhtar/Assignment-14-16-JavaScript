//1

// let studentnames=[];
// let studentnames = new Array();

//2
 
// let studentnames=["Ali","Waseem","Nadeem","Khalil"];
// document.write(studentnames);
//3

// let studentsnumber=["1","2","3","4"];
// document.write(studentsnumber);
//4

// let attendancerecord=[true,false,true,false,false];
// document.write(attendancerecord);

//5

// let mixeddata =["zeeshan",32,true,"null"];
// document.write(mixeddata);

//6

// var qualification=["SSC","HSC","BCS","BS","B-COM","MS","M-PHIL","PHD"]
//     document.write("qualification"+"</br>");

//7

// for(var i=0;i<qualification.length;i++)
//     document.write(i+1+") "+qualification[i]+"</br>");
// // for(var m=0;m<Qualification.length;m++);

//  8. Student Scores
// var names = ["Waseem", "Rahim", "Daim"];
// var scores = [400, 350, 450];
// var total = 500;

// document.write("<h3>Student Results:</h3>");
// for (var i = 0; i < names.length; i++) {
//     var percentage = (scores[i] / total) * 100;
//     document.write("score of ",names[i] + " Is " + scores[i] + 
//     " :  " + percentage.toFixed() + "%<br>");
// }


// 9. Color Array Operations

// var colors = ["Red", "Green", "Blue"];
// document.write("<h3>Colors:</h3>");
// document.write("Initial: " + colors + "<br>");

// a

// var addStart = prompt("Add color to beginning");
// colors.unshift(addStart);
// document.write("After add start: " + colors + "<br>");

 // b

// var addEnd = prompt("Add color to end:");
// colors.push(addEnd);
// document.write("After add end: " + colors + "<br>");

 // c

// colors.unshift("Yellow", "Pink");
// document.write("Add two at start: " + colors + "<br>");

// d

// colors.shift();
// document.write("Delete first: " + colors + "<br>");

 // e

// colors.pop();
// document.write("Delete last: " + colors + "<br>");

 // f

// var indexAdd = +prompt("Index to add color:");
// var colorName = prompt("Color name:");
// colors.splice(indexAdd, 0, colorName);
// document.write("After adding: " + colors + "<br>");

 // g

// var indexDel = +prompt("Index to delete:");
// var count = +prompt("How many to delete:");
// colors.splice(indexDel, count);
// document.write("After deleting: " + colors + "<br>");


 // 10. Sort Scores


// var scoreArray = [2000, 5000, 3000, 1000];

// document.write("<h3>Sorting Scores:</h3>");
// document.write("Original: " + scoreArray + "<br>");

// scoreArray.sort(function(a, b) {
//     return a - b;
// });

// document.write("Sorted: " + scoreArray);


//11


// document.write("<h1>Cities List:</h1>");
// var citiesnames=["karachi" , "islamabad" , "Hyderabad" , "lahore" , "Peshawar"];
// document.write(citiesnames.join(",")+"<br><br>");
// var addStart = prompt("Add city to begnining");
// citiesnames.unshift(addStart);
// document.write(citiesnames.join(",") + "<br>");

//12

// var arr=["This","is","my","cat"];
// document.write("<h1>Array:<h1/>")
// document.write(arr.join(","))

// var arr=["This","is","my","cat"];
// document.write("<h1> String:</h1>")
//  var str=arr.join(" ");
// document.write("<h1>"+str+"</h1>")



//13

// let devices= [];
// devices.push("Keyboard");
// devices.push("Printer");
// devices.push("Moniter");
// devices.push("Mouse");
// document.write(devices)
// devices.shift();
// document.write("<br><br> out:<br> "+ devices );
// devices.shift(devices)
//  document.write("<br><br> out:<br> " + devices );
// devices.shift(devices)
//  document.write("<br><br> out:<br> " + devices );
// devices.shift(devices)

//14

// let devices= [];
// devices.push("Keyboard");
// devices.push("Printer");
// devices.push("Moniter");
// devices.push("Mouse");
// document.write(devices)
// devices.pop();
// document.write("<br><br> out:<br> "+ devices );
// devices.pop(devices)
//  document.write("<br><br> out:<br> " + devices );
// devices.pop(devices)
//  document.write("<br><br> out:<br> " + devices );
// devices.pop(devices)
 
15//

// let mobilenames=["apple","samsung","motorolla","nokia","realme"]
// document.write("<select>")
// for(let i=0;i<mobilenames.length;i++){
// document.write("<option>" +mobilenames[i]+"</option>")}
// document.write("</select>")


