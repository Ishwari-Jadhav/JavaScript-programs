////////////////////////////////////////////////////////////////////////////////
//
// File        : CountSmallChar.js
// Description : Counts the number of lowercase characters in a given string.
// Author      : Ishwari Pravin Jadhav
// Date        : 15/07/2025
//
////////////////////////////////////////////////////////////////////////////////

function CountSmall(Arr)
{
    let iCount = 0
    let i = 0;
    for(i = 0;i <= Arr.length;i++)
    {
        if(Arr[i] >= 'a' && Arr[i] <= 'z')
        {
            iCount++
        }
    }
    return iCount
}

let Ret = 0

Ret = CountSmall('InDiA')

console.log("Number of small characters are : "+Ret)