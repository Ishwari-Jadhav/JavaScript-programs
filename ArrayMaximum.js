////////////////////////////////////////////////////////////////////////////////
//
// File        :  ArrayMaximum.js
// Description :  Finds the maximum element in an array
// Author      :  Ishwari Pravin Jadhav
// Date        :  15/07/2025
//
////////////////////////////////////////////////////////////////////////////////

function Maximum(Brr)
{
    let iMax = Brr[0]
    for(let i = 0;i < Brr.length;i++)
    {
        if(iMax < Brr[i])
        {
            iMax = Brr[i]
        }
    }
    return iMax
}

Arr = [14,67,2,90,45,34]
let iRet = 0;

iRet = Maximum(Arr)

console.log("Maximum element is : "+iRet)