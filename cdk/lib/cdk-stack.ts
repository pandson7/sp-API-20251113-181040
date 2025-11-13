import * as cdk from 'aws-cdk-lib';
import * as dynamodb from 'aws-cdk-lib/aws-dynamodb';
import * as lambda from 'aws-cdk-lib/aws-lambda';
import * as apigateway from 'aws-cdk-lib/aws-apigateway';
import * as iam from 'aws-cdk-lib/aws-iam';
import { Construct } from 'constructs';
import * as path from 'path';

export class ProductApiStack20251113181040 extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // DynamoDB Table
    const productsTable = new dynamodb.Table(this, 'ProductsTable20251113181040', {
      tableName: 'ProductSpecifications20251113181040',
      partitionKey: { name: 'id', type: dynamodb.AttributeType.STRING },
      billingMode: dynamodb.BillingMode.PROVISIONED,
      readCapacity: 5,
      writeCapacity: 5,
      encryption: dynamodb.TableEncryption.AWS_MANAGED,
      removalPolicy: cdk.RemovalPolicy.DESTROY
    });

    // Enable auto scaling
    productsTable.autoScaleReadCapacity({
      minCapacity: 1,
      maxCapacity: 10
    });
    productsTable.autoScaleWriteCapacity({
      minCapacity: 1,
      maxCapacity: 10
    });

    // Lambda Functions
    const getProductsFunction = new lambda.Function(this, 'GetProductsFunction20251113181040', {
      runtime: lambda.Runtime.NODEJS_22_X,
      handler: 'getProducts.handler',
      code: lambda.Code.fromAsset(path.join(__dirname, '../../lambda')),
      environment: {
        TABLE_NAME: productsTable.tableName
      }
    });

    const getProductByIdFunction = new lambda.Function(this, 'GetProductByIdFunction20251113181040', {
      runtime: lambda.Runtime.NODEJS_22_X,
      handler: 'getProductById.handler',
      code: lambda.Code.fromAsset(path.join(__dirname, '../../lambda')),
      environment: {
        TABLE_NAME: productsTable.tableName
      }
    });

    const initSampleDataFunction = new lambda.Function(this, 'InitSampleDataFunction20251113181040', {
      runtime: lambda.Runtime.NODEJS_22_X,
      handler: 'initSampleData.handler',
      code: lambda.Code.fromAsset(path.join(__dirname, '../../lambda')),
      environment: {
        TABLE_NAME: productsTable.tableName
      },
      timeout: cdk.Duration.minutes(5)
    });

    // Grant DynamoDB permissions
    productsTable.grantReadData(getProductsFunction);
    productsTable.grantReadData(getProductByIdFunction);
    productsTable.grantWriteData(initSampleDataFunction);

    // API Gateway
    const api = new apigateway.RestApi(this, 'ProductApi20251113181040', {
      restApiName: 'Product Specifications API',
      description: 'API for accessing product specifications',
      defaultCorsPreflightOptions: {
        allowOrigins: apigateway.Cors.ALL_ORIGINS,
        allowMethods: apigateway.Cors.ALL_METHODS,
        allowHeaders: ['Content-Type', 'X-Amz-Date', 'Authorization', 'X-Api-Key']
      }
    });

    const apiResource = api.root.addResource('api');
    const productsResource = apiResource.addResource('products');

    // GET /api/products
    productsResource.addMethod('GET', new apigateway.LambdaIntegration(getProductsFunction));

    // GET /api/products/{id}
    const productByIdResource = productsResource.addResource('{id}');
    productByIdResource.addMethod('GET', new apigateway.LambdaIntegration(getProductByIdFunction));

    // Custom resource to initialize sample data
    const initDataProvider = new lambda.Function(this, 'InitDataProvider20251113181040', {
      runtime: lambda.Runtime.NODEJS_22_X,
      handler: 'customResource.handler',
      code: lambda.Code.fromAsset(path.join(__dirname, '../../lambda')),
      environment: {
        INIT_FUNCTION_NAME: initSampleDataFunction.functionName
      }
    });

    initDataProvider.addToRolePolicy(new iam.PolicyStatement({
      actions: ['lambda:InvokeFunction'],
      resources: [initSampleDataFunction.functionArn]
    }));

    new cdk.CustomResource(this, 'InitSampleDataResource20251113181040', {
      serviceToken: initDataProvider.functionArn
    });

    // Outputs
    new cdk.CfnOutput(this, 'ApiUrl', {
      value: api.url,
      description: 'API Gateway URL'
    });

    new cdk.CfnOutput(this, 'TableName', {
      value: productsTable.tableName,
      description: 'DynamoDB Table Name'
    });
  }
}
