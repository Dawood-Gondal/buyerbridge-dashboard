import stagesByStatus from './stagesByStatus';


export default class OnboardingStatusTranslator {

    constructor(onboardingStatus) {
        this.onboardingStatus = onboardingStatus;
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

    buildMessage(currentStatus, currentStage) {

        // If the status has no dependencies or it's already complete we can return the raw message
        // Also let Marketplace through since we have to handle uniquely
        // The reason we have to do this is that the marketplace status works differently so
        // Dependencies that would normally be pointed out by the backend (like not having page access) aren't
        if (!currentStatus.dependencies 
            || (currentStage.status !== 'queued' 
                && currentStatus.statusKey !== 'marketplace_status')
            ) {
            return currentStage.message;
        }
        
        // More marketplace exceptions! :)
        if (currentStatus.statusKey === 'marketplace_status'
            && currentStage.status === 'complete') {
            return currentStage.message;
        }
        
        // Prep array to store data on each dependency
        const statusOfDependencies = [];

        // Loop through every dependencies to determine it's status so we 
        // can build a more appropriate message for the user.
        currentStatus.dependencies.forEach(dependencyKey => {

            // Ensure the dependency exists within the onboarding status
            if (!this.onboardingStatus[dependencyKey]) {
                return;
            }

            // Get the entire dependency
            const dependency = stagesByStatus.find(status => dependencyKey === status.statusKey);

            // Get the current stage of the dependency
            const dependencyStage = dependency.stages.find(stage => {
                return (this.onboardingStatus[dependencyKey] === stage.stage);
            });

            // Guarding just in case!
            if (!dependencyStage) {
                return;
            }

            // Build an array of all critical data to be used for message compilation
            statusOfDependencies.push({
                dependencyKey,
                label: dependency.label,
                status: dependencyStage.status
            });
        });

        // Create an array of all dependencies that aren't complete
        const incompleteDependencies = statusOfDependencies
            .filter(dependency => dependency.status !== 'complete')
            .map(dependency => dependency.label);
        
        // If Marketplace is in processing but doesn't have page access yet we need to call that out
        if (currentStatus.statusKey === 'marketplace_status'
            && currentStage.status === 'processing' 
            && statusOfDependencies.some(dependency => dependency.status !== 'complete')) {
            return `${currentStatus.label} is waiting on ${this.buildDependencyList(incompleteDependencies)} to complete.`;
        }

        // Otherwise we can use the normal message here
        if (currentStatus.statusKey === 'marketplace_status'
            && currentStage.status === 'processing') {
            return currentStage.message;
        }

        // When the dependencies are clear but the current status is still waiting
        if (statusOfDependencies.every(dependency => dependency.status === 'complete')) {
        return `All dependencies are clear & ${currentStatus.label} is now waiting to process.  Note that this can sometimes take several hours depending on various factors.`;
        }
        
        // Create a dynamic message indicating which dependencies the process is still waiting on
        return `${currentStatus.label} is waiting on ${this.buildDependencyList(incompleteDependencies)} to complete.`;
    }

    buildDependencyList(incompleteDependencies) {
        // If there's only one dependency return it
        if (incompleteDependencies.length === 1) {
            return incompleteDependencies[0];
        }
        // Otherwise join the dependencies
        return `${incompleteDependencies.slice(0, -1).join(', ')} & ${incompleteDependencies.slice(-1)}`;
    }

    getOverallStatus(activeStagesForType) {
                
        // First check if any are waiting since we want to bubble those up over anything
        if (activeStagesForType.some(stage => stage.status === 'needs_attention')) {
            return 'needs_attention';
        }

        // Prioritize failed after waiting
        if (activeStagesForType.some(stage => stage.status === 'failed')) {
            return 'failed';
        }

        // Then check for pending
        if (activeStagesForType.some(stage => stage.status === 'queued')) {
            return 'queued';
        }

        //  If all items are complete we can safely mark the overall status is complete
        if (activeStagesForType.every(stage => stage.status === 'complete')) {
            return 'complete';
        }

        // Otherwise consider it pending
        return 'processing';
    }

    getStatusDataForType(statusKeys) {

        // Prep array to hold the active stages
        const activeStagesForType = [];
        

        // Loop through all the status keys associated with this type to 
        // collect the current status for each
        statusKeys.forEach(statusKey => {

            // Attempt to find the status object in the stage
            const statusObj = stagesByStatus.find(status => statusKey === status.statusKey);

            // Ensure the key exists in the values map and in the onboarding status
            if (!statusObj || !this.onboardingStatus[statusKey]) {
                return;
            }

            // Retrieve the possible values for this type
            const currentStage = this.onboardingStatus[statusKey];

            // Find the current stage
            const stage = statusObj.stages.find(item => item.stage === currentStage);

            // Ensure the current stage has been mapped within the stages for this key
            if (!stage) {
                return;
            }

            // Pass the original status object in with the stage for display purposes
            stage.statusObj = statusObj;

            // If all checks pass push the stage in as an active stage
            activeStagesForType.push(stage);
        });

        // If there's no active stages this status type is not active
        if (!activeStagesForType.length) {
            return { active: false };
        }

        // Get the overall status for all underlying stages
        const status = this.getOverallStatus(activeStagesForType);

        // Collect all messages for the requested status type
        const messages = activeStagesForType.map(stage => {
            return this.buildMessage(stage.statusObj, stage);
        });

        //console.log(`Active stages for ID ${this.onboardingStatus.dealer_id} in ${JSON.stringify(this.onboardingStatus)}`,activeStagesForType)

        return { 
            active: true, 
            status, 
            messages,
            stages: activeStagesForType
        };
    }
}