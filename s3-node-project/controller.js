const { PutObjectCommand, GetObjectCommand, DeleteObjectCommand } = require('@aws-sdk/client-s3');
const UserModel = require("./database");
const { s3 } = require("./s3service");
const crypto = require("crypto");

const upload = async (req, res) => {
    try {
        const { name } = req.body;
        const image  = req.file;

        if(!name){
            return res.status(400).json({
                success: false,
                message: "Name is required"
            });
        }

        if(!req.file){
            return res.status(400).json({
                success:false,
                message:"Image is require"
            });
        }

        const key = `profile/${crypto.randomUUID()}.jpg`;
        await s3.send(
            new PutObjectCommand({
                Bucket: process.env.AWS_BUCKET,
                Key: key,
                Body: image.buffer,
                ContentType: image.mimetype
            })
        );

        const user = await UserModel.create({
            name,
            profileImage: {
                key
            }
        });

        res.status(201).json({
            success: true,
            message: "File uploaded successfully",
            data: user,

        });

    } catch (error) {

        console.log(error);
        res.status(500).json({
            success: false,
            message: error.message,
        });


    }
};

module.exports = { upload };