import { APIGatewayProxyEvent, APIGatewayProxyResult } from 'aws-lambda';
// TODO: import AWS SDK v3 -> DynamoDB

interface Article {
    id: string;
    title: string;
    tags: string[];
}

/**
 * Handler to GET /articles request
 * @param event API Gateway Proxy Event
 */
export const lambdaHandler = async (event: APIGatewayProxyEvent): Promise<APIGatewayProxyResult> => {
    try {
        console.log('Received event:', JSON.stringify(event, null, 2));

        // TODO: 1. connect to DynamoDB using AWS SDK v3
        // TODO: 2. implement Scan or Query to fetch articles
        // TODO: 3. handle errors appropriately

        // GET
        const articles: Article[] = [
            { id: '1', title: 'First Article', tags: ['tag1', 'tag2'] },
            { id: '2', title: 'Second Article', tags: ['tag2', 'tag3'] },
        ];

        // Return
        return {
            statusCode: 200,
            headers: {
                'Content-Type': 'application/json',
                'Access-Control-Allow-Origin': '*', // CORS header // TODO: adjust for production
            },
            body: JSON.stringify(articles),
        };
    } catch (error) {
        // any backend error should be caught here and return 500
        console.error('Error fetching articles:', error);
        return {
            statusCode: 500,
            body: JSON.stringify({ message: 'Internal Server Error', error: (error as Error).message}),
        };
    }
};