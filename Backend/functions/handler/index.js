const AWS = require('aws-sdk')
const s3 = new AWS.S3()
const BUCKET = process.env.UPLOAD_BUCKET

exports.handler = async (event) => {
  try {
    const qs = event.queryStringParameters || {}
    const filename = qs.filename || `upload-${Date.now()}`
    const contentType = qs.contentType || 'application/octet-stream'
    const key = `uploads/${Date.now()}-${filename}`
    const url = s3.getSignedUrl('putObject', { Bucket: BUCKET, Key: key, ContentType: contentType, Expires: 300 })
    return { statusCode: 200, headers: {'Access-Control-Allow-Origin': '*' }, body: JSON.stringify({ url, key }) }
  } catch (e) {
    console.error(e)
    return { statusCode: 500, body: JSON.stringify({ error: 'failed' }) }
  }
}
