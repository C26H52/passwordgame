import Rule from "./Rule";
import RuleWordle from "./RuleWordle/RuleWordle";
import RuleSlidingPuzzle from "./RuleSlidingPuzzle/RuleSlidingPuzzle";
import RuleMorse from "./RuleMorse/RuleMorse";
import RuleRiddle from "./RuleRiddle/RuleRiddle";
import RuleLocation from "./RuleLocation/RuleLocation";
import RuleTimeEmoji from "./RuleTimeEmoji/RuleTimeEmoji";
import RuleQR from "./RuleQR/RuleQR";
import RuleEarthquake from "./RuleEarthquake/RuleEarthquake";
import RuleHambuger from "./RuleHambuger/RuleHambuger.jsx";


var rules = [
    new RuleHambuger(),
    new Rule( 
        "您的密码应至少包含5个字符。",
        (t) => t?.length >= 5
    ),
    //write a rule that checks if the password contains a number
    new Rule( 
        "您的密码必须包含数字。",
        (t) => /\d/.test(t)
    ),
    //write a rule that checks if the password contains a uppercase letter
    new Rule( 
        "您的密码必须包含大写字母。",
        (t) => /[A-Z]/.test(t)
    ),
    new Rule( 
        "您的密码必须包含特殊字符。",
        (t) => /\W/.test(t)
    ),
    new Rule(
        "您的密码中的单个数字之和必须等于25。",
        (t) => {
            const digits = t.match(/\d/g);
            if (digits) {
                const sum = digits.reduce((acc, digit) => acc + parseInt(digit), 0);
                return sum === 25;
            }
            return false;
        }
    ),
    new Rule( 
        "您的密码必须包含月份。",
        (t) => /January|February|March|April|May|June|July|August|September|October|November|December/.test(t)
    ),
    new Rule(
        "您的密码必须包含罗马数字。",
        (t) => /I|V|X|L|C|D|M/.test(t)
    ),
    new Rule(
        "您的密码必须包含全世界最好喝的可乐、星巴克或壳牌品牌名之一。",
        (t) => /pepsi|starbucks|shell/i.test(t)
    ),
    new Rule(
        "您的密码的罗马数字乘积必须为35。",
        (t) => {
            const romanNumerals = {
                I: 1,
                V: 5,
                X: 10,
                L: 50,
                C: 100,
                D: 500,
                M: 1000
            };

            const numerals = t.match(/[IVXLCDM]/g);
            if (numerals) {
                const product = numerals.reduce((acc, numeral) => acc * romanNumerals[numeral], 1);
                return product === 35;
            }
            return false;
        }
    ),
    new Rule(
        "您的密码必须包含哈基米 \u{1F408}", //&#x1F9A0;
    ),
    
    new RuleTimeEmoji(),
    new RuleWordle(),
    new RuleEarthquake(),
    new RuleQR(),
    new RuleMorse(),
    new RuleLocation(),
    new RuleRiddle(),
    new Rule(
        "您的密码应包含所有的辅音。",
        (t) => /(?:bcdfghjklmnpqrstvwxyz)|(?:BCDFGHJKLMNPQRSTVWXYZ)/i.test(t)
    ),
    new RuleSlidingPuzzle(),
    new Rule(
        "您的密码必须包含其长度。",
        (t) => {
            let l = t.length;
            let r = new RegExp(`${l}`);
            return r.test(t);
        }
    ),
];

function sort_rules(a, b){
    if(a.correct == b.correct){
        return b.num - a.num;
    }
    else if(!a.correct && b.correct){
        return -1;
    }
    else{
        return 1;
    }
}

export default rules;
export {sort_rules};
