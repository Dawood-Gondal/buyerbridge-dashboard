PlatformGeoSelector
-------------------
The platform geo selector handles all functionality
related to geo targeting on each platform.

The following structure is assumed:
```json
{
    "facebook": {
        "locations": [{
            "type": "geo",
            "coordinates": {
                "lat": 1234.12,
                "lng": 1234.12
            },
            "radius": 12
        },{
            "type": "dma",
            "id": 1234,
            "name": "Some DMA"
        }]
    },
    "tiktok": {
        "locations": [{
            "type": "dma",
            "id": 1234,
            "name": "Some DMA"
        }]
    }
}