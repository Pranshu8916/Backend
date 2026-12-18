
// have je aa error status malyu te badh mate same rakhva mate haju ake APIerror.js banaviye ane tema ake error class banaviye ane aa class  ne extend karisu ane tema ake constructor banaviye.



class APIError extends Error {
    constructor(
        statusCode,
        message = "Internal Server Error",
        errors = [],
        stack = ""
    )
    // have tene apde overwrite karvu pade te niche kariye:
    {
        super(message);
        this.statusCode = statusCode;
        this.data=NULL;
        this.message = message;
        this.success = false;
        this.errors = errors;
        


        if(stack){
            this.stack = stack;
        }
        else
        {
            Error.captureStackTrace(this, this.constructor);
        }
    }
}
export default APIError;