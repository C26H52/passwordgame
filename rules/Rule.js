export default class Rule{
    constructor(msg, check, split){
        this.msg = msg;
        this.correct = false;
        this.unlocked = false;
        this.bilibili = msg;
        if(check!==undefined){
            this.check = check;
        }
        if(split!==undefined){
            this.split = split;
        }
    }

    setRuleNumber(num){
        this.num = num;
    }
}