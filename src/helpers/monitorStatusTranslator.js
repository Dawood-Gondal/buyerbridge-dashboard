import monitors from './monitors';


export default class MonitorDataTranslator {

    constructor(monitorData) {
        this.monitorData = monitorData;
    }

    getColorFromStatus(status) {
        if (status === 'queued' || status === 'processing')  {
            return 'yellow';
        }

        if (status === 'complete')  {
            return 'green';
        }

        if (status === 'needs_attention' || status === 'failed') {
            return 'red';
        }
    }

    getLabelFromStatus(status) {
        const map = {
            queued: 'Queued',
            processing: 'In Progress',
            needs_attention: 'Needs Attention',
            failed: 'Stalled',
            complete: 'Complete'
        };
        return map[status];
    }


    getMonitorDataForName(groupName) {
        const dataObj = monitors.find(it => groupName === it.label);
        const mDataObj = this.monitorData.find(it => groupName === it.monitor_name);
        // Ensure the key exists in the values map and in the onboarding status
        if (!dataObj || !mDataObj) {
            return;
        }

        return {
            active: true,
            messages: mDataObj.message,
        };
    }
}