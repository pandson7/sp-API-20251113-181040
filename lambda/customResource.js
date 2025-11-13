const { LambdaClient, InvokeCommand } = require('@aws-sdk/client-lambda');

const lambda = new LambdaClient({});

exports.handler = async (event, context) => {
    console.log('Custom Resource Event:', JSON.stringify(event, null, 2));
    
    const responseData = {};
    let responseStatus = 'SUCCESS';
    
    try {
        if (event.RequestType === 'Create') {
            console.log('Invoking sample data initialization...');
            
            const invokeParams = {
                FunctionName: process.env.INIT_FUNCTION_NAME,
                InvocationType: 'RequestResponse'
            };
            
            const result = await lambda.send(new InvokeCommand(invokeParams));
            const payload = JSON.parse(new TextDecoder().decode(result.Payload));
            
            console.log('Init function result:', payload);
            
            if (payload.statusCode !== 200) {
                throw new Error(`Init function failed: ${payload.body}`);
            }
            
            responseData.Message = 'Sample data initialized successfully';
        } else {
            responseData.Message = 'No action required for Update/Delete';
        }
    } catch (error) {
        console.error('Error:', error);
        responseStatus = 'FAILED';
        responseData.Error = error.message;
    }
    
    await sendResponse(event, context, responseStatus, responseData);
};

async function sendResponse(event, context, responseStatus, responseData) {
    const responseBody = JSON.stringify({
        Status: responseStatus,
        Reason: `See CloudWatch Log Stream: ${context.logStreamName}`,
        PhysicalResourceId: context.logStreamName,
        StackId: event.StackId,
        RequestId: event.RequestId,
        LogicalResourceId: event.LogicalResourceId,
        Data: responseData
    });
    
    console.log('Response body:', responseBody);
    
    const parsedUrl = new URL(event.ResponseURL);
    const options = {
        method: 'PUT',
        headers: {
            'Content-Type': '',
            'Content-Length': responseBody.length
        },
        body: responseBody
    };
    
    try {
        const response = await fetch(event.ResponseURL, options);
        console.log('Response sent successfully:', response.status);
    } catch (error) {
        console.error('Error sending response:', error);
    }
}
