interface IHttpResponse {
    statusCode: number;
    headers: any;
    body: string;
}

export const httpResponse = (valorStatusCode: number, bodyMessage: string): IHttpResponse => {
    return {
        statusCode: valorStatusCode,
        headers: {
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Headers': 'Content-Type,X-Amz-Date,Authorization,X-Api-Key,X-Amz-Security-Token,X-Amz-User-Agent',
            'Access-Control-Allow-Methods': 'GET,POST,PUT,DELETE,OPTIONS'
        },
        body: bodyMessage
    }
};
