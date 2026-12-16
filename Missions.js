export class Missions{
    constructor(title,description,minReward,maxReward,level,success){
        this.title = title;
        this.description = description;
        this.minReward = minReward;
        this.maxReward = maxReward;
        this.level = level;
        this.success = success;
    }
    doMission(){
        if(Math.random()*100 < this.success){
            return Math.floor(Math.random() * (this.maxReward - this.minReward + 1)) + this.minReward;
        }else{
            return null;
        }
    }
}