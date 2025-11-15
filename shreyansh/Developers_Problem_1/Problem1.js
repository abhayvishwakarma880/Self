// Developer Problem

// 1. Debugging a TypeError: Cannot read property 'X' of undefined:
// -> jb kisi object ke property ke ander koi aur property access krne ki kosis krte hai to ye error aata hai.
// -> isko handle krne ke liye conditional statement ka use krte hai
var obj = {}
// obj.name // No Error
// obj.name.age //  Error
obj?.name?.age // ye hai conditional statement




// Blocking until something happens