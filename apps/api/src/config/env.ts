import path from 'node:path'
import envSchema from 'env-schema'
import type { JSONSchemaType } from 'ajv'

interface EnvConfig {
  PORT: number
  LOG_LEVEL: string
  NODE_ENV: 'development' | 'testing' | 'production' | 'staging'
  DB_FILE: string
  DATABASE_URL: string
}

const schema: JSONSchemaType<EnvConfig> = {
  type: 'object',
  required: ['PORT', 'LOG_LEVEL', 'NODE_ENV', 'DB_FILE'],
  properties: {
    PORT: {
      type: 'number',
      default: 3000
    },
    LOG_LEVEL: {
      type: 'string',
      default: 'info'
    },
    NODE_ENV: {
      type: 'string',
      default: 'development',
      enum: ['development', 'testing', 'production', 'staging']
    },
    DB_FILE: {
      type: 'string',
      default: './blog.db'
    },
    DATABASE_URL: {
      type: 'string',
      default: ''
    }
  }
}

export const config = envSchema<EnvConfig>({
  schema: schema,
  dotenv: {
    path: path.join(import.meta.dirname, '../../.env')
  }
})
