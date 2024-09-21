import { React } from "react";
import Rule from "../Rule";

export default class RuleChair extends Rule {
    constructor() {
        super("您的密码需要四个奖杯🏆来证明它的含金量。");
        this.renderItem = ({ pswd }) => {
            return <ChairStrength pswd={pswd} />;
        }
    }

    check = (txt) => {
        const chairCount = (txt.match(/🏆/g) || []).length;
        return chairCount === 4;
    }
}

function ChairStrength({ pswd }) {
    const chairCount = (pswd.match(/🏆/g) || []).length;
    const strength = ["弱", "一般", "强", "很强", "超强"][Math.min(chairCount, 4)];
    
    return (
        <div>
            <div>含金量: {strength}</div>
            <div style={{ display: 'flex', alignItems: 'center' }}>
                {[...Array(4)].map((_, i) => (
                    <span key={i} style={{ fontSize: '24px', opacity: i < chairCount ? 1 : 0.3 }}>
                        🏆
                    </span>
                ))}
            </div>
        </div>
    );
}