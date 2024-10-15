import React, { Component } from 'react';
import Rule from "../Rule";
import ReloadButton from "../../Components/ReloadButton";

export default class RuleColor extends Rule {
    constructor() {
        super("您的密码必须包含给定颜色的十六进制代码：");
        this.randomColor = `#${Math.floor(Math.random() * 16777215).toString(16)}`;
        this.renderItem = ({regenerateRule, correct}) => <Color Colorvalue={this.randomColor} regenerate={()=>regenerateRule(this.num)} correct={correct}/>
    }

    regenerate(){
        this.randomColor = `#${Math.floor(Math.random() * 16777215).toString(16)}`;
        console.log(this.randomColor);
    }

    check = (txt) => {
        const colorRegex = new RegExp(this.randomColor.replace('#', '\\#'), 'i');
        return colorRegex.test(txt);
    }
}

function Color({Colorvalue, regenerate, correct}){
    return (
        <div style={{ textAlign: 'center' }}>
            <div>
                <div style={{ margin: '10px auto', padding: '10px', backgroundColor: Colorvalue, width: '524px', height: '40px' }}>
                </div>
            </div>
            <button id="reload-button" onClick={
                    () => {
                        regenerate()
                    }
                }
                style={{
                    position: 'relative',
                    width: '24px',
                    height: '24px',
                    margin: '20px auto 0',
                    padding: '0',
                    color: 'white',
                    border: 'none',
                    outline: 'none',
                    cursor: 'pointer',
                    overflow: 'hidden',
                    backgroundColor: 'transparent',
                    display: 'block'
                }}>
                    <img className="icon" src="yenile.png" style={{position: 'relative', left: '0px', width: '24px', height: '24px'}}></img>
                </button>
        </div>
    )
}


