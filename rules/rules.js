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
import RuleCaptcha from "./RuleCaptcha/RuleCaptcha";
import RuleChemicalElements from "./RuleChemicalElements/RuleChemicalElements";
import RuleMoonPhase from "./RuleMoonPhase/RuleMoonPhase";
import RuleChess from "./RuleChess/RuleChess";


var rules = [
    new RuleChess(),
    new Rule(
        "您的密码必须包含闰年。",
        (t) => {
            const yearRegex = /\b\d+\b/g;
            const years = t.match(yearRegex);
            if (years) {
                for (let i = 0; i < years.length; i++) {
                    const year = parseInt(years[i]);
                    if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
                        return true;
                    }
                }
            }
            return false;
        }
    ),
    new RuleMoonPhase(),
    new RuleLocation(),
    new Rule(
        "您的密码必须包含全世界最好喝的可乐、星巴克或壳牌品牌名之一。",
        (t) => /pepsi|starbucks|shell/i.test(t)
    ),
    new RuleChemicalElements(),
    new Rule(
        "您的密码的罗马数字乘积必须为35。",
        (t) => {
            function y(e) {
                if (!e.includes)
                    return 1;
                var t = {
                    I: 1,
                    V: 5,
                    X: 10,
                    L: 50,
                    C: 100,
                    D: 500,
                    M: 1e3
                }
                  , r = 0;
                e.includes("CM") && (r -= 200),
                e.includes("CD") && (r -= 200),
                e.includes("XC") && (r -= 20),
                e.includes("XL") && (r -= 20),
                e.includes("IX") && (r -= 2),
                e.includes("IV") && (r -= 2);
                for (var i = 0; i < e.length; i++)
                    r += t[e[i]];
                return r
            }
            let P = /M{0,4}(CM|CD|D?C{0,3})(XC|XL|L?X{0,3})(IX|IV|V?I{0,3})/g;
            function R(e) {
                var t = e.match(P);
                return (t = t.filter((function(e) {
                    return e.length > 0
                }
                ))) || []
            }
                var t = R(t);
                if (0 === t.length)
                return !1;
                for (var r = y(t[0]) || 0, i = 1; i < t.length; i++)
                r *= y(t[i]);
                return 35 === r
        }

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
    new RuleCaptcha(),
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
        "您的密码必须包含月份。",
        (t) => /January|February|March|April|May|June|July|August|September|October|November|December/.test(t)
    ),
    new Rule(
        "您的密码必须包含罗马数字。",
        (t) => /I|V|X|L|C|D|M/.test(t)
    ),
    new Rule(
        "您的密码必须包含哈基米 \u{1F408}", //&#x1F9A0;
    ),
    
    new RuleTimeEmoji(),
    new RuleWordle(),
    new RuleEarthquake(),
    new RuleQR(),
    new RuleMorse(),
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
