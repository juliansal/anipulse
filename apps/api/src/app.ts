import Fastify from 'fastify'
import { config } from './config/env'
import logger from './config/logger'

const fastify = Fastify({ loggerInstance: logger })

fastify.addHook('onRequest', async (req, res) => {
  req.log.info(`Incoming request: ${req.method} ${req.url}`)
})

fastify.addHook('onResponse', async (req, res) => {
  req.log.info(
    `Request completed: ${req.method} ${req.url} - Status ${res.statusCode}`
  )
})

fastify.get('/', async (req, res) => {
  req.log.info('Hello World!!')
})

fastify
  .listen({ port: config.PORT })
  .then((addr) => {
    fastify.log.info(`App is running in ${config.NODE_ENV} mode at ${addr}`)
  })
  .catch((err) => {
    fastify.log.error(err)
    process.exit(1)
  })
