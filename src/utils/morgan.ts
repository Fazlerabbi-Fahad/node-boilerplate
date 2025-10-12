import morgan from "morgan";
import { errorlogger, logger } from "./logger";

//#region  Morgan stream for Winston
const stream = {
    write: (message: string) => {
        logger.info(message.trim());
    },
};

const errorStream = {
    write: (message: string) => {
        errorlogger.error(message.trim());
    },
};
//#endregion Morgan stream for Winston


//#region Morgan middleware setup
const morganMiddleware = morgan(
    ":method :url :status :res[content-length] - :response-time ms :req[body]",
    { stream }
);

const morganErrorMiddleware = morgan(
    ":method :url :status :res[content-length] - :response-time ms :req[body]",
    { stream: errorStream, skip: (req, res) => res.statusCode < 400 }
);
//#endregion Morgan middleware setup


export const morganLoggers = { morganMiddleware, morganErrorMiddleware };