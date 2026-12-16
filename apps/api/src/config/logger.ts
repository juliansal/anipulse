import { pino } from 'pino'
import { config } from './env'

const logger = pino({
  level: config.LOG_LEVEL,
  formatters: {
    bindings: (bindings) => {
      return { pid: bindings.pid, host: bindings.hostname }
    },

    level: (label) => {
      return { level: label }
    }
  },
  timestamp: pino.stdTimeFunctions.isoTime
})

export default logger
