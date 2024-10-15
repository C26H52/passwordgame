'use client'
import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { useAutoAnimate } from '@formkit/auto-animate/react'
import styles from './page.module.css'
import PasswordBox from "../components/PasswordBox";
import RuleBox from "../components/RuleBox";
import ruleList, {sort_rules} from "../rules/rules";
import GameOverModal from "../components/GameOverModal";




export default function Home(){
    const [pswd, setPswd] = useState("");
    const [ruleState, setRuleState] = useState([]);
    const max_unlocked_rules = useRef(0);
    const pswdBoxRef = useRef(null);
    const [aaParent, aaEnableAnimations] = useAutoAnimate();
    const [allSolved, setAllSolved] = useState(false);
    const [gameOverModalVisible, setGameOverModalVisible] = useState(false);
    let i;

    const f14g_1 = "恭喜你，你已成功创建安全密码！ \u{1F389}\u{1F389}"
    const fIAg_2 = "VmtkbmVHTXhPSGhPVmpnd1dERk9NRTFJU2s5U01UbFJVVVJWTVdSNlFubGFRMFZM"
    function decodeF14g2FromBase64(encodedF14g2) {
        const decodedF14g2 = atob(atob(atob(encodedF14g2)));
        return decodedF14g2;
    }
    useEffect(() => {

        for (let i = 0; i < ruleList.length; i++) {
            ruleList[i].num = i + 1;
        }
        max_unlocked_rules.current = 0;

        setRuleState(ruleList);

    }, []);



    function setPswdAndCheckRules(txt){
        setPswd(txt);
        checkRules(txt);
    }

        function checkRules(txt) {
        if(ruleState.length===0) return;

        let rules = [...ruleState];

        if(!rules[0].unlocked && txt.length > 0){
            rules[0].unlocked = true;
            max_unlocked_rules.current++;
        }
        
        let solved_count = 0;
        for(i=0;i<rules.length;i++){

            if(i===max_unlocked_rules.current){
                if(solved_count===max_unlocked_rules.current){
                    rules[i].unlocked = true;
                    max_unlocked_rules.current++;
                }
                else{
                    break;
                }
            }

            // Check for cat emoji after the third rule
        if (i > 15 && !/🐱/.test(txt)) {
            // Reset the game to the third rule
            max_unlocked_rules.current = 1;
            rules = rules.map((rule, index) => {
                rule.unlocked = index < 1;
                rule.correct = false;
                return rule;
            });
            setRuleState(rules);
            setPswd(""); // Clear the password
            setGameOverModalVisible(true);
            return;
        }

        if (i > 20 && (txt.match(/🍔/g)?.length < 1 || txt.match(/🍔/g)?.length > 10)) {
            // Reset the game to the third rule
            max_unlocked_rules.current = 1;
            rules = rules.map((rule, index) => {
                rule.unlocked = index < 1;
                rule.correct = false;
                return rule;
            });
            setRuleState(rules);
            setPswd(""); // Clear the password
            setGameOverModalVisible(true);
            return;
        }

            rules[i].correct = rules[i].check(txt);
            if(rules[i].correct){
                solved_count++;
            }
        }

        setRuleState(rules);
        if(solved_count===rules.length){
            setAllSolved(true);
        }
        else{
            setAllSolved(false);
        }
    }

    function handleGameOverClose() {
        setGameOverModalVisible(false);
        // Any additional reset logic can go here
    }

    function shakePasswordBox(boolean){
        if(boolean){
            pswdBoxRef.current.classList.add("shake");
        }
        else{
            pswdBoxRef.current.classList.remove("shake");
        }
    }

    function regenerateRule(num){
        console.log("regenerate", num);
        num--;
        let rules = [...ruleState];
        if("regenerate" in rules[num]){
            rules[num].regenerate();
            setRuleState(rules);
        }

    }
        return (
            <>
            <div className={styles.container}>
                
                <div className={styles.title}>
                    <Image
                        src="/sifreolusturucu.png"
                        width={55}
                        height={55}
                        alt=""
                    />
                    <div className={styles.title_text}>                
                        PasswordGame
                    </div>
                </div>
                
                            
                <PasswordBox pswd={pswd} setPswd={setPswdAndCheckRules} ref={pswdBoxRef}/>
                <div>Level: {max_unlocked_rules.current}</div>
                <div ref={aaParent}>
                    {allSolved && <RuleBox 
                        heading={"Finished!"}
                        msg={f14g_1+decodeF14g2FromBase64(fIAg_2)}
                        correct={true}
                    />}        
                    {ruleState.filter(r => r.unlocked).sort(sort_rules).map(r => {
                        return(
                            <RuleBox
                                key={r.num} 
                                heading={`Level ${r.num}`} 
                                msg={r.msg} 
                                correct={r.correct} 
                                renderItem={r.renderItem}
                                propsToChild={{pswd, setPswd: setPswdAndCheckRules, shakePasswordBox, regenerateRule, correct: r.correct}}
                            />
                        )
                    })}                
                </div>
    
            </div>
             {gameOverModalVisible && (
              <GameOverModal onClose={handleGameOverClose} />
          )}
            </>
          )
}
    