import { useState, useEffect } from "react";
import Rule from "../Rule";

// This is the rule that remove a hamburer from the password every two minutes, and check if the number of hamburgers is more than 0.
export default class RuleHambuger extends Rule{
    constructor(){
        super("哈基米想吃麦当劳了！每分钟他会吃掉三个汉堡包！请确保您的密码中有至少一个汉堡包🍔！但也不能一次性喂得太多，否则他会撑死的");
        this.renderItem = ({pswd, setPswd, shakePasswordBox, correct}) => {
            return (
                <Hambuger 
                    pswd={pswd}
                    setPswd={setPswd}
                    shakePasswordBox={shakePasswordBox}
                    correct={correct}
                />
            )
        }
    }

    check = (txt) => {
        return txt.match(/🍔/g)?.length > 0 && txt.match(/🍔/g)?.length < 10;
    }

}

function Hambuger({pswd, setPswd, shakePasswordBox, correct}){
    const [hamburgerCount, setHamburgerCount] = useState(pswd.match(/🍔/g)?.length || 0);
    const timerRef = useState(null);              
                                                                    
    useEffect(()=>{
        timerRef.current = setInterval(()=>{                                                                                   
            let h = pswd.replace('🍔', "");
            setPswd(h);
            setHamburgerCount(h.match(/🍔/g)?.length || 0);
        }, 20000);

        return () => clearInterval(timerRef.current);
    }, [pswd, setPswd, timerRef]);

    useEffect(()=>{
        if(hamburgerCount === 0){
            clearInterval(timerRef.current);
            shakePasswordBox(false);
        }
    }, [hamburgerCount]);
    }
                                                                           