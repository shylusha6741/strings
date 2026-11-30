// let myString="Hero"
// let s='Prabhas';
// let s1=`Fauzi`;
// console.log(typeof myString);
// console.log(typeof s);
// console.log(typeof s1);


// let s="shylusha";
// console.log(s.charAt(1));
// console.log(s[1]);

// let str="Hero@123Hero";
// console.log("Length of the given string",str.length);
// //find the last index of string.
// console.log("Last Index:",str.length-1);
// //find the last character of string.
// console.log("Last Character:",str.charAt(str.length-1));
//traverse or iterate the string - character by character
// let str="Hero";
// for(let i=0;i<=str.length-1;i++){
//     // console.log(str.charAt(i));
//     //or
//     console.log(str[i]);

// }


//for in loop
// let str="Hero";
// for (let char in str){
//     console.log(str.charAt(char))
// }


//for of loop
// let str="Shylusha"
// for (let char of str){
//     console.log(char)
// }

//display string in reverse order
// let names="shylusha";
// console.log("Iterating in reverse order");
// for (let i=names.length-1;i>=0;i--){
//     console.log(names.charAt(i));
// }

// let s="Hero"
// let rev="";
// console.log("Before",rev);
// for(let i=s.length-1;i>=0;i--){
//     rev=rev+s.charAt(i)

// }
// console.log("After",rev);

// let str="MADAM"
// let rev="";
// for(let i=str.length-1;i>=0;i--){
//     rev=rev+str.charAt(i)

// }
// if (str===rev){
//     console.log(`Given String ${str} is A Palindrome`);
// }else{
//     console.log(`Given String ${str} is Not A Palindrome`);
// }


//display the count of alphabets,Numbers and Symbols
// let s="Hero@123";
// let aCount=0;
// let dCount=0;
// let sCount=0;
// for(let i=0;i<=s.length-1;i++){
//     let ch=s.charAt(i);
// if((ch>="A"&&ch<="Z")||(ch>="a"&&ch<="z")){
//     // console.log("Alphabet")
//     aCount++;
// }else if(ch>="0"&& ch<="9"){
//     // console.log("Digit");
//     dCount++;
// }else{
//     // console.log("Symbol");
//     sCount++;
// }


// }
// console.log("Alphabet Count=",aCount);
// console.log("Digit Count=",dCount);
// console.log("Symbol Count=",sCount);

// count the vowels in the given string.
// let s="Hero"
// let vCount=0;
// for(let i=0;i<=s.length-1;i++){
//     let ch=s.charAt(i);
//     if(ch==="A"||ch==="E"||ch==="I"||ch==="O"||ch==="U"||ch==="a"||ch==="e"||ch==="i"||ch==="o"||ch==="u");

// }{
//     vCount++;
// }
// console.log("Vowel Count in Given String",vCount)
//store the string character by character in a array
// let s="Hero"
// let myArr=[];
// console.log("Before");
// console.log(myArr);
// //After Copying
// for(let i=0;i<=s.length-1;i++){
//     myArr[i]=s.charAt(i);
// }
// console.log("After");
// console.log(myArr)


//strings are immutable
// let s="Hero"
// console.log("Before ",s);
//s.charAt(1)='N  //wrong
// console.log("After ",s);



// let s="Hero"
// console.log("Before",s);
// s="zero"
// console.log("After", s)


// //display the string by removing the spaces
// let s1="Hel"


// let str="Z";
// console.log(str,"=",str.charCodeAt(0));
// let str1="a";
// console.log(str1,"=",str1.charCodeAt(0));

// let s="Hero";
// for(let i=0;i<=s.length-1;i++){
//     let ch=s.charAt(i);
//     console.log(ch,"=",ch.charCodeAt(0));
// }

//string.fromCharCode(ascii);
// let n=97;
// console.log(n,"=",String.fromCharCode(n))



// for(let i=0;i<=127;i++){
//     console.log(i,"=",String.fromCharCode(i))

// }

//convert lowercase to uppercase
// let low="a";
// console.log("lower=",low,"Upper:",String.fromCharCode(low.charCodeAt(0)-32))


//convert uppercase String into lowerCase string
// let s="ABC"
// let res="";
// for(let i=0;i<=s.length-1;i++){
//     let ch=s.charAt(i)
//     res=res+String.fromCharCode(ch.charAt(0)+32)
// }


//write the code to display the sum of digits in given string
let str="Hero@123";
let sum=0;
for(let i=0;i<=str.length-1;i++){
    let ch=str.charAt(i);
    if(ch>="0"&& ch<="9"){
        sum=sum+(ch.charCodeAt(0)-48);
    }
}
console.log(`Sum of digits in given String=${sum}`);

