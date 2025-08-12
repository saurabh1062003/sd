const AWS = require('aws-sdk')
const ddb = new AWS.DynamoDB.DocumentClient()
const TABLE = process.env.ITEMS_TABLE || process.env.ORDERS_TABLE

exports.handler = async (event) => {
  const cors = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': '*' }
  try {
    if (event.httpMethod === 'OPTIONS') return { statusCode: 200, headers: cors }
    const body = JSON.parse(event.body || '{}')
    const id = `order-${Date.now()}`
    const item = {
      id,
      items: body.items || [],
      total: body.total || 0,
      createdAt: body.createdAt || new Date().toISOString()
    }
    await ddb.put({ TableName: TABLE, Item: item }).promise()
    return { statusCode: 201, headers: cors, body: JSON.stringify(item) }
  } catch (err) {
    console.error(err)
    return { statusCode: 500, headers: cors, body: JSON.stringify({ error: 'server error' }) }
  }
}
