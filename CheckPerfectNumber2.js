////////////////////////////////////////////////////////////////////////////////////////////
//
// File        :  CheckPerfectNumber2.js
// Description :  Checks whether a given number is a perfect number (alternative approach)
// Author      :  Ishwari Pravin Jadhav
// Date        :  15/07/2025
//
////////////////////////////////////////////////////////////////////////////////////////////

function CheckPerfect(No)
{
    let iSum = 0

    for(let i = 1;i <= No/2;i++)
    {
        if(No % i == 0)
        {
            iSum = No
        }
    }
    if(iSum == No)
    {
        return true;
    }
    else
    {
        return false;
    }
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
