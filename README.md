# AWS S3 with Node.js
 
Hands-on examples of working with **Amazon S3** from **Node.js**, built while completing AWS cloud and Solutions Architecture training. The repository contains three small projects that move from basic bucket access to a Node.js backend connected to a frontend.
 
## Table of Contents
 
- [Repository Structure](#repository-structure)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [AWS Setup](#aws-setup)
- [Configuration](#configuration)
- [Running the Projects](#running-the-projects)
- [Security Notes](#security-notes)
- [What I Learned](#what-i-learned)
- [Future Improvements](#future-improvements)
 
## Repository Structure
 
```
.
├── s3-bucket-accesing-using-node/   # Basic S3 bucket access from Node.js
├── s3-node-project/                 # Node.js backend integrated with S3
├── frontend-s3-node-project/        # Frontend client for the S3 Node.js backend
└── README.md
```
 
| Folder | Description |
|--------|-------------|
| `s3-bucket-accesing-using-node` | Introductory examples of connecting to an S3 bucket from Node.js with the AWS SDK |
| `s3-node-project` | Node.js backend that works with S3 (for example, uploading and retrieving files) |
| `frontend-s3-node-project` | Frontend that talks to the Node.js backend |
 
> **Note:** adjust the descriptions above to match exactly what each folder does (endpoints, S3 operations used, and so on).
 
## Tech Stack
 
| Area | Tools |
|------|-------|
| Runtime | Node.js |
| Cloud | AWS S3, AWS IAM |
| SDK | AWS SDK for JavaScript |
| Frontend | HTML / JavaScript / React (update to match your folder) |
| Tooling | npm, Git, GitHub |
 
## Prerequisites
 
- Node.js 18 or later and npm
- An AWS account (the free tier is enough)
- AWS CLI (optional, but useful for testing credentials)
- Git
 
## AWS Setup
 
1. **Create a bucket**
   - Open the S3 console, choose *Create bucket*, and pick a globally unique name and a region.
   - Keep *Block all public access* enabled unless you specifically need public files.
2. **Create an IAM user (or role) with least privilege**
   - Grant only the permissions the examples need, scoped to your bucket. Example policy:
 
   ```json
   {
     "Version": "2012-10-17",
     "Statement": [
       {
         "Effect": "Allow",
         "Action": ["s3:PutObject", "s3:GetObject", "s3:ListBucket", "s3:DeleteObject"],
         "Resource": [
           "arn:aws:s3:::YOUR_BUCKET_NAME",
           "arn:aws:s3:::YOUR_BUCKET_NAME/*"
         ]
       }
     ]
   }
   ```
3. **Create access keys** for local development, or configure a profile with `aws configure`.
 
## Configuration
 
Each project reads its settings from environment variables. Create a `.env` file in the project folder (never commit it):
 
```env
AWS_ACCESS_KEY_ID=your_access_key
AWS_SECRET_ACCESS_KEY=your_secret_key
AWS_REGION=your_region
S3_BUCKET_NAME=your_bucket_name
PORT=3000
```
 
Make sure `.env` and `node_modules/` are listed in `.gitignore`.
 
## Running the Projects
 
Clone the repository:
 
```bash
git clone https://github.com/Manish-12498/AWS-S3-bucket.git
cd AWS-S3-bucket
```
 
### 1. Basic S3 access
 
```bash
cd s3-bucket-accesing-using-node
npm install
node index.js
```
 
### 2. Backend
 
```bash
cd s3-node-project
npm install
npm start
```
 
### 3. Frontend
 
```bash
cd frontend-s3-node-project
npm install
npm start
```
 
Start the backend first, then the frontend. Update the file names and scripts above if your projects use different ones.
 
## Security Notes
 
- Never commit AWS access keys. If a key was ever pushed, deactivate it in IAM immediately, because it stays in the Git history.
- Prefer IAM roles or temporary credentials over long-lived access keys when running on AWS (EC2, Lambda and so on).
- Keep buckets private by default and use pre-signed URLs for temporary access to objects.
- Restrict IAM permissions to the specific bucket and actions required.
 
## What I Learned
 
- Creating and securing S3 buckets and understanding bucket policies and IAM permissions
- Using the AWS SDK for JavaScript to upload, list and read objects from Node.js
- Managing configuration and secrets with environment variables
- Connecting a frontend to a backend that talks to AWS services
 
## Future Improvements
 
- Pre-signed URLs for direct browser uploads and downloads
- File type and size validation on upload
- Server-side encryption and bucket versioning
- Deploying the backend on AWS EC2 and serving the frontend from S3 with CloudFront
- Docker support and a CI/CD pipeline
 
## Author
 
**Manish Chaurasiya**
[GitHub](https://github.com/Manish-12498) · [LinkedIn](https://linkedin.com/in/manish-chaurasiya01)
 
