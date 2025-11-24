////////////////////////////////////////////////////////////////////////////////
//
// File        :  SumOfFactors.js
// Description :  Calculates the sum of factors of a given number
// Author      :  Ishwari Pravin Jadhav
// Date        :  15/07/2025
//
////////////////////////////////////////////////////////////////////////////////

function SumFactors(No)
{
    let iSum = 0

    for(let i = 1;i <= No/2;i++)
    {
        if(No % i == 0)
        {
            iSum = iSum + i
        }
    }
    return iSum
}

let Value = 12
let iRet = 0;

iRet = SumFactors(Value)

console.log("Summation of Factors is : "+iRet)