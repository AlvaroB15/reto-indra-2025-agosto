const lambda = {
    handler: './dist/src/infrastructure/functions/create-appointment/handler.handler',
    events: [
        {
            http: {
                path: '/appointments',
                method: 'post',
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
    ],
};

export default lambda;
