import { Pool } from 'pg'

// PostgreSQL connection pool
const pool = new Pool({
  connectionString: process.env.DATABASE_URL || 'postgresql://postgres:postgres@localhost:5432/moroccan_erp',
})

export const db = {
  query: async (text: string, params?: any[]) => {
    const start = Date.now()
    const result = await pool.query(text, params)
    const duration = Date.now() - start
    console.log('Query executed in', duration, 'ms')
    return result
  },
  
  getClient: async () => {
    const client = await pool.connect()
    return client
  },
  
  close: async () => {
    await pool.end()
  }
}

// Transaction helper
export const transaction = async <T>(callback: (client: any) => Promise<T>): Promise<T> => {
  const client = await pool.connect()
  try {
    await client.query('BEGIN')
    const result = await callback(client)
    await client.query('COMMIT')
    return result
  } catch (error) {
    await client.query('ROLLBACK')
    throw error
  } finally {
    client.release()
  }
}
