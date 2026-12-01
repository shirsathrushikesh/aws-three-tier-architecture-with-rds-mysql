# AWS Three-Tier Web Application with RDS MySQL Multi-AZ

## Project Overview

This hands-on AWS Cloud project demonstrates a three-tier web application using AWS networking, compute, load balancing, Auto Scaling, storage, and a managed database.

The application is divided into three layers:

1. **Web Tier** — React frontend served using Nginx.
2. **Application Tier** — Node.js backend managed using PM2.
3. **Database Tier** — Amazon RDS for MySQL with Multi-AZ deployment.

## Architecture

Internet → Internet-facing Application Load Balancer → Web Tier → Internal Application Load Balancer → Application Tier → Amazon RDS for MySQL



## AWS Services Used

- Amazon VPC, public and private subnets
- Internet Gateway and NAT Gateways
- Route Tables and Security Groups
- AWS IAM
- Amazon EC2, AMIs, and Launch Templates
- Application Load Balancers and Target Groups
- EC2 Auto Scaling Groups for Web and App Tiers
- Amazon S3
- Amazon RDS for MySQL
- AWS Systems Manager Session Manager

---

# Project Implementation — Step by Step

## Step 1: Create the VPC and Subnets

**Region:** Asia Pacific (Mumbai) — `ap-south-1`
**VPC Name:** `awsthreetierworkshop`
**VPC CIDR:** `10.0.0.0/16`

I created a custom VPC and divided it into public, private application, and private database subnets across two Availability Zones.

| Subnet                | CIDR          | Availability Zone |
| --------------------- | ------------- | ----------------- |
| Public-Subnet-AZ-1    | `10.0.0.0/24` | `ap-south-1a`     |
| Public-Subnet-AZ2     | `10.0.1.0/24` | `ap-south-1b`     |
| Private-Subnet-AZ1    | `10.0.2.0/24` | `ap-south-1a`     |
| Private-Subnet-AZ2    | `10.0.3.0/24` | `ap-south-1b`     |
| Private-DB-Subnet-AZ1 | `10.0.4.0/24` | `ap-south-1a`     |
| Private-DB-Subnet-AZ2 | `10.0.5.0/24` | `ap-south-1b`     |





## Step 2: Configure Internet Connectivity and Routing

I attached an Internet Gateway to the VPC, configured NAT Gateways, and set up route tables and subnet associations to support the required network connectivity.



















## Step 3: Configure Security Groups and IAM

I configured security groups to control traffic between the external load balancer, Web Tier, internal load balancer, App Tier, and database.

I also created an EC2 IAM role with the permissions required for instance management and S3 access.



## Step 4: Set Up the RDS MySQL Database

I deployed Amazon RDS for MySQL using a Multi-AZ DB instance deployment. The database was placed in private database subnets.

- **Database name:** `webappdb`
- **Table:** `transactions`

The application uses this database to store and retrieve transaction data.





## Step 5: Deploy the Application Tier

I configured the App Tier EC2 instance with the Node.js backend and PM2 process manager. The App Tier receives requests through the internal Application Load Balancer and communicates with the RDS MySQL database.

### App Tier Instance and Load Balancer







### App Tier AMI, Launch Template, and Auto Scaling

I created an AMI and Launch Template for the App Tier, then configured its Auto Scaling Group.







## Step 6: Deploy the Web Tier

I configured the Web Tier with the React frontend and Nginx. The internet-facing Application Load Balancer handles incoming user traffic and forwards it to the Web Tier.

### Web Tier Instance and External Load Balancer







### Web Tier AMI, Launch Template, and Auto Scaling

I created an AMI and Launch Template for the Web Tier and configured its Auto Scaling Group.







## Step 7: Use Amazon S3 for Application Files

I used Amazon S3 to store application files and support frontend deployment.



## Step 8: Test and Verify the Application

I tested the deployed application and database interaction, and worked through application, connectivity, and deployment issues during implementation.

## Step 9: Troubleshooting and Cleanup

During the project, I worked through issues involving:

- AWS CLI installation and authentication
- React build and ESLint errors
- MySQL authentication compatibility
- Nginx configuration
- Frontend JavaScript asset loading
- S3 deployment and EC2 file updates
- Application troubleshooting through AWS Systems Manager Session Manager

I also completed AWS resource cleanup after finishing the project.

## Key Learning Outcomes

This project provided hands-on experience with:

- AWS networking and VPC architecture
- EC2 provisioning and Linux administration
- Application Load Balancers, Target Groups, and Auto Scaling
- S3-based application deployment
- Amazon RDS and MySQL connectivity
- React frontend and Node.js backend deployment
- Nginx configuration and PM2 process management
- Cloud infrastructure troubleshooting

## Author

# **Rushikesh Shirsath**

This repository documents my hands-on AWS three-tier architecture implementation and learning.
