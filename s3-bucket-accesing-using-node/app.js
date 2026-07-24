require('dotenv').config();

const {S3Client,GetObjectCommand} = require('@aws-sdk/client-s3');
const { getSignedUrl } = require('@aws-sdk/s3-request-presigner');

const s3Client = new S3Client({
    region:process.env.AWS_REGION,
    credentials:{
        accessKeyId:process.env.AWS_ACCESS_KEY_ID,
        secretAccessKey:process.env.AWS_SECRET_ACCESS_KEY,
    }
});

const getURL = async (key)=>{
    const command = new GetObjectCommand({
        Bucket:process.env.AWS_BUCKET,
        Key:key,
    });

    const url = await getSignedUrl(s3Client,command);
    return url;

}

const get =async ()=>{
    console.log("Url : ", await getURL('Screenshot 2026-07-12 122521.png'));
}
get();