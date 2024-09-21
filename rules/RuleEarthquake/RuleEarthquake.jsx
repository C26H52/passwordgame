import { useEffect, useRef, useState } from "react";
import Rule from "../Rule";

export default class RuleEarthquake extends Rule {
    constructor() {
        super("哦不，密码漏水了！请确保您的密码不会被水淹没，特别是哈基米。");
        this.renderItem = ({ pswd, setPswd, shakePasswordBox, correct, timePassed }) => {
            return (
                <Earthquake 
                    pswd={pswd}
                    setPswd={setPswd}
                    shakePasswordBox={shakePasswordBox}
                    correct={correct}
                    timePassed={timePassed}
                />
            )
        }
    }

    check = (txt) => {
        return this.timePassed && !(txt.match("💧") || txt.match("🌊") || txt.match("💦"));
    }
}

function Earthquake({ pswd, setPswd, shakePasswordBox, correct }) {
    const solvedOnce = useRef(false);
    const timerRef = useRef(null);
    const replaceCount = useRef(0);
    const [timeElapsed, setTimeElapsed] = useState(false);

    useEffect(() => {
        timerRef.current = setTimeout(shuffleCharacters, 1000);
        shakePasswordBox(true);
        solvedOnce.current = false;

        // Set timePassed to true after 1 second
        const timeoutId = setTimeout(() => {
            setTimeElapsed(true);
            RuleEarthquake.prototype.timePassed = true;
        }, 1000);

        return () => {
            clearTimeout(timerRef.current);
            clearTimeout(timeoutId);
        };
    }, []);

    useEffect(()=>{
        if(!solvedOnce.current){
            clearTimeout(timerRef.current);
            timerRef.current = setTimeout(
                shuffleCharacters, 
                replaceCount.current<8?1000:3000
            );
        }
    }, [pswd]);


    useEffect(()=>{
        if(!solvedOnce.current && correct){
            solvedOnce.current = true;
            clearTimeout(timerRef.current);
            shakePasswordBox(false);
        }
    }, [correct]);

    
    
    function shuffleCharacters(){
        let matches = [...pswd.matchAll(/[!-~]/g)];
        if(matches.length > 0){
            let indices = matches.map(m => m.index);
            let i = Math.floor(Math.random()*indices.length);
            i = indices[i];

            const arr = ["💦", "🌊", "💧"];
            const x = arr[Math.floor(Math.random()*arr.length)];

            setPswd(pswd.substr(0,i) + x + pswd.substr(i+1)); 
            replaceCount.current += 1;
        }
    }


}