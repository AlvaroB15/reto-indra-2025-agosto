const lambda = {
    handler: './dist/src/infrastructure/functions/get-appointments/handler.handler',
    events: [
        {
            http: {
                path: '/appointments',
                method: 'get',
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
                },
                request: {
                    parameters: {
                        querystrings: {
                            insuredId: true
                        }
                    }
                }
            }
        }
    ]
};

export default lambda;
