import Rule from "../Rule";

export default class RuleMorse extends Rule {
    constructor() {
        super("您的密码必须包含元素周期表原子数为 12 和 14 的元素组合。");
    }

    check(txt) {
        // Şifreyi küçük harfe çevir
        const lowerTxt = txt.toLowerCase();

        // İlgili ifadeleri kontrol et
        return (
            lowerTxt.includes("mgsi") ||
            lowerTxt.includes("magnezyumsilisyum") ||
            txt.includes("MgSi") ||
            txt.includes("MAGNEZYUMSILISYUM")
        );
    }
}
