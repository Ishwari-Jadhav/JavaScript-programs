////////////////////////////////////////////////////////////////////////////////
//
// File        :  FunctionReturningFunction.js
// Description :  Demonstrates a function returning another function and using it
// Author      :  Ishwari Pravin Jadhav
// Date        :  15/07/2025
//
////////////////////////////////////////////////////////////////////////////////

function Addition(No1,No2)
{
    return No1 + No2
}

function Demo()
{
    return Addition
}

let Ret = Demo()

let Ans = 0

Ans = Ret(10,11)

console.log(Ans)