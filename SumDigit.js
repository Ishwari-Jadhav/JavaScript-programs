////////////////////////////////////////////////////////////////////////////////
//
// File        :  SumDigit.js
// Description :  Calculates the sum of digits of a given number
// Author      :  Ishwari Pravin Jadhav
// Date        :  15/07/2025
//
////////////////////////////////////////////////////////////////////////////////

function SumDigit(No)
{
    let iDigit = 0;
    let iSum = 0

    while(No != 0)
    {
        iDigit = No % 10
        iSum = iSum + iDigit
        No = Math.floor(No / 10)
    }
    return iSum
}

let Value = 123
let iRet = 0;

iRet = SumDigit(Value)

console.log("Sum of Digits is : "+iRet)
