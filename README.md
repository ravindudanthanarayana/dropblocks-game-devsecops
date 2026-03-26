# Drop Blocks: A Cloud-Native Gaming and DevSecOps Project

**Drop Blocks** is a hands-on project that combines a clean, modern frontend experience with a practical end-to-end DevSecOps workflow. It demonstrates how an application can be built, secured, containerized, and deployed on AWS EKS using modern cloud-native tools and practices.

![Architecture Visualization](assets/)

## Project Overview

This project was created as a practical learning journey in cloud-native development and DevSecOps. The goal is not only to build an interactive React-based game, but also to understand how real-world applications can be delivered in a secure, scalable, and automated way.

**Drop Blocks** brings together frontend development, infrastructure automation, containerization, security scanning, CI/CD, and Kubernetes deployment into one complete workflow.

---

## 🛠️ Technology Stack

### Frontend Application
The game is built with React and designed with a clean, simple, and modern user interface. It serves as the application layer used throughout the DevSecOps pipeline.

### DevSecOps Workflow
This project includes a full DevSecOps process to help demonstrate modern software delivery practices:

- **Jenkins** for CI/CD automation  
- **Trivy** and **OWASP Dependency-Check** for security scanning  
- **SonarQube** for code quality and static analysis  
- **Docker** for containerization  

### Cloud Infrastructure
The deployment side of the project focuses on cloud-native infrastructure and orchestration:

- **Terraform** for Infrastructure as Code  
- **AWS EKS** for Kubernetes orchestration  
- **ArgoCD** for GitOps-based continuous deployment  

---

## 🧭 Project Structure

- `Tetris-V1` : The main application source code  
- `EKS-TF` : Terraform configuration for provisioning AWS EKS infrastructure  
- `Jenkins-Server-TF` : Terraform files for setting up the Jenkins server  
- `Jenkins-Pipeline-Code` : Jenkins pipeline definitions for CI/CD  
- `Manifest-file` : Kubernetes manifests for deploying the application  

---

## 🚀 Getting Started

### 1. Clone the Repository
```bash
git clone https://github.com/ravindudanthanarayana/dropblocks.git