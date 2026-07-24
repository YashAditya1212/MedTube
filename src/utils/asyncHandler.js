const asyncHandler= (requestHandler)=>{
    (req,res,next) =>{
        Promise.resolve(requestHandler(req,req,next)).
        catch((err) => next(err))
    }
}




export {asyncHandler}



// Try catch version
// const asyncHandler= (func)=> async (req,res,next) => {
//     try {
//       await function(req,res,next);  
//     } 
//     catch (error) {
//         res.status(error.code || 500).json({
//             success:false,
//             message:error.message
//         })
//     }
// }