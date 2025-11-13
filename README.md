# Product Specifications API

A complete AWS serverless solution for accessing product specifications through REST API endpoints with flexible JSON-based product data storage and retrieval capabilities.

## Architecture Overview

This project implements a serverless architecture using:
- **AWS Lambda** - API endpoint handlers
- **Amazon DynamoDB** - Product specifications storage
- **AWS CDK** - Infrastructure as Code
- **API Gateway** - REST API management

## Project Structure

```
├── cdk/                    # AWS CDK infrastructure code
├── lambda/                 # Lambda function source code
├── generated-diagrams/     # Architecture diagrams
├── specs/                  # API specifications
├── pricing/               # Cost analysis
├── qr-code/               # QR codes for easy access
└── PROJECT_SUMMARY.md     # Detailed project summary
```

## Features

- RESTful API for product specifications
- Flexible JSON-based data storage
- Comprehensive filtering capabilities
- Serverless architecture for scalability
- Infrastructure as Code with AWS CDK

## Quick Start

1. **Deploy Infrastructure**
   ```bash
   cd cdk
   npm install
   cdk deploy
   ```

2. **API Endpoints**
   - GET `/products` - List all products
   - GET `/products/{id}` - Get specific product
   - POST `/products` - Create new product
   - PUT `/products/{id}` - Update product
   - DELETE `/products/{id}` - Delete product

## Documentation

- [Project Summary](PROJECT_SUMMARY.md) - Complete project details
- [User Requirements](user_requirements.txt) - Original requirements
- [API Specifications](specs/) - Detailed API documentation
- [Architecture Diagrams](generated-diagrams/) - Visual architecture overview

## Cost Analysis

See the [pricing](pricing/) directory for detailed cost analysis and optimization recommendations.

## Development

The project includes comprehensive CDK infrastructure code, Lambda functions, and all necessary configuration files for deployment.

## License

This project is provided as-is for demonstration purposes.
