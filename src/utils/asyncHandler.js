/* aa ake apde asyncHandler namnu function banavyu che, je apde request ne handle karva mate use karisu, ane aa function promise ne resolve karse ane error ne catch karse ane next() ma pass karse:
 ane haju ake method che je niche comment ma lakhiye  ane aa function ne export karishu and db connection ma use karishu tya har vakhte code lakhvo na pade atle aa lakhyu aa ake Function che*/
const asyncHandler = (requestHandler) => {
    (req, res, next) => {
        Promise.resolve(requestHandler(req, res, next)).
            catch(error => next(error));
    }
}


export default asyncHandler;


// have je aa error status malyu te badh mate same rakhva mate haju ake APIerror.js banaviye ane tema ake error class banaviye ane aa class  ne extend karisu ane tema ake constructor banaviye.








// Biji rite lakhye try and catch ma lakhiye ane error ne next() ma pass karisu ane aa function ne export karishu and db connection ma use karishu tya har vakhte code lakhvo na pade atle aa lakhyu aa ake Function che


// basic shu hoy?
// const asyncHandler = () =>{}
// ama apde haju ake function pass kariye :

// const asyncHandler = (func) => ()=> {}
// const asyncHandler = (func) => async ()=> {}  aa rite lakhye to apde async raper function ne pass kariye ane aa function ne resolve karse ane error ne catch karse ane next() ma pass karse:

// const asyncHandler = (requestHandler) => async (req, res, next) => {
//     try {
//         await requestHandler(req, res, next);
//     }
//     catch (error) {
//         res.status(500).json(
//             {
//                 success: false,
//                 message: error.message
//             });
//     }
// }