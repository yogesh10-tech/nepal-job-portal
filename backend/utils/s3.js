/**
 * S3 utility (placeholder)
 * If AWS keys are present in env, this will upload to S3.
 * Otherwise, the server will save files to ./uploads (local fallback).
 */
const AWS = require('aws-sdk');
const fs = require('fs');
const path = require('path');

const bucket = process.env.AWS_S3_BUCKET;
const region = process.env.AWS_REGION;

let s3 = null;
if (process.env.AWS_ACCESS_KEY_ID && process.env.AWS_SECRET_ACCESS_KEY && bucket) {
  AWS.config.update({ region });
  s3 = new AWS.S3();
}

async function uploadFileLocal(file) {
  // file: { path, originalname }
  const uploadsDir = path.join(__dirname, '..', 'uploads');
  if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir);
  const dest = path.join(uploadsDir, Date.now() + '-' + file.originalname.replace(/\s+/g,'_'));
  fs.renameSync(file.path, dest);
  return { url: '/uploads/' + path.basename(dest), key: path.basename(dest) };
}

async function uploadToS3(file) {
  const fileContent = fs.readFileSync(file.path);
  const key = Date.now() + '-' + file.originalname.replace(/\s+/g,'_');
  const params = { Bucket: bucket, Key: key, Body: fileContent };
  const result = await s3.upload(params).promise();
  fs.unlinkSync(file.path);
  return { url: result.Location, key };
}

module.exports = {
  upload: async function(file) {
    if (s3) return await uploadToS3(file);
    return await uploadFileLocal(file);
  }
};
