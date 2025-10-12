import express, { Application, NextFunction, Request, Response } from "express";
import { StatusCodes } from "http-status-codes";
import cors from "cors";
import cookieParser from "cookie-parser";
import { morganLoggers } from "./shared/morgan";

const app: Application = express();


//#region Middleware
app.use(cors());
app.use(cookieParser());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(morganLoggers.morganMiddleware);
app.use(morganLoggers.morganErrorMiddleware);
//#endregion Middleware

//#region App Route Version 1
// app.use('/api/v1',router);
//#endregion App Route Version 1

//#region Testing
// app.get('/',async (req:Request,res:Response,next:NextFunction)=>{
//     throw new Error('Testing Error Logger');
// })
//#endregion Testing 

app.get('/', async (req: Request, res: Response, next: NextFunction) => {
    res.send('Hello World!')
})

//#region Global Error Handler
// app.use(globalErrorHandler);
//#endregion Global Error Handler


//#region Handle Not Found
app.use((req: Request, res: Response, next: NextFunction) => {
    res.status(StatusCodes.NOT_FOUND).json({
        success: false,
        message: 'Not Found',
        errorMessage: [
            {
                path: req.originalUrl,
                message: 'Api Not Found'
            }
        ]
    });
    next();
})
//#endregion Handle Not Found

export default app;