export default [
  {
    label : 'Page Access',
    statusKey : 'facebook_page_access_status',
    group: 'Page Access',
    stages : [
      {
        stage : 'facebook_page_access_not_requested',
        status : 'queued',
        message : 'Page access request has been queued and is awaiting processing.'
      },
      {
        stage : 'facebook_page_access_request_failed',
        status : 'failed',
        message : 'Page access couldn\'t be requested.  A BuyerBridge support representative is looking into the matter and it should be resolved soon.'
      },
      {
        stage : 'facebook_page_access_requested',
        status : 'needs_attention',
        message : 'Page access has been requested and needs to be approved by the page owner associated with this dealer.'
      },
      {
        stage : 'facebook_page_access_granted',
        status : 'complete',
        message : 'Page access has been successfully granted!'
      }
    ],
    dependencies: null
  },
  {
    label : 'Inventory',
    statusKey : 'inventory_status',
    group: 'Inventory',
    stages : [
      {
        stage : 'inventory_not_requested',
        status : 'queued',
        message : 'Inventory request from feed provider has been queued and is awaiting processing.'
      },
      {
        stage : 'inventory_request_failed',
        status : 'failed',
        message : 'Inventory request from feed provider wasn\'t initiated.  A BuyerBridge support representative is looking into the matter and it should be resolved soon.'
      },
      {
        stage : 'inventory_requested',
        status : 'needs_attention',
        message : 'Inventory request has been sent to the feed provider and needs to be completed.'
      },
      {
        stage : 'inventory_received',
        status : 'complete',
        message : 'Inventory has been received and processed!'
      },
      {
        stage : 'inventory_catalog_created', // This will eventually be deprecated since it's reporting on the facebook catalog so just duplicate the same message
        status : 'complete',
        message : 'Inventory has been received and processed!'
      }
    ],
    dependencies: null
  },
  {
    label : 'Marketplace',
    statusKey : 'marketplace_status',
    group: 'Marketplace',
    stages : [
      {
        stage : 'marketplace_vehicles_not_in_catalog',
        status : 'queued',
        message : 'Marketplace catalog creation has been queued.'
      },
      {
        stage : 'marketplace_vehicles_in_catalog',
        status : 'processing',
        message : 'Marketplace catalog has been generated and is awaiting processing by Facebook.'
      },
      {
        stage : 'marketplace_listing_confirmed', // Note that this needs to be reworked
        status : 'complete',
        message : 'Marketplace catalog has been successfully processed by Facebook.  There a many reasons why vehicles may have been excluded so check your listings thoroughly.'
      }
    ],
    dependencies: [
      'facebook_page_access_status',
      'inventory_status'
    ]
  },
  {
    label : 'Product Catalog',
    statusKey : 'product_catalog_status',
    group: 'Ad Catalogs',
    stages : [
      {
        stage : 'product_catalog_not_created',
        status : 'queued',
        message : 'Facebook product catalog creation has been queued.'
      },
      {
        stage : 'product_catalog_creation_failed',
        status : 'failed',
        message : 'Facebook product catalog couldn\'t be created.  A BuyerBridge support representative is looking into the matter and it should be resolved soon.'
      },
      {
        stage : 'product_catalog_created',
        status : 'complete',
        message : 'Facebook product catalog has been successfully created!'
      }
    ],
    dependencies: [
      'inventory_status'
    ]
  },
  {
    label : 'Auto Catalog',
    statusKey : 'auto_catalog_status',
    group: 'Ad Catalogs',
    stages : [
      {
        stage : 'auto_catalog_not_created',
        status : 'queued',
        message : 'Facebook auto catalog creation has been queued.'
      },
      {
        stage : 'auto_catalog_creation_failed',
        status : 'failed',
        message : 'Facebook auto catalog couldn\'t be created.  A BuyerBridge support representative is looking into the matter and it should be resolved soon.'
      },
      {
        stage : 'auto_catalog_created',
        status : 'complete',
        message : 'Facebook auto catalog has been successfully created!'
      }
    ],
    dependencies: [
      'inventory_status'
    ]
  },
  {
    label : 'GTM',
    statusKey : 'gtm_container_status',
    group: 'GTM',
    stages : [
      {
        stage : 'gtm_container_not_created',
        status : 'queued',
        message : 'GTM container creation has been queued.'
      },
      {
        stage : 'gtm_container_creation_failed',
        status : 'failed',
        message : 'GTM container wasn\'t created.  A BuyerBridge support representative is looking into the matter and it should be resolved soon.'
      },
      {
        stage : 'gtm_container_installation_request_failed',
        status : 'failed',
        message : 'GTM container request wasn\'t initiated.  A BuyerBridge support representative is looking into the matter and it should be resolved soon.'
      },
      {
        stage : 'gtm_container_installation_requested',
        status : 'needs_attention',
        message : 'GTM container installation request has been sent to the site provider and needs to be completed.'
      },
      {
        stage : 'gtm_container_installation_complete',
        status : 'complete',
        message : 'GTM container successfully installed!'
      },
      {
        stage : 'gtm_container_configured',
        status : 'complete',
        message : 'GTM container successfully installed and configured for tracking!'
      }
    ]
  },
  {
    label : 'TOS Acceptance',
    statusKey : 'custom_audience_tos_acceptance_status',
    group: 'Facebook Ads',
    stages : [
      {
        stage: 'custom_audience_tos_acceptance_not_requested',
        status : 'queued',
        message : 'Custom audience terms of service acceptance has been queued.'
      },
      {
        stage : 'custom_audiences_tos_acceptance_request_failed',
        status : 'failed',
        message : 'Custom audience terms of service acceptance couldn\'t be requested.  A BuyerBridge support representative is looking into the matter and it should be resolved soon.'
      },
      {
        stage : 'custom_audiences_tos_acceptance_requested',
        status : 'needs_attention',
        message : 'Custom audience terms of service acceptance has been requested and needs to be approved within the resellers business manager.'
      },
      {
        stage : 'custom_audiences_tos_acceptance_accepted',
        status : 'complete',
        message : 'Custom audience terms of service has been accepted!'
      }
    ],
    dependencies: [
      'facebook_page_access_status',
      'inventory_status',
      'gtm_container_status'
    ]
  },
  {
    label : 'Payment Method',
    statusKey : 'ad_account_billing_status',
    group: 'Facebook Ads',
    stages : [
      {
        stage : 'ad_account_billing_not_configured',
        status : 'queued',
        message : 'Facebook ad account billing has been queued.'
      },
      {
        stage : 'ad_account_billing_configuration_failed',
        status : 'failed',
        message : 'Facebook ad account billing couldn\'t be processed.  A BuyerBridge support representative is looking into the matter and it should be resolved soon.'
      },
      {
        stage : 'ad_account_billing_configured',
        status : 'complete',
        message : 'Facebook ad account billing has been successfully configured!'
      }
    ],
    dependencies: [
      'facebook_page_access_status',
      'inventory_status',
      'gtm_container_status',
      'custom_audience_tos_acceptance_status',
    ]
  },
  {
    label : 'Ad Campaigns',
    statusKey : 'facebook_ads_status',
    group: 'Facebook Ads',
    stages : [
      {
        stage : 'facebook_ads_not_created',
        status : 'queued',
        message : 'Facebook ad creation has been queued.'
      },
      {
        stage : 'facebook_catalog_sharing_failed',
        status : 'failed',
        message : 'Auto catalog couldn\'t be shared with the ad account\'s business manager.  A BuyerBridge support representative is looking into the matter and it should be resolved soon.'
      },
      {
        stage : 'facebook_catalog_sharing_complete',
        status : 'processing',
        message : 'Auto catalog successfully shared to ad account\'s business manager.  Awaiting ad creation.'
      },
      {
        stage : 'facebook_inventory_ads_failed',
        status : 'failed',
        message : 'Creation of inventory ads has failed.  A BuyerBridge support representative is looking into the matter and it should be resolved soon.'
      },
      {
        stage : 'facebook_inventory_ads_created',
        status : 'Inventory ads successfully created. Awaiting creation of other campaigns.',
        message : 'processing'
      },
      {
        stage : 'facebook_prospecting_ads_failed',
        status : 'failed',
        message : 'Creation of prospecting ads has failed.  A BuyerBridge support representative is looking into the matter and it should be resolved soon.'
      },
      {
        stage : 'facebook_prospecting_ads_created',
        status : 'Prospecting ads successfully created. Awaiting creation of other campaigns.',
        message : 'processing'
      },
      {
        stage : 'facebook_retargeting_ads_failed',
        status : 'failed',
        message : 'Creation of retargeting ads has failed.  A BuyerBridge support representative is looking into the matter and it should be resolved soon.'
      },
      {
        stage : 'facebook_retargeting_ads_created',
        status : 'Retargeting ads successfully created. Awaiting creation of other campaigns.',
        message : 'processing'
      },
      {
        stage : 'facebook_inventory_lead_ads_failed',
        status : 'failed',
        message : 'Creation of inventory lead  ads has failed.  A BuyerBridge support representative is looking into the matter and it should be resolved soon.'
      },
      {
        stage : 'facebook_inventory_lead_ads_created',
        status : 'Inventory lead ads successfully created. Awaiting creation of other campaigns.',
        message : 'processing'
      },
      {
        stage : 'facebook_ads_created',
        status : 'complete',
        message : 'All ad campaigns have been successfully created within Facebook.'
      }
    ],
    dependencies: [
      'facebook_page_access_status',
      'inventory_status',
      'gtm_container_status',
      'custom_audience_tos_acceptance_status',
      'ad_account_billing_status'
    ]
  }
];