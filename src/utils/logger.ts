import path from 'path'
import { createLogger, format, transports } from 'winston'
import DailyRotateFile from 'winston-daily-rotate-file'
const { combine, timestamp, label, printf, prettyPrint } = format

//#region Custom Log
const myTimestamp = format((info) => {
  const date = new Date();
  let hours = date.getHours();
  const minutes = date.getMinutes().toString().padStart(2, "0");
  const seconds = date.getSeconds().toString().padStart(2, "0");
  const ampm = hours >= 12 ? "PM" : "AM";

  hours = hours % 12 || 12; // convert to 12‑hour format

  info.timestamp = `${date.toDateString()} ${hours}:${minutes}:${seconds} ${ampm}`;
  return info;
});
//#endregion Custom Log


//#region Success Logger
const logger = createLogger({
  level: 'info',
  format: combine(
    label({ label: 'Nodeboilerplate!' }),
    timestamp(),
    myTimestamp(),
    prettyPrint(),
  ),
  transports: [
    new transports.Console(),
    new DailyRotateFile({
      filename: path.join(
        process.cwd(),
        'logs',
        'successes',
        'nme-%DATE%-success.log',
      ),
      datePattern: 'YYYY-DD-MM-HH',
      zippedArchive: true,
      maxSize: '20m',
      maxFiles: '14d',
    }),
  ],
});
//#endregion Success Logger


//#region Error Logger
const errorlogger = createLogger({
  level: 'error',
  format: combine(
    label({ label: 'Nodeboilerplate!' }),
    timestamp(),
    myTimestamp(),
    prettyPrint(),
  ),
  transports: [
    new transports.Console(),
    new DailyRotateFile({
      filename: path.join(
        process.cwd(),
        'logs',
        'errors',
        'nme-%DATE%-error.log',
      ),
      datePattern: 'YYYY-DD-MM-HH',
      zippedArchive: true,
      maxSize: '20m',
      maxFiles: '14d',
    }),
  ],
});

//#endregion Error Logger

export { logger, errorlogger }