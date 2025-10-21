import json
import os
import boto3
from datetime import datetime


def lambda_handler(event, context):
    cf = boto3.client('cloudfront', region_name='us-east-1',
                      aws_access_key_id=os.environ['ACCESS_KEY_ID'], aws_secret_access_key=os.environ['SECRET_ACCESS_KEY'])
    distributions = cf.list_distributions()
    disto_ids = []
    try:
        if distributions['DistributionList']['Quantity'] > 0:
            for distribution in distributions['DistributionList']['Items']:
                if 'Aliases' in distribution and 'Items' in distribution['Aliases']:
                    for alias in distribution['Aliases']['Items']:
                        if 'adtechapp' in alias:
                            disto_ids.append(distribution['Id'])
                            break
        set_ditro_ids = set(disto_ids)
        disto_ids = list(set_ditro_ids)
        for disto_id in disto_ids:
            cf.create_invalidation(DistributionId=disto_id, InvalidationBatch={
                'Paths': {
                    'Quantity': 1,
                    'Items': [
                        '/*',
                    ]
                },
                'CallerReference': str(datetime.now())
            })
    except Exception as e:
        print(e)
        pass
    return {
        'statusCode': 200,
        'body': json.dumps(disto_ids)
    }
