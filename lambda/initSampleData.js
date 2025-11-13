const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
const { DynamoDBDocumentClient, BatchWriteCommand } = require('@aws-sdk/lib-dynamodb');

const client = new DynamoDBClient({});
const docClient = DynamoDBDocumentClient.from(client);

const sampleProducts = [
    {
        id: 'PROD-001',
        name: 'Wireless Bluetooth Headphones',
        category: 'Electronics',
        brand: 'TechSound',
        specifications: {
            color: 'Black',
            batteryLife: '30 hours',
            connectivity: 'Bluetooth 5.0',
            weight: '250g',
            noiseCancellation: true
        },
        price: 129.99,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    },
    {
        id: 'PROD-002',
        name: 'Gaming Mechanical Keyboard',
        category: 'Electronics',
        brand: 'GameTech',
        specifications: {
            switchType: 'Cherry MX Blue',
            backlight: 'RGB',
            connectivity: 'USB-C',
            layout: 'Full Size',
            programmableKeys: true
        },
        price: 89.99,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    },
    {
        id: 'PROD-003',
        name: 'Cotton T-Shirt',
        category: 'Clothing',
        brand: 'ComfortWear',
        specifications: {
            material: '100% Cotton',
            fit: 'Regular',
            sizes: ['S', 'M', 'L', 'XL'],
            colors: ['White', 'Black', 'Navy'],
            careInstructions: 'Machine wash cold'
        },
        price: 24.99,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    },
    {
        id: 'PROD-004',
        name: 'JavaScript Programming Guide',
        category: 'Books',
        brand: 'TechBooks',
        specifications: {
            author: 'John Developer',
            pages: 450,
            format: 'Paperback',
            isbn: '978-1234567890',
            language: 'English',
            edition: '3rd Edition'
        },
        price: 39.99,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    },
    {
        id: 'PROD-005',
        name: 'Smartphone Case',
        category: 'Electronics',
        brand: 'ProtectTech',
        specifications: {
            material: 'Silicone',
            compatibility: 'iPhone 15',
            dropProtection: '6 feet',
            colors: ['Clear', 'Black', 'Blue'],
            wireless_charging: true
        },
        price: 19.99,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    },
    {
        id: 'PROD-006',
        name: 'Running Shoes',
        category: 'Footwear',
        brand: 'SportFlex',
        specifications: {
            material: 'Mesh and Synthetic',
            sole: 'Rubber',
            sizes: ['7', '8', '9', '10', '11', '12'],
            colors: ['Black/White', 'Blue/Gray'],
            cushioning: 'Air Cushion'
        },
        price: 79.99,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    }
];

exports.handler = async (event) => {
    try {
        console.log('Initializing sample data...');
        
        // Batch write items to DynamoDB
        const batchSize = 25; // DynamoDB batch write limit
        
        for (let i = 0; i < sampleProducts.length; i += batchSize) {
            const batch = sampleProducts.slice(i, i + batchSize);
            
            const putRequests = batch.map(product => ({
                PutRequest: {
                    Item: product
                }
            }));
            
            const params = {
                RequestItems: {
                    [process.env.TABLE_NAME]: putRequests
                }
            };
            
            await docClient.send(new BatchWriteCommand(params));
            console.log(`Inserted batch ${Math.floor(i/batchSize) + 1}`);
        }
        
        console.log(`Successfully inserted ${sampleProducts.length} sample products`);
        
        return {
            statusCode: 200,
            body: JSON.stringify({
                message: `Successfully inserted ${sampleProducts.length} sample products`,
                products: sampleProducts.length
            })
        };
    } catch (error) {
        console.error('Error inserting sample data:', error);
        return {
            statusCode: 500,
            body: JSON.stringify({
                error: 'Failed to insert sample data',
                message: error.message
            })
        };
    }
};
