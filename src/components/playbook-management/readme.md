# Playbook Management
Welcome to the playbook management system!  This is the hub for all deployed playbooks, campaigns, etc.

## General Functionality
@todo

## Generating Previews
The primary logic for previews can be found in the action `store/getPreviewStructure.js`.
Within this file we filter out the loaded objects to only those selected then move it into
the following formats which are optimized to the way the preview page functions.

_Note multiple structures can be combined between each platform/object so you could technically
select campaigns, ad sets and ads separately.  The system will re-assemble them regardless._

```json
{
    "tiktok": {
        "ad_account_id": "7089130948956061697",
        "campaigns": [{
            "external_id": "1731997728070674",
            "ad_sets": [{
                "external_id": "1731997729417249",
                "ads": [{
                    "external_id": "1731997753708562"
                }]
            }]
        }]
    },
    "facebook": {
        "ad_account_id": "7089130948956061697",
        "campaigns": [{
            "external_id": "1731997728070674",
            "ad_sets": [{
                "external_id": "1731997729417249",
                "ads": [{
                    "external_id": "1731997753708562"
                }]
            }]
        }]
    }
}
```

And if the user just selects a campaign it's this:
```json
{
    "tiktok": {
        "ad_account_id": "7089130948956061697",
        "campaigns": [{
            "external_id": "1731997728070674"
        }]
    }
}
```

And if they get down to ad sets it's this:
```json
{
    "tiktok": {
        "ad_account_id": "7089130948956061697",
        "campaigns": [{
            "external_id": "1731997728070674",
            "ad_sets": [{
                "external_id": "1731997729417249"
            }]
        }]
    }
}
```