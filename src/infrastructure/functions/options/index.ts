const lambda = {
    handler: './dist/src/infrastructure/functions/options/handler.handler',
    events: [
        {
            http: {
                path: '/appointments',
                method: 'options',
                cors: {
                    origin: '*',
                    headers: [
                        'Content-Type',
                        'X-Amz-Date',
                        'Authorization',
                        'X-Api-Key',
                        'X-Amz-Security-Token',
                        'X-Amz-User-Agent'
                    ],
                    allowCredentials: false
                }
            }
        }
    ]
};

export default lambda;