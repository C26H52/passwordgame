import React, { useState, useEffect } from "react";
import Rule from "../Rule";

export default class RuleCurrentTime extends Rule {
    constructor() {
        super("您的密码必须包含当前时间（格式为HH:MM）。");
        this.renderItem = () => <CurrentTimeDisplay />;
    }

    check = (txt) => {
        const now = new Date();
        const currentTime = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
        return txt.includes(currentTime);
    }
}

function CurrentTimeDisplay() {
    const [currentTime, setCurrentTime] = useState(getFormattedTime());

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentTime(getFormattedTime());
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    function getFormattedTime() {
        const now = new Date();
        return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    }
}