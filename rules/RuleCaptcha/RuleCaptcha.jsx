import Rule from "../Rule";
import React, { useState, useEffect, useRef } from 'react';

const generateRandomChar = (min, max) =>
    String.fromCharCode(Math.floor
        (Math.random() * (max - min + 1) + min));

const generateCaptchaText = () => {
        let captcha = '';
        for (let i = 0; i < 2; i++) {
            captcha += generateRandomChar(65, 90);
            captcha += generateRandomChar(97, 122);
            captcha += generateRandomChar(48, 57);
        }
        return captcha.split('').sort(
            () => Math.random() - 0.5).join('');
    };
let captchaText = generateCaptchaText();
const drawCaptchaOnCanvas = (ctx, captcha) => {
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    const textColors = ['rgb(0,0,0)', 'rgb(130,130,130)'];
    const letterSpace = 150 / captcha.length;
    for (let i = 0; i < captcha.length; i++) {
        const xInitialSpace = 25;
        ctx.font = '20px Roboto Mono';
        ctx.fillStyle = textColors[Math.floor(
            Math.random() * 2)];
        ctx.fillText(
            captcha[i],
            xInitialSpace + i * letterSpace,
                
            // Randomize Y position slightly
            Math.floor(Math.random() * 16 + 25),
            100
        );
        }
    };
    
export default class RuleCaptcha extends Rule{
    constructor(){
        super("您的密码必须包含这个验证码的识别结果。");

        this.renderItem = ({regenerateRule, correct}) => <Captcha regenerate={()=>regenerateRule(this.num)} correct={correct}/>
    }


    check = (txt) => {
        let r = RegExp(`(?:${captchaText})`);
        return r.test(txt);
    }
}

function Captcha({regenerate, correct}){
    const [captcha, setCaptchaText] = useState('');
    const canvasRef = useRef(null);
    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        initializeCaptcha(ctx);
    }, []);
    const initializeCaptcha = (ctx) => {
        captchaText = generateCaptchaText();
        setCaptchaText(captchaText);
        drawCaptchaOnCanvas(ctx, captchaText);
    };
    return (
        <div className="container">
            <div className="wrapper">
                <canvas ref={canvasRef}
                    width="200"
                    height="70">
                </canvas>
                <button id="reload-button" onClick={
                    () => {
                        initializeCaptcha(
                            canvasRef.current.getContext('2d'));
                        let rulecaptcha = new RuleCaptcha();
                        window.alert(captchaText);
                        rulecaptcha.check(); 
                    }
                }
                style={{
                    position: 'relative',
                    width: '24px',
                    height: '24px',
                    margin: '0 0 20px 0',
                    padding: '0',
                    color: 'white',
                    border: 'none',
                    outline: 'none',
                    cursor: 'pointer',
                    overflow: 'hidden',
                    backgroundColor: 'transparent'
                }}>
                    <img class="icon" src="https://htmlacademy.ru/assets/icons/reload-6x-white.png" style={{position: 'relative', left: '0px', width: '24px', height: '24px'}}></img>
                </button>
            </div>
        </div>
    );
}


