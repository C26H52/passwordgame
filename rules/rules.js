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
import RuleChair from "./RuleChair/RuleChair";
import RulePrimeLength from "./RulePrimeLength/RulePrimeLength";
import RuleCurrentTime from "./RuleCurrentTime/RuleCurrentTime";

var rules = [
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
    new RuleCaptcha(),
    new RuleWordle(),
    new RuleMoonPhase(),
    new RuleLocation(),
    new Rule(
        "您的密码必须包含闰年。",
        (t) => {
            const yearRegex = /\b\d+\b/g;
            const years = t.match(yearRegex);
            console.log(years)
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
    new RuleChess(),
    new Rule(
        "这是哈基米 🐱，TA是来加入你的密码的，请保护好TA。\n我是个迷信的人,若是TA不幸发生意外,或落水溺死,或被食物撑死,或因饥肠辘辘而饿死,那我会怪罪于屏幕前的你,到那时候我就不会再客气了！！！", //&#x1F9A0;
        (t) => /🐱/.test(t)
    ),
    new Rule(
        "您的密码中化学元素的原子序数之和必须等于200。",
        (t) => {
            const elementRegex = /(?:A[cglmrstu]|B[aehikr]?|C[adeflmnorsu]?|D[bsy]|E[rsu]|F[elmr]?|G[ade]|H[efgos]?|I[nr]?|Kr?|L[airu]|M[dgnot]|N[abdeiop]?|O[gs]?|P[abdmortu]?|R[abefghnu]|S[bcegimnr]?|T[abcehilm]|U|V|W|Xe|Yb?|Z[nr])/g;
            const elements = t.match(elementRegex) || [];
            const atomicNumbers = {
                H: 1, He: 2, Li: 3, Be: 4, B: 5, C: 6, N: 7, O: 8, F: 9, Ne: 10,
                Na: 11, Mg: 12, Al: 13, Si: 14, P: 15, S: 16, Cl: 17, Ar: 18, K: 19, Ca: 20,
                Sc: 21, Ti: 22, V: 23, Cr: 24, Mn: 25, Fe: 26, Ni: 28, Co: 27, Cu: 29, Zn: 30,
                Ga: 31, Ge: 32, As: 33, Se: 34, Br: 35, Kr: 36, Rb: 37, Sr: 38, Y: 39, Zr: 40,
                Nb: 41, Mo: 42, Tc: 43, Ru: 44, Rh: 45, Pd: 46, Ag: 47, Cd: 48, In: 49, Sn: 50,
                Sb: 51, Te: 52, I: 53, Xe: 54, Cs: 55, Ba: 56, La: 57, Ce: 58, Pr: 59, Nd: 60,
                Pm: 61, Sm: 62, Eu: 63, Gd: 64, Tb: 65, Dy: 66, Ho: 67, Er: 68, Tm: 69, Yb: 70,
                Lu: 71, Hf: 72, Ta: 73, W: 74, Re: 75, Os: 76, Ir: 77, Pt: 78, Au: 79, Hg: 80,
                Tl: 81, Pb: 82, Bi: 83, Th: 90, Pa: 91, U: 92, Np: 93, Pu: 94, Am: 95, Cm: 96,
                Bk: 97, Cf: 98, Es: 99, Fm: 100, Md: 101, No: 102, Lr: 103, Rf: 104, Db: 105, Sg: 106,
                Bh: 107, Hs: 108, Mt: 109, Ds: 110, Rg: 111, Cn: 112, Nh: 113, Fl: 114, Mc: 115, Lv: 116,
                Ts: 117, Og: 118
            };
            const sum = elements.reduce((acc, el) => acc + (atomicNumbers[el] || 0), 0);
            console.log(sum)
            return sum === 200;
        }
    ),
    new RuleEarthquake(),
    new RuleChair(),
    new Rule(
        "您的密码必须包含以下激励自己的语句之一：\ni am loved\ni am worthy\ni am enough。",
        (t) => /i am loved|i am worthy|i am enough/i.test(t)
    ),
    new RuleHambuger(),
    new Rule(
        "您的密码必须包含其长度。",
        (t) => {
            let l = t.length;
            let r = new RegExp(`${l}`);
            return r.test(t);
        }
    ),
    new RulePrimeLength(),
    new RuleCurrentTime()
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
