# AWS Three-Tier Web Application with RDS MySQL Multi-AZ

## Project Overview

This hands-on AWS Cloud project demonstrates a three-tier web application using AWS networking, compute, load balancing, storage, and a managed database.

The application is divided into three layers:

1. **Web Tier** — React frontend served using Nginx.
2. **Application Tier** — Node.js backend managed using PM2.
3. **Database Tier** — Amazon RDS for MySQL with Multi-AZ deployment.

## Architecture

![AWS Three-Tier Architecture](<1 Architecture Diagram Homepage.png>)

**Request flow:** Internet → External Application Load Balancer → Web Tier → Internal Application Load Balancer → App Tier → RDS MySQL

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

## Project Implementation — Step by Step

### Step 1: Create the VPC and Subnets

**Region:** Asia Pacific (Mumbai) — `ap-south-1`  
**VPC Name:** `awsthreetierworkshop`  
**VPC CIDR:** `10.0.0.0/16`

| Subnet | CIDR | Availability Zone |
|---|---|---|
| Public-Subnet-AZ-1 | `10.0.0.0/24` | `ap-south-1a` |
| Public-Subnet-AZ2 | `10.0.1.0/24` | `ap-south-1b` |
| Private-Subnet-AZ1 | `10.0.2.0/24` | `ap-south-1a` |
| Private-Subnet-AZ2 | `10.0.3.0/24` | `ap-south-1b` |
| Private-DB-Subnet-AZ1 | `10.0.4.0/24` | `ap-south-1a` |
| Private-DB-Subnet-AZ2 | `10.0.5.0/24` | `ap-south-1b` |

![VPC Configuration](<VPC.png>)

![Subnet Configuration](<Subnets.png>)

### Step 2: Configure Internet Connectivity and Routing

I attached an Internet Gateway to the VPC, configured NAT Gateways, and set up route tables and subnet associations to provide the required network connectivity.

**Internet Gateway**

![Internet Gateway](<INTERNET GATEWAY.png>)

**NAT Gateways**

![NAT Gateway 1](<NAT GATEWAY 1.png>)

![NAT Gateway 2](<NAT GATEWAY 2.png>)

**Public Route Table**

![Public Route Table Routes](<PUBLIC RT ROUTES.png>)

![Public Route Table Subnet Associations](<PUBLIC RT SUBNET ASSOCIATIONS.png>)

**Private Route Table — AZ1**

![Private Route Table AZ1 Routes](<PRIVATE RT AZ1 ROUTES.png>)

![Private Route Table AZ1 Subnet Associations](<PRIVATE RT AZ1 SUBNET ASSOCIATIONS.png>)

**Private Route Table — AZ2**

![Private Route Table AZ2 Routes](<PRIVATE RT AZ2 ROUTES.png>)

![Private Route Table AZ2 Subnet Associations](<PRIVATE RT AZ2 SUBNET ASSOCIATIONS.png>)

### Step 3: Configure Security Groups and IAM

I configured security groups to control traffic between the external load balancer, Web Tier, internal load balancer, App Tier, and database.

**Web Tier Security Group**

![Web Tier Security Group](<2. SECURITY GROUPS WebTierSG.png>)

**Internal Load Balancer Security Group**

![Internal Load Balancer Security Group](<3. SECURITY GROUPS internal-lb-sg.png>)

**App Tier Security Group**

![App Tier Security Group](<4. SECURITY GROUPS PrivateInstanceSG.png>)

**Database Security Group**

![Database Security Group](<5. SECURITY GROUPS DBSG.png>)

I also created an EC2 IAM role with the permissions required for instance management and S3 access.

![EC2 IAM Role and Attached Policies](<EC2 ROLE WITH ATTACHED POLICIES three-tier-ec2-role.png>)

### Step 4: Set Up the RDS MySQL Database

I created an Amazon RDS MySQL database with Multi-AZ deployment. The application uses the `webappdb` database to store and retrieve transaction data.

**RDS Configuration**

![RDS Configuration](<RDS CONFIGURATION three-tier-mysql-db.png>)

**RDS Connectivity and Security**

![RDS Connectivity and Security](<RDS CONNECTIVITY AND SECURITY three-tier-mysql-db.png>)

### Step 5: Deploy the Application Tier

I configured the App Tier EC2 instance with the Node.js backend and PM2 process manager. The App Tier receives requests through the internal Application Load Balancer and communicates with the RDS MySQL database.

**App Tier Instance**

![App Tier EC2 Instance](<1. EC2 AppLayer.png>)

**Internal Application Load Balancer**

![Internal Application Load Balancer](<1. Load Balancer app-tier-internal-lb.png>)

**App Tier Target Group**

![App Tier Target Group](<1. AppTierTargetGroup.png>)

**App Tier AMI**

![App Tier AMI](<1. AMI AppTierImage.png>)

**App Tier Launch Template**

![App Tier Launch Template](<1. AppTierLaunchTemplate.png>)

**App Tier Auto Scaling Group**

![App Tier Auto Scaling Group](<1. AppTierASG.png>)

### Step 6: Deploy the Web Tier

I configured the Web Tier with the React frontend and Nginx. The internet-facing Application Load Balancer handles incoming user traffic and forwards it to the Web Tier.

**Web Tier Instance**

![Web Tier EC2 Instance](<2. EC2 WebLayer.png>)

**External Application Load Balancer**

![External Application Load Balancer](<2. Load Balancer web-tier-external-lb.png>)

**Web Tier Target Group**

![Web Tier Target Group](<2. WebTierTargetGroup.png>)

**Web Tier AMI**

![Web Tier AMI](<2. AMI WebTierImage.png>)

**Web Tier Launch Template**

![Web Tier Launch Template](<2. WebTierLaunchTemplate.png>)

**Web Tier Auto Scaling Group**

![Web Tier Auto Scaling Group](<2. WebTierASG.png>)

### Step 7: Use Amazon S3

I used Amazon S3 to store application files and support frontend deployment.

![S3 Bucket](<S3 BUCKETS rushi-aws-three-tier-web-app.png>)

### Step 8: Test and Verify the Application

I tested the deployed application and database interaction, and worked through application, connectivity, and deployment issues during implementation.

![Database Demo Working Homepage](<2 DB DEMO Working Homepage.png>)

### Step 9: Troubleshooting and Cleanup

During the project, I worked through issues involving:

- AWS CLI installation and authentication
- React build and ESLint errors
- MySQL authentication compatibility
- Nginx configuration
- Frontend JavaScript asset loading
- S3 deployment and EC2 file updates

After completing the project, I cleaned up the AWS resources to avoid unnecessary ongoing charges.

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
