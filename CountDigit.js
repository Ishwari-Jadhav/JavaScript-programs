////////////////////////////////////////////////////////////////////////////////
//
// File        :  CountDigit.js
// Description :  Counts the number of digits in a given number
// Author      :  Ishwari Pravin Jadhav
// Date        :  15/07/2025
//
////////////////////////////////////////////////////////////////////////////////

function CountDigit(No)
{
    let iDigit = 0;
    let iCount = 0;

    while(No != 0)
    {
        No = Math.floor(No / 10)
        console.log(No)
        iCount++
    }
    return iCount
}

let Value = 123
let iRet = 0;

iRet = CountDigit(Value)

console.log("Count of Digits is : "+iRet)
