export const SwaggerDocsBucket = {
    Type: 'AWS::S3::Bucket',
    Properties: {
        BucketName: '${self:service}-swagger-docs-${self:provider.stage}',
        WebsiteConfiguration: {
            IndexDocument: 'index.html',
            ErrorDocument: 'index.html'
        },
        PublicAccessBlockConfiguration: {
            BlockPublicAcls: false,
            BlockPublicPolicy: false,
            IgnorePublicAcls: false,
            RestrictPublicBuckets: false
        }
    }
};

export const SwaggerDocsBucketPolicy = {
    Type: 'AWS::S3::BucketPolicy',
    Properties: {
        Bucket: { Ref: 'SwaggerDocsBucket' },
        PolicyDocument: {
            Version: '2012-10-17',
            Statement: [
                {
                    Sid: 'PublicReadGetObject',
                    Effect: 'Allow',
                    Principal: '*',
                    Action: 's3:GetObject',
                    Resource: {
                        'Fn::Join': [
                            '',
                            [
                                { 'Fn::GetAtt': ['SwaggerDocsBucket', 'Arn'] },
                                '/*'
                            ]
                        ]
                    }
                }
            ]
        }
    }
};

export const SwaggerCloudFrontDistribution = {
    Type: 'AWS::CloudFront::Distribution',
    Properties: {
        DistributionConfig: {
            Enabled: true,
            Comment: 'Swagger Documentation Distribution',
            DefaultCacheBehavior: {
                TargetOriginId: 'S3Origin',
                ViewerProtocolPolicy: 'redirect-to-https',
                AllowedMethods: ['GET', 'HEAD'],
                CachedMethods: ['GET', 'HEAD'],
                ForwardedValues: {
                    QueryString: false,
                    Cookies: { Forward: 'none' }
                },
                MinTTL: 0,
                DefaultTTL: 86400,
                MaxTTL: 31536000
            },
            Origins: [
                {
                    Id: 'S3Origin',
                    DomainName: { 'Fn::GetAtt': ['SwaggerDocsBucket', 'RegionalDomainName'] },
                    S3OriginConfig: {
                        OriginAccessIdentity: ''
                    }
                }
            ],
            DefaultRootObject: 'index.html',
            PriceClass: 'PriceClass_100'
        }
    }
};