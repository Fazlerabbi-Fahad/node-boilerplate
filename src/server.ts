import { Server } from "http";
import Config from "./config/config";
import app from "./app";
import mongoose from "mongoose";
import { errorlogger, logger } from "./shared/logger";


//#region Handle uncaught exceptions
process.on('uncaughtException', error => {
  errorlogger.error(error);
  process.exit(1);
});
//#endregion Handle uncaught exceptions


//#region Server & Database Bootstrap

let server: Server;

async function bootstrap() {
  try {
    await mongoose.connect(Config.db_url as string);
    logger.info('Database is connected succesfully');

    server = app.listen(Config.port, () => {
      logger.info(`Example app listening on port ${Config.port}`)
    })
  } catch {
    errorlogger.error('Failer to connect database', Config.port)
  };


  //#region Unhandled Rejection Handler
  process.on('unhandleRejection', error => {
    if (server) {
      server.close(() => {
        logger.info(error);
        process.exit(1)
      })
    } else {
      process.exit(1);
    }
  });
  //#endregion Unhandled Rejection Handler
}

bootstrap();

//#endregion Server & Database Bootstrap

//#region  Graceful Shutdown

process.on('SIGTERM', () => {
  logger.info('SIGTERM is received');
  if (server) {
    server.close();
  }
});

//#endregion Graceful Shutdown