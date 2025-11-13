# AWS Architecture Diagram Summary

## Generated Diagram
- **File**: `product-specs-api-architecture.png`
- **Type**: AWS Serverless API Architecture
- **Generated**: 2025-11-13T18:14:42.076-05:00

## Architecture Components

### API Layer
- **API Gateway**: REST API endpoints with CORS configuration
- **Endpoints**: 
  - GET /api/products (with optional filtering)
  - GET /api/products/{id}

### Compute Layer
- **Lambda Functions**:
  - `getProducts`: Handles product listing with filtering
  - `getProductById`: Handles single product retrieval
  - `initializeSampleData`: Bootstrap sample data on deployment

### Data Layer
- **DynamoDB Table**: ProductSpecifications
  - Partition Key: id (String)
  - Flexible JSON document structure
  - Supports category/brand filtering

### Security & Monitoring
- **IAM Role**: Lambda execution role with least privilege access
- **CloudWatch Logs**: Centralized logging for all Lambda functions

## Data Flow
1. Web client sends HTTPS requests to API Gateway
2. API Gateway routes requests to appropriate Lambda functions
3. Lambda functions interact with DynamoDB for data operations
4. All operations are logged to CloudWatch for monitoring
5. IAM roles ensure secure access control

## Key Features
- Serverless architecture for scalability
- RESTful API design
- Flexible product schema support
- Comprehensive logging and monitoring
- Security through IAM roles
