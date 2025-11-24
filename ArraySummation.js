////////////////////////////////////////////////////////////////////////////////
//
// File        :  ArraySummation.js
// Description :  Calculates the summation of all elements in an array
// Author      :  Ishwari Pravin Jadhav
// Date        :  15/07/2025
//
////////////////////////////////////////////////////////////////////////////////

function Summation(Brr)
{
    let Sum = 0
    for(let i = 0;i < Brr.length;i++)
    {
        Sum = Sum + Brr[i]
    }
    return Sum
}

Arr = [11,21,51,101,111,121]
let iRet = 0;

iRet = Summation(Arr)

console.log("Summation is : "+iRet)