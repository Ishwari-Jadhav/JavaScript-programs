////////////////////////////////////////////////////////////////////////////////
//
// File        :  CheckPerfectNumber1.js
// Description :  Checks whether a given number is a perfect number
// Author      :  Ishwari Pravin Jadhav
// Date        :  15/07/2025
//
////////////////////////////////////////////////////////////////////////////////

function CheckPerfect(No)
{
    let iSum = 0

    for(let i = 1;i <= No/2;i++)
    {
        if(No % i == 0)
        {
            iSum = iSum + i
        }
    }
    return (iSum == No)
}

let Value = 28
let bRet = false;

bRet = CheckPerfect(Value)

if(bRet == true)
{
    console.log(Value+" It is perfect number")
}
else
{
    console.log(Value+"It is not perfect number")
}

