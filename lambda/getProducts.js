const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
const { DynamoDBDocumentClient, ScanCommand } = require('@aws-sdk/lib-dynamodb');

const client = new DynamoDBClient({});
const docClient = DynamoDBDocumentClient.from(client);

exports.handler = async (event) => {
    try {
        const { category, brand, limit = '50' } = event.queryStringParameters || {};
        
        const scanParams = {
            TableName: process.env.TABLE_NAME,
            Limit: parseInt(limit)
        };

        // Add filter expressions if category or brand is provided
        if (category || brand) {
            const filterExpressions = [];
            const expressionAttributeValues = {};
            
            if (category) {
                filterExpressions.push('category = :category');
                expressionAttributeValues[':category'] = category;
            }
            
            if (brand) {
                filterExpressions.push('brand = :brand');
                expressionAttributeValues[':brand'] = brand;
            }
            
            scanParams.FilterExpression = filterExpressions.join(' AND ');
            scanParams.ExpressionAttributeValues = expressionAttributeValues;
        }

        const result = await docClient.send(new ScanCommand(scanParams));

        return {
            statusCode: 200,
            headers: {
                'Content-Type': 'application/json',
                'Access-Control-Allow-Origin': '*',
                'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
                'Access-Control-Allow-Headers': 'Content-Type, X-Amz-Date, Authorization, X-Api-Key'
            },
            body: JSON.stringify({
                products: result.Items,
                count: result.Items.length
            })
        };
    } catch (error) {
        console.error('Error:', error);
        return {
            statusCode: 500,
            headers: {
                'Content-Type': 'application/json',
                'Access-Control-Allow-Origin': '*'
            },
            body: JSON.stringify({
                error: 'Internal server error',
                message: error.message
            })
        };
    }
};
